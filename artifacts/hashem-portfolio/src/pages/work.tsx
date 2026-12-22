import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowLeft, Maximize2 } from 'lucide-react';
import { useMeta } from '@/components/site/use-meta';
import { getOtherProjects, getProject, projects } from '@/data/projects';
import type { Project, ProjectImage } from '@/data/project-types';
import { BlockView } from '@/components/work/blocks';
import { QuickLook } from '@/components/work/quick-look';
import { Lightbox } from '@/components/work/lightbox';
import { ProjectCard } from '@/components/work/project-card';
import { AddText } from '@/lib/add-text';
import NotFound from '@/pages/not-found';

/** Visible cover first, then every image in reading order — the lightbox sequence. */
function collectImages(p: Project): ProjectImage[] {
  const out: ProjectImage[] = p.caseStudy?.hideCover ? [] : [p.cover];
  if (p.quickLook) out.push(...p.quickLook.images);
  for (const s of p.sections) for (const b of s.blocks) {
    if (b.type === 'image' || b.type === 'fullBleed') out.push(b.image);
    else if (b.type === 'twoUp' || b.type === 'gallery') out.push(...b.images);
    else if (b.type === 'imageTabs') out.push(...b.items.map((item) => item.image));
    else if (b.type === 'cards' || b.type === 'decisions') {
      for (const item of b.items) {
        if (item.image) out.push(item.image);
        if ('levels' in item && item.levels) for (const l of item.levels) out.push(l.image);
      }
    }
  }
  return out;
}

export default function WorkPage() {
  const { slug = '' } = useParams();
  const project = getProject(slug);
  if (!project) return <NotFound />;
  return <CaseStudy key={project.slug} project={project} />;
}

