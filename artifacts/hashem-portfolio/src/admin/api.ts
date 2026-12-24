import type { Project } from '@/data/project-types';

export class ApiError extends Error {
  constructor(message: string, readonly status: number, readonly problems: string[] = []) { super(message); }
}

async function call<T>(action: string, body?: unknown): Promise<T> {
  let res: Response;
  try {
    res = await fetch('/api/admin?action=' + action, body === undefined ? { cache: 'no-store' } : {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body),
    });
  } catch {
    throw new ApiError('No connection. Check your internet and try again.', 0);
  }
  if (!res.headers.get('content-type')?.includes('application/json')) throw new ApiError('The admin service is not available here.', res.status);
  const data = await res.json();
  if (!res.ok) throw new ApiError(data.error ?? 'Something went wrong. Try again.', res.status, data.problems);
  return data as T;
}

export interface Session { missing?: string[]; clientId?: string; email?: string | null }
export interface Content { sha: string; branch: string; live: boolean; projects: Project[] }
/** Image path → GitHub id, for images uploaded since the last publish. */
export type Uploads = Record<string, string>;

export const getSession = () => call<Session>('session');
export const login = (credential: string) => call<{ email: string }>('login', { credential });
export const logout = () => call('logout', {});
export const getContent = () => call<Content>('content');
export const publish = (body: { projects: Project[]; uploads: Uploads; baseSha: string }) =>
  call<{ commit: string; sha: string; unchanged?: boolean }>('publish', body);

export const savedImageUrl = (path: string, sha?: string) =>
  '/api/admin?action=image&' + (sha ? 'sha=' + sha : 'path=' + encodeURIComponent(path));

const MAX_EDGE = 2400;
const MAX_BYTES = 3 * 1024 * 1024;
const EXT: Record<string, string> = { 'image/webp': 'webp', 'image/jpeg': 'jpg', 'image/png': 'png', 'image/gif': 'gif' };

export const slugify = (text: string) =>
  text.normalize('NFKD').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60).replace(/-+$/, '');

/** Shrinks the picture, converts it to WebP and stores it. Animated GIFs are kept as they are. */
export async function uploadImage(file: File, folder: string) {
  if (!EXT[file.type]) throw new ApiError('Use a PNG, JPG, WebP or GIF image.', 400);
  let bitmap: ImageBitmap;
  try { bitmap = await createImageBitmap(file); } catch { throw new ApiError('This image could not be opened.', 400); }
  let { width, height } = bitmap;
  let blob: Blob = file;
  if (file.type !== 'image/gif') {
    const scale = Math.min(1, MAX_EDGE / Math.max(width, height));
    width = Math.round(width * scale);
    height = Math.round(height * scale);
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    canvas.getContext('2d')!.drawImage(bitmap, 0, 0, width, height);
    const made = await new Promise<Blob | null>((done) => canvas.toBlob(done, 'image/webp', 0.86));
    // Keep the original when it is already smaller and needs no resizing.
    if (made && (scale < 1 || made.size < file.size)) blob = made;
  }
  bitmap.close();
  if (blob.size > MAX_BYTES) throw new ApiError('The image is larger than 3 MB. Export a smaller one.', 413);

  const data = await new Promise<string>((done, fail) => {
    const reader = new FileReader();
    reader.onload = () => done(String(reader.result).split(',')[1]);
    reader.onerror = () => fail(new ApiError('This image could not be read.', 400));
    reader.readAsDataURL(blob);
  });
  const id = Array.from(crypto.getRandomValues(new Uint8Array(4)), (n) => n.toString(16).padStart(2, '0')).join('');
  const name = slugify(file.name.replace(/\.[^.]+$/, '')).slice(0, 40).replace(/-+$/, '') || 'image';
  const path = `uploads/${folder}/${name}-${id}.${EXT[blob.type]}`;
  const { sha } = await call<{ sha: string }>('upload', { path, data });
  return { path, sha, width, height };
}
