import path from 'node:path';
import { readFileSync } from 'node:fs';
import { build } from 'esbuild';
import type { Plugin } from 'vite';
import { siteOrigin, siteTitle, siteDescription } from '../src/data/seo';

const escape = (s: string) => s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

/** Generate crawlable, per-route metadata from the same projects.ts used by React.
 * No second route list: adding one project object also adds its static head. */
export function portfolioSeo(root: string, base: string): Plugin {
  let shell = '';
  const prefix = base.replace(/\/$/, '');
  const url = (route: string) => new URL(prefix + route, siteOrigin).href;
  function head(html: string, title: string, description: string, route: string, draft = false) {
    html = html.replace(/<link rel="canonical"[^>]*>/g, '').replace(/<meta property="og:url"[^>]*>/g, '');
    html = html.replace(/<title>.*?<\/title>/s, `<title>${escape(title)}</title>`);
    for (const name of ['description', 'og:description', 'twitter:description', 'og:title', 'twitter:title']) {
      const content = name.endsWith('title') ? title : description;
      html = html.replace(new RegExp(`(<meta (?:name|property)="${name}" content=")[^"]*(")`, 'g'), `$1${escape(content)}$2`);
    }
    html = html.replace(/content="index, follow"/, `content="${draft ? 'noindex, follow' : 'index, follow'}"`);
    html = html.replace(/content="\/og-image.png"/g, `content="${siteOrigin ? url('/og-image.png') : prefix + '/og-image.png'}"`);
    if (siteOrigin && !draft) {
      html = html.replace('</head>', `<link rel="canonical" href="${escape(url(route))}" /><meta property="og:url" content="${escape(url(route))}" /></head>`);
    }
    return html;
  }
  return {
    name: 'portfolio-static-seo',
    enforce: 'post',
    apply: 'build',
    transformIndexHtml: { order: 'post', handler: html => head(html, siteTitle, siteDescription, '/') },
    generateBundle: { order: 'post', async handler(_, bundle) {
      const index = bundle['index.html'];
      if (!index || index.type !== 'asset') throw new Error('Missing built HTML shell');
      shell = String(index.source);
      const result = await build({
        entryPoints: [path.join(root, 'src/data/projects.ts')],
        absWorkingDir: root, platform: 'node', format: 'esm', bundle: true,
        write: false, loader: { '.gif': 'dataurl', '.svg': 'dataurl', '.webp': 'dataurl', '.png': 'dataurl', '.jpg': 'dataurl', '.mp4': 'dataurl' },
        alias: { '@': path.join(root, 'src') },
      });
      const { projects } = await import('data:text/javascript;base64,' + Buffer.from(result.outputFiles[0].text).toString('base64')) as {
        projects: { slug: string; title: string; summary: string }[];
      };
      const slugs = new Set<string>();
      const routes = ['/', '/work'];
      this.emitFile({ type: 'asset', fileName: 'work/index.html',
        source: head(shell, 'All projects — Abdulrahman M. Hashem',
          'Each project, told the way it happened: context, problem, process, solution, impact.', '/work') });
      for (const project of projects) {
        if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(project.slug) || slugs.has(project.slug)) throw new Error(`Invalid or duplicate project slug: ${project.slug}`);
        slugs.add(project.slug);
        const route = '/work/' + project.slug;
        const draft = project.title.includes('[ADD');
        if (!draft) routes.push(route);
        this.emitFile({ type: 'asset', fileName: `work/${project.slug}/index.html`,
          source: head(shell.replace(/<link rel="canonical"[^>]*\/><meta property="og:url"[^>]*\/>/, ''), `${project.title} — Abdulrahman M. Hashem`, project.summary, route, draft) });
      }
      this.emitFile({ type: 'asset', fileName: '404.html', source: head(shell, 'Page not found — Abdulrahman M. Hashem', 'This page could not be found.', '/404', true) });
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: `User-agent: *\nAllow: /\n${siteOrigin ? `Sitemap: ${url('/sitemap.xml')}\n` : ''}` });
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${siteOrigin ? routes.map(route => `<url><loc>${escape(url(route))}</loc></url>`).join('') : ''}</urlset>\n` });
      this.emitFile({ type: 'asset', fileName: 'font-licenses.txt', source: ['montserrat', 'inter-tight'].map(font => readFileSync(path.join(root, 'node_modules/@fontsource-variable', font, 'LICENSE'), 'utf8')).join('\n\n') });
      if (!siteOrigin) this.warn('No verified published origin yet: canonical URLs and sitemap entries will be generated after setting siteOrigin in src/data/seo.ts.');
    } },
  };
}
