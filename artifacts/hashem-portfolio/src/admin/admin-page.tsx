import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, Eye, LogOut, Plus } from 'lucide-react';
import { useMeta } from '@/components/site/use-meta';
import { ErrorBoundary } from '@/components/error-boundary';
import { assetUrl, resolveAssets } from '@/data/assets';
import type { Project } from '@/data/project-types';
import { CaseStudy } from '@/pages/work';
import { ApiError, getContent, getSession, login, logout, publish, savedImageUrl, type Content, type Session, type Uploads } from './api';
import { CaseEditor, caseSlug } from './case-editor';
import { ImageContext, moved, replaced, RowTools, without } from './fields';
import { newSection } from './schema';
import { validateProjects } from './validate.mjs';
import './admin.css';

const HOME_COUNT = 4;
const KEEP = 'portfolio-admin-unsaved';
interface Kept { sha: string; branch: string; projects: Project[]; uploads: Uploads }

const message = (e: unknown) => (e instanceof ApiError ? e.message : 'Something went wrong. Try again.');

export default function AdminPage() {
  useMeta('Admin', 'Private area.', true);
  const [session, setSession] = useState<Session | null>(null);
  const [error, setError] = useState('');
  const check = useCallback(() => { setError(''); getSession().then(setSession, (e) => setError(message(e))); }, []);
  useEffect(check, [check]);

  if (error) return <Center title="Admin"><p>{error}</p><button type="button" className="chip" onClick={check}>Try again</button></Center>;
  if (!session) return <Center title="Admin"><p role="status">Loading…</p></Center>;
  if (session.missing) return (
    <Center title="Almost ready">
      <p>Add these in Vercel, under Settings → Environment Variables, then redeploy:</p>
      <ul className="adm-list text-start">{session.missing.map((m) => <li key={m}><code>{m}</code></li>)}</ul>
    </Center>
  );
  if (!session.email) return <SignIn clientId={session.clientId!} done={(email) => setSession({ ...session, email })} />;
  return <Editor signOut={() => setSession({ ...session, email: null })} />;
}

function Center({ title, children }: { title: string; children: React.ReactNode }) {
  return <main className="adm-center"><h1 className="display fs-block">{title}</h1>{children}</main>;
}

interface Google { accounts: { id: { initialize(o: object): void; renderButton(el: HTMLElement, o: object): void } } }

function SignIn({ clientId, done }: { clientId: string; done: (email: string) => void }) {
  const box = useRef<HTMLDivElement>(null);
  const [error, setError] = useState('');
  const finish = useRef(done);
  finish.current = done;
  useEffect(() => {
    let active = true;
    const script = document.createElement('script');
    script.src = 'https://accounts.google.com/gsi/client';
    script.async = true;
    script.onerror = () => setError('Google sign-in did not load. Check your connection or ad blocker, then reload.');
    script.onload = () => {
      const google = (window as unknown as { google?: Google }).google;
      if (!active || !google || !box.current) return;
      google.accounts.id.initialize({
        client_id: clientId,
        callback: ({ credential }: { credential: string }) => {
          setError('');
          login(credential).then(({ email }) => active && finish.current(email), (e) => active && setError(message(e)));
        },
      });
      google.accounts.id.renderButton(box.current, { theme: 'filled_black', size: 'large', shape: 'pill', text: 'signin_with' });
    };
    document.head.append(script);
    return () => { active = false; script.remove(); };
  }, [clientId]);
  return (
    <Center title="Admin">
      <p>Sign in to edit the portfolio.</p>
      <div ref={box} className="min-h-11" />
      {error && <p className="adm-error" role="alert">{error}</p>}
      <a href="/" className="adm-add">Back to the site</a>
    </Center>
  );
}

const readKept = (): Kept | null => { try { return JSON.parse(localStorage.getItem(KEEP) ?? 'null') as Kept | null; } catch { return null; } };
const dropKept = () => { try { localStorage.removeItem(KEEP); } catch { /* storage unavailable */ } };

