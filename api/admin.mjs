/**
 * Server side of /admin. One Google account may sign in; content is saved as commits.
 *
 * Environment variables (Vercel → Settings → Environment Variables):
 *   GOOGLE_CLIENT_ID  OAuth client id for the sign-in button
 *   ADMIN_EMAIL       the only Google account that is accepted
 *   GITHUB_TOKEN      fine-grained token for this repository: Contents, read and write
 *
 * The live site writes to `main`. A preview writes to its own branch, so testing never touches the live site.
 */
import { createHash, createHmac, createPublicKey, timingSafeEqual, verify } from 'node:crypto';
import { ASSET, UPLOAD, assetRefs, validateProjects } from '../artifacts/hashem-portfolio/src/admin/validate.mjs';

const SITE = 'artifacts/hashem-portfolio/';
const CONTENT = SITE + 'src/data/projects.json';
const ASSETS = SITE + 'src/assets/';
const COOKIE = '__Host-admin';
const SESSION_SECONDS = 12 * 60 * 60;
const MAX_IMAGE = 3 * 1024 * 1024;
const SHA = /^[0-9a-f]{40}$/;

class HttpError extends Error {
  constructor(status, message) { super(message); this.status = status; }
}

const json = (body, status = 200, headers = {}) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...headers } });

const missing = () => ['GOOGLE_CLIENT_ID', 'ADMIN_EMAIL', 'GITHUB_TOKEN'].filter((k) => !process.env[k]?.trim());
const adminEmail = () => process.env.ADMIN_EMAIL.trim().toLowerCase();

// ---------- session ----------
const b64 = (v) => Buffer.from(v).toString('base64url');
function sign(text) {
  // Derived from the GitHub token: replacing the token also signs everyone out.
  const key = createHmac('sha256', process.env.GITHUB_TOKEN.trim()).update('portfolio-admin-session-v1').digest();
  return createHmac('sha256', key).update(text).digest();
}
function sessionCookie(email) {
  const body = b64(JSON.stringify({ email, exp: Math.floor(Date.now() / 1000) + SESSION_SECONDS }));
  return `${COOKIE}=${body}.${b64(sign(body))}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=${SESSION_SECONDS}`;
}
function session(request) {
  const raw = (request.headers.get('cookie') ?? '').split(/;\s*/).find((c) => c.startsWith(COOKIE + '='))?.slice(COOKIE.length + 1);
  const [body, mac] = raw?.split('.') ?? [];
  if (!body || !mac) return null;
  const given = Buffer.from(mac, 'base64url');
  const expected = sign(body);
  if (given.length !== expected.length || !timingSafeEqual(given, expected)) return null;
  const data = JSON.parse(Buffer.from(body, 'base64url').toString());
  // Checked on every request, so changing ADMIN_EMAIL removes access at once.
  return data.exp > Date.now() / 1000 && data.email === adminEmail() ? data : null;
}

// ---------- Google ----------
async function verifyGoogle(credential) {
  const denied = new HttpError(401, 'Google sign-in could not be verified. Try again.');
  if (typeof credential !== 'string' || credential.length > 8192) throw denied;
  const [h, p, s, extra] = credential.split('.');
  if (!h || !p || !s || extra !== undefined) throw denied;
  let header, claims;
  try {
    header = JSON.parse(Buffer.from(h, 'base64url').toString());
    claims = JSON.parse(Buffer.from(p, 'base64url').toString());
  } catch { throw denied; }
  if (header?.alg !== 'RS256') throw denied;
  const res = await fetch('https://www.googleapis.com/oauth2/v3/certs');
  if (!res.ok) throw new HttpError(502, 'Google is not responding. Try again in a minute.');
  const jwk = (await res.json()).keys?.find((k) => k.kid === header.kid && k.kty === 'RSA');
  if (!jwk) throw denied;
  if (!verify('RSA-SHA256', Buffer.from(`${h}.${p}`), createPublicKey({ key: jwk, format: 'jwk' }), Buffer.from(s, 'base64url'))) throw denied;
  const now = Date.now() / 1000;
  if (claims.aud !== process.env.GOOGLE_CLIENT_ID.trim()) throw denied;
  if (!['https://accounts.google.com', 'accounts.google.com'].includes(claims.iss)) throw denied;
  if (!(claims.exp > now) || !(claims.iat < now + 60) || !(claims.iat > now - 600)) throw denied;
  if (claims.email_verified !== true || typeof claims.email !== 'string' || claims.email.toLowerCase() !== adminEmail()) {
    throw new HttpError(403, 'This Google account does not have access.');
  }
  return adminEmail();
}

