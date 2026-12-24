import path from 'node:path';
import { existsSync, readFileSync } from 'node:fs';
import type { Plugin } from 'vite';
import { assetRefs, validateProjects } from '../src/admin/validate.mjs';

type Entry = { slug: string; title: string; summary: string; draft?: boolean };

/** Every case that belongs on the public site. Throws when the content would break a page. */
export function publishedProjects(root: string): Entry[] {
  const all = JSON.parse(readFileSync(path.join(root, 'src/data/projects.json'), 'utf8')) as Entry[];
  const problems = validateProjects(all);
  const live = all.filter((p) => !p.draft);
  for (const ref of assetRefs(live)) {
    if (!existsSync(path.join(root, 'src/assets', ref))) problems.push(`Missing image: ${ref}`);
  }
  if (problems.length) throw new Error('projects.json is not valid:\n- ' + problems.join('\n- '));
  return live;
}

/** Keeps drafts out of the public bundle, and publishes the commit id so /admin can tell when a build is live. */
export function portfolioContent(root: string): Plugin {
  const file = path.join(root, 'src/data/projects.json');
  const id = 'virtual:portfolio-content';
  return {
    name: 'portfolio-content',
    enforce: 'pre',
    resolveId: (source) => (source === id ? '\0' + id : undefined),
    load(loading) {
      if (loading !== '\0' + id) return undefined;
      this.addWatchFile(file);
      const projects = publishedProjects(root);
      const refs = [...assetRefs(projects)];
      return [
        ...refs.map((ref, i) => `import a${i} from ${JSON.stringify(path.join(root, 'src/assets', ref).replaceAll('\\', '/') + '?url')};`),
        `export const assets = {${refs.map((ref, i) => `${JSON.stringify(ref)}: a${i}`).join(', ')}};`,
        `export const source = ${JSON.stringify(projects)};`,
      ].join('\n');
    },
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'version.json', source: JSON.stringify({ commit: process.env.VERCEL_GIT_COMMIT_SHA ?? 'local' }) });
    },
  };
}
