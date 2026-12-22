import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowUpRight } from 'lucide-react';
import type { Project } from '@/data/project-types';
import { AddText } from '@/lib/add-text';

interface Props { project: Project; index: number; size?: 'lg' | 'sm' }

export function ProjectCard({ project, index }: Props) {
  const { t } = useTranslation();
  const n = String(index + 1).padStart(2, '0');
  return (
    <article className="project-card group" data-testid={'card-project-' + project.slug}>
      <Link to={'/work/' + project.slug} className="block rounded-[var(--radius)] focus-visible:rounded-[var(--radius)]" data-testid={'link-project-' + project.slug}
        aria-label={t('work.open', { title: project.title })}>
        <div className={'project-cover tone-' + project.cover.tone + ' aspect-[4/3]'}>
          <img src={project.cover.src} alt="" loading="lazy" decoding="async"
            className={'cover-img ' + (project.cover.fit === 'contain' ? 'object-contain p-[8%]' : 'object-cover')} />
          <span className="cover-index" aria-hidden>{n}</span>
        </div>
        <div className="mt-5 flex items-start justify-between gap-5">
          <div className="min-w-0 flex-1">
            <p className="card-title" title={project.title}>
              <AddText text={project.title} />
            </p>
            {project.caseStudy?.title && <p className="mt-2 text-[var(--soft)] text-pretty">{project.caseStudy.title}</p>}
            {project.comingSoon ? <p className="mt-3 text-[var(--muted-c)]">Coming soon</p> : <ul className="mt-3 flex flex-wrap gap-1.5" aria-label={t('work.categories')}>
              {project.categories.map((c) => <li key={c} className="chip chip-quiet card-chip">{c}</li>)}
            </ul>}
          </div>
          <span className="circle-btn size-12 shrink-0 sm:size-14" aria-hidden><ArrowUpRight className="arrow size-[45%]" strokeWidth={2.25} /></span>
        </div>
      </Link>
    </article>
  );
}
