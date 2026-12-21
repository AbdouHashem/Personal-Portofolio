import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { projects, projectCategories } from '@/data/projects';
import { ProjectCard } from './project-card';

const visibleProjects = projects.filter(project => !project.placeholder);
const homepageProjects = [
  ...visibleProjects.filter(project => !project.comingSoon),
  ...visibleProjects.filter(project => project.comingSoon),
].slice(0, 4);

const ALL = '__all__';
// Keep filtering available for a larger portfolio; show every project while hidden.
const SHOW_PROJECT_FILTERS = false;

export function WorkSection({ featuredOnly = false }: { featuredOnly?: boolean }) {
  const { t } = useTranslation();
  const Heading = featuredOnly ? 'h2' : 'h1';
  const collection = featuredOnly ? homepageProjects : visibleProjects;
  const [active, setActive] = useState<string>(ALL);
  const visible = useMemo(
    () => (!SHOW_PROJECT_FILTERS || active === ALL ? collection : collection.filter((p) => p.categories.includes(active))),
    [active, collection],
  );
  const filters = [ALL, ...projectCategories];

  return (
    <section id="work" tabIndex={-1} aria-labelledby="work-title" className="work-grid border-t border-[var(--line)] bg-[var(--surface)] outline-none">
      <div className="container-site section-y">
        <div className="grid gap-4 md:grid-cols-12 md:items-center md:gap-8">
          <div className="md:col-span-7">
            <p className="kicker section-eyebrow">{t('work.kicker')}</p>
            <Heading id="work-title" className="display mt-4 fs-section">{t(featuredOnly ? 'work.title' : 'work.allTitle')}</Heading>
          </div>
          {featuredOnly ? (
            visibleProjects.length > visible.length && (
              <div className="md:col-span-5 md:justify-self-end">
                <Link to="/work" className="inline-flex min-h-11 items-center gap-2 rounded-sm font-medium text-[var(--accent-c)] underline-offset-4 hover:underline"
                  data-testid="link-all-projects">
                  {t('work.viewAll')} <ArrowRight size={20} aria-hidden />
                </Link>
              </div>
            )
          ) : (
            <p className="text-[var(--muted-c)] md:col-span-5 md:text-end">{t('work.intro')}</p>
          )}
        </div>

        {SHOW_PROJECT_FILTERS && <div className="mt-10 border-y border-[var(--line)] py-4">
          <div role="group" aria-label={t('work.filterLabel')} className="-mx-1 flex gap-2 overflow-x-auto px-1 py-1 [scrollbar-width:none]">
            {filters.map((f) => (
              <button key={f} type="button" className="chip" aria-pressed={active === f} onClick={() => setActive(f)}
                data-testid={'button-filter-' + (f === ALL ? 'all' : f.toLowerCase().replace(/\s+/g, '-'))}>
                {f === ALL ? t('work.all') : f}
                <span className="text-xs">{f === ALL ? visibleProjects.length : visibleProjects.filter((p) => p.categories.includes(f)).length}</span>
              </button>
            ))}
          </div>
        </div>}
        <p className="sr-only" aria-live="polite">{t('work.showing', { count: visible.length })}</p>

        <ul className="mt-12 grid gap-x-8 gap-y-16 md:grid-cols-2">
          {visible.map((p, i) => (
            <li key={p.slug} className={'work-item ' + (i % 2 === 1 ? 'md:mt-24' : '')} style={{ animationDelay: Math.min(i, 5) * 70 + 'ms' }}>
              <ProjectCard project={p} index={visibleProjects.indexOf(p)} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