function Editor({ signOut }: { signOut: () => void }) {
  const [base, setBase] = useState<Content | null>(null);
  const [projects, setProjects] = useState<Project[]>([]);
  const [uploads, setUploads] = useState<Uploads>({});
  const [selected, setSelected] = useState<number | null>(null);
  const [preview, setPreview] = useState(false);
  const [reviewing, setReviewing] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  const load = useCallback(() => {
    setError('');
    getContent().then((content) => {
      const kept = readKept();
      // Unsaved work comes back only onto the version it was written on; otherwise it would undo newer content.
      const restore = kept && kept.sha === content.sha && kept.branch === content.branch;
      setBase(content);
      setProjects(restore ? kept.projects : content.projects);
      setUploads(restore ? kept.uploads : {});
      setSelected(null);
      setNotice(restore ? 'Your unpublished changes were restored.' : kept ? 'The site changed since your last visit, so older unpublished changes in this browser were not loaded.' : '');
    }, (e) => { if (e instanceof ApiError && e.status === 401) signOut(); else setError(message(e)); });
  }, [signOut]);
  useEffect(load, [load]);

  const dirty = useMemo(() => !!base && JSON.stringify(projects) !== JSON.stringify(base.projects), [base, projects]);
  useEffect(() => {
    if (!base) return;
    if (!dirty) { dropKept(); return; }
    const timer = setTimeout(() => {
      try { localStorage.setItem(KEEP, JSON.stringify({ sha: base.sha, branch: base.branch, projects, uploads } satisfies Kept)); } catch { /* storage unavailable */ }
    }, 400);
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener('beforeunload', warn);
    return () => { clearTimeout(timer); window.removeEventListener('beforeunload', warn); };
  }, [base, dirty, projects, uploads]);
  useEffect(() => { window.scrollTo(0, 0); }, [selected, preview]);

  const url = useCallback((ref: string) => assetUrl(ref) ?? savedImageUrl(ref.slice('asset:'.length), uploads[ref.slice('asset:'.length)]), [uploads]);

  if (error) return <Center title="Admin"><p>{error}</p><button type="button" className="chip" onClick={load}>Try again</button></Center>;
  if (!base) return <Center title="Admin"><p role="status">Loading your content…</p></Center>;

  const current = selected === null ? undefined : projects[selected];
  const published = new Set(base.projects.filter((p) => !p.draft).map((p) => p.slug));
  const discard = () => {
    if (!window.confirm('Discard every change since the last publish?')) return;
    dropKept(); setProjects(base.projects); setUploads({}); setSelected(null); setNotice('');
  };

  if (current && preview) return (
    <div>
      <div className="adm-bar"><div className="adm-bar-in container-site">
        <button type="button" className="chip" onClick={() => setPreview(false)}><ArrowLeft size={16} aria-hidden /> Back to editing</button>
        <span className="adm-hint">Preview. Not published yet.</span>
      </div></div>
      {/* Links inside the preview would leave the editor. Contents links still scroll. */}
      <div onClickCapture={(e) => { const a = (e.target as HTMLElement).closest('a'); if (a && !a.getAttribute('href')?.startsWith('#')) { e.preventDefault(); e.stopPropagation(); } }}>
        <ErrorBoundary><CaseStudy project={resolveAssets(current, url)} /></ErrorBoundary>
      </div>
    </div>
  );

  let shown = 0;
  return (
    <div className="adm">
      <header className="adm-bar"><div className="adm-bar-in container-site">
        {current
          ? <button type="button" className="chip" onClick={() => setSelected(null)}><ArrowLeft size={16} aria-hidden /> All cases</button>
          : <h1 className="adm-h2">Case studies</h1>}
        <span className="adm-hint" role="status">{dirty ? 'Unpublished changes' : 'Everything is published'}{!base.live && ` · Test copy (${base.branch})`}</span>
        <span className="adm-tools">
          {current && <button type="button" className="chip" onClick={() => setPreview(true)}><Eye size={16} aria-hidden /> Preview</button>}
          <button type="button" className="btn-primary sm" disabled={!dirty} style={dirty ? undefined : { opacity: .5 }} onClick={() => setReviewing(true)}>Publish</button>
        </span>
      </div></header>

      <main className="adm-main adm-stack">
        {notice && <p className="callout callout-note" role="status">{notice}</p>}
        {current && selected !== null ? (
          <ImageContext.Provider value={{ folder: current.slug.replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'case', url, uploaded: (path, sha) => setUploads((u) => ({ ...u, [path]: sha })) }}>
            <h1 className="display fs-block">{current.title || 'New case study'}</h1>
            <CaseEditor project={current} isNew={!published.has(current.slug)} taken={projects.filter((_, i) => i !== selected).map((p) => p.slug)}
              onChange={(p) => setProjects((all) => replaced(all, selected, p))} />
          </ImageContext.Provider>
        ) : <>
          <p className="adm-hint">The first {HOME_COUNT} published cases appear on the home page. Use the arrows to change the order.</p>
          <ul className="adm-stack">
            {projects.map((p, i) => {
              const visible = !p.draft && !p.placeholder;
              if (visible) shown += 1;
              const badge = p.placeholder ? 'Hidden placeholder' : p.draft ? 'Draft' : shown <= HOME_COUNT ? 'Home' : 'All projects only';
              return (
                <li key={p.slug} className="adm-case">
                  <div className="adm-thumb">{p.cover.src && <img src={url(p.cover.src)} alt="" loading="lazy" />}</div>
                  <div className="min-w-0">
                    <button type="button" className="text-start font-semibold hover:underline" onClick={() => setSelected(i)}>{p.title || 'Untitled'}</button>
                    <p className="mt-1"><span className={'adm-badge' + (badge === 'Home' ? ' is-home' : '')}>{badge}</span></p>
                  </div>
                  <RowTools name={p.title || 'case'} index={i} count={projects.length} min={1} move={(to) => setProjects(moved(projects, i, to))}
                    remove={() => { if (window.confirm(`Delete "${p.title || 'Untitled'}"? Its page disappears after you publish.`)) setProjects(without(projects, i)); }} />
                </li>
              );
            })}
          </ul>
          <div className="adm-row">
            <button type="button" className="chip" onClick={() => {
              const at = projects.findIndex((p) => p.placeholder);
              const index = at < 0 ? projects.length : at;
              setProjects([...projects.slice(0, index), newCase(projects.map((p) => p.slug)), ...projects.slice(index)]);
              setSelected(index);
            }}><Plus size={16} aria-hidden /> New case study</button>
            {dirty && <button type="button" className="adm-add is-danger" onClick={discard}>Discard changes</button>}
            <button type="button" className="adm-add ms-auto" onClick={() => void logout().then(signOut, (e) => setNotice(message(e)))}><LogOut size={16} aria-hidden /> Sign out</button>
          </div>
        </>}
      </main>

      {reviewing && <PublishDialog base={base} projects={projects} uploads={uploads} close={() => setReviewing(false)} signOut={signOut}
        saved={(sha) => { dropKept(); setBase({ ...base, sha, projects }); setNotice(''); }} />}
    </div>
  );
}