// ---------- GitHub ----------
function target() {
  const owner = process.env.VERCEL_GIT_REPO_OWNER || 'AbdouHashem';
  const repo = process.env.VERCEL_GIT_REPO_SLUG || 'Personal-Portofolio';
  const branch = process.env.VERCEL_ENV === 'production' ? 'main' : process.env.VERCEL_GIT_COMMIT_REF;
  if (!branch || (process.env.VERCEL_ENV !== 'production' && branch === 'main')) throw new HttpError(500, 'This deployment has no branch to save to.');
  return { api: `https://api.github.com/repos/${owner}/${repo}/git`, branch };
}
async function github(path, body, method = body ? 'POST' : 'GET') {
  const res = await fetch(target().api + path, {
    method,
    headers: {
      Authorization: `Bearer ${process.env.GITHUB_TOKEN.trim()}`,
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
      'User-Agent': 'portfolio-admin',
      ...(body ? { 'Content-Type': 'application/json' } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (res.ok) return res.json();
  console.error('GitHub', method, path.split('?')[0], res.status);
  if (res.status === 401) throw new HttpError(502, 'GitHub rejected the token. It may have expired: create a new one and update GITHUB_TOKEN in Vercel.');
  if (res.status === 403 || (res.status === 404 && !path.startsWith('/blobs/'))) throw new HttpError(502, 'The GitHub token cannot edit this repository. It needs Contents: read and write.');
  if (res.status === 422 && method === 'PATCH') throw new HttpError(409, 'The site changed while saving. Reload and try again.');
  throw new HttpError(res.status === 404 ? 404 : 502, res.status === 404 ? 'Not found.' : 'GitHub is not responding. Try again in a minute.');
}
const refPath = () => target().branch.split('/').map(encodeURIComponent).join('/');
async function head() {
  const commit = (await github(`/ref/heads/${refPath()}`)).object.sha;
  const tree = await github(`/trees/${commit}?recursive=1`);
  if (tree.truncated) throw new HttpError(502, 'The repository is too large to read.');
  const files = new Map(tree.tree.filter((f) => f.type === 'blob').map((f) => [f.path, f.sha]));
  if (!files.has(CONTENT)) throw new HttpError(500, 'projects.json was not found on this branch.');
  return { commit, tree: tree.sha, files };
}
const readBlob = async (sha) => Buffer.from((await github(`/blobs/${sha}`)).content, 'base64');

function imageType(b) {
  if (b.subarray(0, 4).toString('latin1') === 'RIFF' && b.subarray(8, 12).toString('latin1') === 'WEBP') return 'webp';
  if (b.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return 'png';
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return 'jpg';
  if (/^GIF8[79]a$/.test(b.subarray(0, 6).toString('latin1'))) return 'gif';
  return null;
}
const MIME = { webp: 'image/webp', png: 'image/png', jpg: 'image/jpeg', gif: 'image/gif' };

// ---------- actions ----------
const actions = {
  async 'GET content'() {
    const { commit, files } = await head();
    const sha = files.get(CONTENT);
    return json({ sha, commit, branch: target().branch, live: process.env.VERCEL_ENV === 'production', projects: JSON.parse((await readBlob(sha)).toString('utf8')) });
  },

  /** Images that are saved but not on the published site yet (drafts and fresh uploads). */
  async 'GET image'(_, params) {
    let sha = params.get('sha');
    if (!sha) {
      const path = params.get('path') ?? '';
      if (!ASSET.test('asset:' + path)) throw new HttpError(400, 'Not an image.');
      sha = (await head()).files.get(ASSETS + path);
    }
    if (!SHA.test(sha ?? '')) throw new HttpError(404, 'Not found.');
    const data = await readBlob(sha);
    const type = imageType(data);
    if (!type) throw new HttpError(404, 'Not found.');
    return new Response(data, { headers: { 'Content-Type': MIME[type], 'Cache-Control': 'private, max-age=3600', 'X-Content-Type-Options': 'nosniff' } });
  },

  async 'POST upload'(body) {
    if (typeof body.path !== 'string' || !UPLOAD.test(body.path) || typeof body.data !== 'string') throw new HttpError(400, 'Not a valid image.');
    const data = Buffer.from(body.data, 'base64');
    if (data.length > MAX_IMAGE) throw new HttpError(413, 'The image is larger than 3 MB.');
    if (imageType(data) !== body.path.split('.').pop()) throw new HttpError(400, 'The file is not a WebP, PNG, JPG or GIF image.');
    return json({ sha: (await github('/blobs', { content: data.toString('base64'), encoding: 'base64' })).sha });
  },

  async 'POST publish'(body) {
    const { projects, uploads = {}, baseSha } = body;
    const problems = validateProjects(projects);
    if (problems.length) return json({ error: 'Some content needs fixing first.', problems }, 422);
    const now = await head();
    if (now.files.get(CONTENT) !== baseSha) throw new HttpError(409, 'The content was changed somewhere else since you opened it. Copy anything you need from here, then reload the page to get the new version.');

    const used = assetRefs(projects);
    const tree = [];
    for (const ref of used) {
      if (now.files.has(ASSETS + ref)) continue;
      const sha = Object.hasOwn(uploads, ref) ? uploads[ref] : undefined;
      if (!UPLOAD.test(ref) || !SHA.test(sha ?? '')) {
        return json({ error: 'Some content needs fixing first.', problems: [`Image not found: ${ref}. Upload it again.`] }, 422);
      }
      tree.push({ path: ASSETS + ref, mode: '100644', type: 'blob', sha });
    }
    const content = JSON.stringify(projects, null, 2) + '\n';
    // Git's own id for the file, so the editor can keep saving without a second read.
    const contentSha = createHash('sha1').update(`blob ${Buffer.byteLength(content)}\0`).update(content).digest('hex');
    tree.push({ path: CONTENT, mode: '100644', type: 'blob', content });

    const next = await github('/trees', { base_tree: now.tree, tree });
    if (next.sha === now.tree) return json({ commit: now.commit, sha: baseSha, unchanged: true });
    const commit = await github('/commits', { message: 'Update case studies from /admin', tree: next.sha, parents: [now.commit] });
    await github(`/refs/heads/${refPath()}`, { sha: commit.sha, force: false }, 'PATCH');
    return json({ commit: commit.sha, sha: contentSha });
  },
};

async function handle(request) {
  try {
    const url = new URL(request.url, 'https://localhost');
    const action = url.searchParams.get('action') ?? '';
    const key = `${request.method} ${action}`;
    const setup = missing();

    if (key === 'GET session') {
      if (setup.length) return json({ missing: setup });
      return json({ clientId: process.env.GOOGLE_CLIENT_ID.trim(), email: session(request)?.email ?? null });
    }
    if (setup.length) throw new HttpError(503, 'Admin is not set up yet.');

    let body = {};
    if (request.method === 'POST') {
      // Another site can neither send JSON here nor carry the SameSite cookie; the origin check covers both.
      const origin = request.headers.get('origin');
      if (!origin || new URL(origin).host !== request.headers.get('host')) throw new HttpError(403, 'Request refused.');
      if (!request.headers.get('content-type')?.startsWith('application/json')) throw new HttpError(415, 'Request refused.');
      try { body = await request.json(); } catch { throw new HttpError(400, 'Request refused.'); }
      if (!body || typeof body !== 'object') throw new HttpError(400, 'Request refused.');
    }
    if (key === 'POST login') {
      const email = await verifyGoogle(body.credential);
      return json({ email }, 200, { 'Set-Cookie': sessionCookie(email) });
    }
    if (key === 'POST logout') return json({}, 200, { 'Set-Cookie': `${COOKIE}=; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=0` });

    if (!session(request)) throw new HttpError(401, 'Your session ended. Sign in again.');
    if (!Object.hasOwn(actions, key)) throw new HttpError(404, 'Not found.');
    return await (request.method === 'POST' ? actions[key](body) : actions[key](null, url.searchParams));
  } catch (error) {
    if (error instanceof HttpError) return json({ error: error.message }, error.status);
    console.error('admin', error?.message);
    return json({ error: 'Something went wrong. Try again.' }, 500);
  }
}

export const GET = handle;
export const POST = handle;
