import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowUpRight } from 'lucide-react';
import type { Project } from '@/data/project-types';
import { AddText } from '@/lib/add-text';

interface Props { project: Project; index: number; size?: 'lg' | 'sm' }

export function ProjectCard({ project, index, size = 'lg' }: Props) {
  const { t } = useTranslation();
  const n = String(index + 1).padStart(2, '0');
  return (
    <article className="project-card group" data-testid={'card-project-' + project.slug}>
      <Link to={'/work/' + project.slug} className="block rounded-[var(--radius)] focus-visible:rounded-[var(--radius)]" data-testid={'link-project-' + project.slug}
        aria-label={t('work.open', { title: project.title })}>
        <div className={'project-cover tone-' + project.cover.tone + (size === 'sm' ? ' aspect-[4/3]' : ' aspect-[5/4]')}>
          <img src={project.cover.src} alt="" loading="lazy" decoding="async"
            className={'cover-img ' + (project.cover.fit === 'contain' ? 'object-contain p-[8%]' : 'object-cover')} />
          <span className="cover-index" aria-hidden>{n}</span>
          <div className="cover-bar">
            <p className="min-w-0 truncate font-semibold"><AddText text={project.title} /></p>
            <ul className="hidden flex-wrap justify-end gap-1.5 sm:flex" aria-label={t('work.categories')}>
              {project.categories.map((c) => <li key={c} className="bar-chip">{c}</li>)}
            </ul>
          </div>
        </div>
        <div className="mt-5 flex items-start gap-5">
          <div className="min-w-0 flex-1">
            <ul className="flex flex-wrap gap-1.5 sm:hidden" aria-label={t('work.categories')}>
              {project.categories.map((c) => <li key={c} className="chip chip-quiet !min-h-8 !px-3 text-sm">{c}</li>)}
            </ul>
            <p className="mt-3 max-w-[52ch] text-[var(--muted-c)] sm:mt-0"><AddText text={project.description} /></p>
          </div>
          <span className="circle-btn size-12 sm:size-14" aria-hidden><ArrowUpRight className="arrow size-[45%]" strokeWidth={2.25} /></span>
        </div>
      </Link>
    </article>
  );
}