function newCase(taken: string[]): Project {
  return {
    slug: caseSlug('', taken), title: '', draft: true,
    caseStudy: { kicker: '', title: '', subtitle: '', hideCover: true, hideTools: true, hideSectionLines: true },
    summary: '', description: '', categories: [''],
    cover: { src: '', alt: '', fit: 'cover', tone: 'charcoal' },
    meta: { role: '', timeline: '', domain: '', tools: [] },
    sections: [newSection('context', 'Context'), newSection('role', 'My role', true), newSection('solution', 'Solution'), newSection('impact', 'Impact')],
  };
}

function describe(before: Project[], after: Project[]): string[] {
  const out: string[] = [];
  const name = (p: Project) => p.title || 'Untitled';
  for (const p of after) {
    const old = before.find((x) => x.slug === p.slug);
    if (!old) out.push(`${p.draft ? 'New draft' : 'New case'}: ${name(p)}`);
    else if (!old.draft && p.draft) out.push(`Hidden from visitors: ${name(p)}`);
    else if (old.draft && !p.draft) out.push(`Now public: ${name(p)}`);
    else if (JSON.stringify(old) !== JSON.stringify(p)) out.push(`Edited: ${name(p)}`);
  }
  for (const p of before) if (!after.some((x) => x.slug === p.slug)) out.push(`${p.draft ? 'Deleted draft' : 'Deleted'}: ${name(p)}`);
  const kept = (a: Project[], b: Project[]) => a.map((p) => p.slug).filter((s) => b.some((p) => p.slug === s)).join();
  if (kept(before, after) !== kept(after, before)) out.push('New order');
  return out;
}