function CaseStudy({ project }: { project: Project }) {
  const { t } = useTranslation();
  const title = project.caseStudy?.title ?? project.title;
  const subtitle = project.caseStudy?.subtitle ?? project.summary;
  useMeta(t('meta.project', { title }), subtitle, project.title.includes('[ADD'));
  const images = useMemo(() => collectImages(project), [project]);
  const [active, setActive] = useState<number | null>(null);
  // Index by object identity so a file reused in two blocks still opens the right slot.
  const open = (img: ProjectImage) => setActive(images.indexOf(img));
  const others = getOtherProjects(project.slug);
  const kicker = project.caseStudy ? project.caseStudy.kicker : `${t('case.kicker')} ${String(projects.indexOf(project) + 1).padStart(2, '0')}`;
  const number = String(projects.indexOf(project) + 1).padStart(2, '0');

  const meta: [string, string][] = [
    [t('case.company'), project.meta.company ?? ''],
    [t('case.role'), project.meta.role],
    [t('case.timeline'), project.meta.timeline],
    [t('case.team'), project.meta.team ?? ''],
    [t('case.domain'), project.meta.domain],
    [t('case.tools'), project.caseStudy?.hideTools ? '' : project.meta.tools.join(' · ')],
  ];

  return (
    <article data-testid={'page-project-' + project.slug}>
      <Link to="/#work" className="back-sticky chip" data-testid="link-back-sticky" aria-label={t('case.back')}>
        <ArrowLeft size={16} className="arrow" aria-hidden /> <span className="hidden sm:inline">{t('case.backShort')}</span>
      </Link>

      <header className="relative overflow-hidden">
        <div aria-hidden className="kufic-grid pointer-events-none absolute inset-0" />
        <div className="container-site relative pb-12 pt-32 md:pt-40">
          <Link to="/#work" className="link-u inline-flex items-center gap-2 text-[var(--muted-c)] hover:text-[var(--text)]" data-testid="link-back-home">
            <ArrowLeft size={16} className="arrow" aria-hidden /> {t('case.back')}
          </Link>
          {kicker && (
            <p className="kicker mt-12 flex items-center gap-3">
              <span>{kicker}</span>
              {project.placeholder && <span className="todo normal-case tracking-normal">{t('case.placeholder')}</span>}
            </p>
          )}
          <h2 className={`display ${kicker ? 'mt-4' : 'mt-12'} max-w-[24ch] fs-section leading-[1.08]`} data-testid="text-project-title">
            <AddText text={title} />
          </h2>
          <h3 className="mt-5 max-w-[56ch] text-lg font-normal text-[var(--soft)]" data-testid="text-project-subtitle"><AddText text={subtitle} /></h3>
          <dl className="meta-chips mt-10 flex gap-2">
            {meta.filter(([, value]) => value.trim()).map(([k, v]) => (
              <div key={k} className="chip chip-meta" data-testid={'meta-' + k.toLowerCase()}>
                <dt className="text-[var(--muted-c)]">{k}</dt><dd className="font-semibold"><AddText text={v} /></dd>
              </div>
            ))}
          </dl>
        </div>
      </header>

      {!project.caseStudy?.hideCover && <div className="container-wide">
        <button type="button" onClick={() => setActive(0)} className={'case-cover tone-' + project.cover.tone} aria-label={t('lightbox.open', { alt: project.cover.alt })} data-testid="button-cover">
          <img src={project.cover.src} alt={project.cover.alt} fetchPriority="high"
            className={'size-full ' + (project.cover.fit === 'contain' ? 'object-contain p-[5%]' : 'object-cover')} />
          <span className="figure-zoom" aria-hidden><Maximize2 size={16} /></span>
        </button>
      </div>}

      {project.quickLook && <div><QuickLook label={project.quickLook.label} images={project.quickLook.images} open={open} /></div>}

      {project.comingSoon ? null : project.sections.length === 0 ? (
        <section className="container-site py-24">
          <div className="callout max-w-3xl">
            <p className="display fs-block">{t('case.writingTitle')}</p>
            <p className="mt-3 opacity-80">{t('case.writingBody')}</p>
          </div>
        </section>
      ) : (
        <div className="container-site grid gap-12 pb-[clamp(4rem,8vw,7rem)] pt-[clamp(2.5rem,5vw,4rem)]">
          <hr className="case-divider" />
          <nav aria-label={t('case.contents')} className="toc-steps">
            <ol className="toc-steps-list">
              {project.sections.map((s, i) => (
                <li key={s.id} className="toc-step">
                  {i > 0 && (
                    <svg className="toc-arrow" width="20" height="12" viewBox="0 0 20 12" fill="none" aria-hidden="true">
                      <path d="M1 6h17M13 1l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                  <a href={'#' + s.id} className="chip toc-chip" data-testid={'link-toc-' + s.id}>
                    <span className="tabular-nums text-[var(--accent-c)] toc-num">{String(i + 1).padStart(2, '0')}</span>
                    <span>{s.label}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          <div className="grid min-w-0 gap-[clamp(5rem,10vw,8rem)]">
            {project.sections.map((s, i) => (
              <section key={s.id} id={s.id} aria-labelledby={s.id + '-q'} className="case-section">
                <p className="kicker flex items-center gap-3">
                  <span className="tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                  {!project.caseStudy?.hideSectionLines && <span className="h-px w-8 bg-[var(--accent-c)]" aria-hidden />}
                  <span>{s.label}</span>
                </p>
                <h2 id={s.id + '-q'} className={'display mt-4 ' + (s.compact ? 'fs-block' : 'fs-subsection')}><AddText text={s.question} /></h2>
                <p className={'max-w-[58ch] text-[var(--soft)] ' + (s.compact ? 'mt-3' : 'mt-5 text-lg')}><AddText text={s.intro} /></p>
                {s.logo && (
                  <div className="mt-3">
                    <img src={s.logo.src} alt={s.logo.alt} width={112} height={21} className="block h-auto w-28 max-w-full dark:hidden" />
                    <img src={s.logo.darkSrc} alt={s.logo.alt} width={112} height={21} className="hidden h-auto w-28 max-w-full dark:block" />
                  </div>
                )}
                <div className={'grid ' + (s.compact ? 'mt-6 gap-6' : 'mt-10 gap-10')}>
                  {s.blocks.map((b, j) => <BlockView key={j} block={b} open={open} />)}
                </div>
              </section>
            ))}
          </div>
        </div>
      )}

      <section aria-labelledby="others-title" className="border-t border-[var(--line)] bg-[var(--surface)]">
        <div className="container-site section-y-sm">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 id="others-title" className="display fs-subsection">{t('case.others')}</h2>
            <Link to="/#work" className="chip" data-testid="link-all-work">{t('case.allWork')}</Link>
          </div>
          <ul className="mt-12 grid gap-10 md:grid-cols-2">
            {others.map((p) => <li key={p.slug}><ProjectCard project={p} index={projects.indexOf(p)} size="sm" /></li>)}
          </ul>
          <Link to="/" className="btn-primary mt-16" data-testid="link-back-home-bottom">
            <ArrowLeft size={18} className="arrow" aria-hidden /> {t('case.backHome')}
          </Link>
        </div>
      </section>

      <Lightbox images={images} index={active} onChange={setActive} onClose={() => setActive(null)} />
    </article>
  );
}