type Step = { at: 'review' } | { at: 'saving' } | { at: 'building' } | { at: 'live' } | { at: 'slow' } | { at: 'failed'; text: string; problems: string[] };

function PublishDialog({ base, projects, uploads, close, saved, signOut }: { base: Content; projects: Project[]; uploads: Uploads; close: () => void; saved: (sha: string) => void; signOut: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const open = useRef(true);
  const [step, setStep] = useState<Step>({ at: 'review' });
  // Fixed when the dialog opens: after saving, the two sides are equal.
  const [changes] = useState(() => describe(base.projects, projects));
  const [problems] = useState(() => validateProjects(projects));
  useEffect(() => { open.current = true; ref.current?.showModal(); return () => { open.current = false; }; }, []);

  const go = async () => {
    setStep({ at: 'saving' });
    try {
      const { commit, sha } = await publish({ projects, uploads, baseSha: base.sha });
      saved(sha);
      setStep({ at: 'building' });
      for (let i = 0; i < 48 && open.current; i += 1) {
        await new Promise((r) => setTimeout(r, 5000));
        const live = await fetch('/version.json?' + Date.now(), { cache: 'no-store' }).then((r) => r.json(), () => null);
        if (live?.commit === commit) { setStep({ at: 'live' }); return; }
      }
      setStep({ at: 'slow' });
    } catch (e) {
      if (e instanceof ApiError && e.status === 401) { signOut(); return; }
      setStep({ at: 'failed', text: message(e), problems: e instanceof ApiError ? e.problems : [] });
    }
  };
  const site = base.live ? 'site' : 'test copy';
  return (
    <dialog ref={ref} className="adm-dialog" aria-labelledby="publish-title" onClose={close} onCancel={(e) => { if (step.at === 'saving') e.preventDefault(); }}>
      <div className="adm-stack" aria-live="polite">
        <h2 id="publish-title" className="adm-h2">{{ review: problems.length ? 'Fix these first' : `Publish to the ${site}?`, saving: 'Saving…', building: 'Saved. Updating the site…', live: 'Your changes are live', slow: 'Saved, but the site has not updated yet', failed: 'Not published' }[step.at]}</h2>
        {step.at === 'review' && (problems.length
          ? <><ul className="adm-list">{problems.slice(0, 20).map((p) => <li key={p}>{p}</li>)}</ul><p className="adm-hint">You can also turn off Published on an unfinished case to save it as a draft.</p></>
          : <ul className="adm-list">{changes.map((c) => <li key={c}>{c}</li>)}</ul>)}
        {step.at === 'building' && <p>This usually takes about a minute. You can close this window.</p>}
        {step.at === 'live' && <p>Reload any open page of the site to see them.</p>}
        {step.at === 'slow' && <p>The previous version is still online. Check the latest deployment in Vercel.</p>}
        {step.at === 'failed' && <><p className="adm-error">{step.text}</p>{step.problems.length > 0 && <ul className="adm-list">{step.problems.map((p) => <li key={p}>{p}</li>)}</ul>}<p className="adm-hint">Your changes are still here.</p></>}
        <div className="adm-row">
          {step.at === 'review' && !problems.length && <button type="button" className="btn-primary sm" onClick={() => void go()}>Publish</button>}
          {step.at === 'failed' && <button type="button" className="btn-primary sm" onClick={() => void go()}>Try again</button>}
          {step.at !== 'saving' && <button type="button" className="chip" onClick={() => ref.current?.close()}>{step.at === 'review' ? 'Back' : 'Close'}</button>}
        </div>
      </div>
    </dialog>
  );
}
