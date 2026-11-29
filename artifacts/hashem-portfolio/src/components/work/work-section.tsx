import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { projects, projectCategories } from '@/data/projects';
import { ProjectCard } from './project-card';

const ALL = '__all__';
// Keep filtering available for a larger portfolio; show every project while hidden.
const SHOW_PROJECT_FILTERS = false;

export function WorkSection() {
  const { t } = useTranslation();
  const [active, setActive] = useState<string>(ALL);
  const visible = useMemo(
    () => (!SHOW_PROJECT_FILTERS || active === ALL ? projects : projects.filter((p) => p.categories.includes(active))),
    [active],
  );
  const filters = [ALL, ...projectCategories];

  return (
    <section id="work" tabIndex={-1} aria-labelledby="work-title" className="work-grid border-t border-[var(--line)] bg-[var(--surface)] outline-none">
      <div className="container-site py-[clamp(5rem,10vw,8.5rem)]">
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="kicker section-eyebrow">{t('work.kicker')}</p>
            <h2 id="work-title" className="display mt-4 text-[clamp(2.5rem,5.6vw,3.75rem)]">{t('work.title')}</h2>
          </div>
          <p className="text-[var(--muted-c)] md:col-span-5 md:text-end">{t('work.intro')}</p>
        </div>

        {SHOW_PROJECT_FILTERS && <div className="mt-10 border-y border-[var(--line)] py-4">
          <div role="group" aria-label={t('work.filterLabel')} className="-mx-1 flex gap-2 overflow-x-auto px-1 py-1 [scrollbar-width:none]">
            {filters.map((f) => (
              <button key={f} type="button" className="chip" aria-pressed={active === f} onClick={() => setActive(f)}
                data-testid={'button-filter-' + (f === ALL ? 'all' : f.toLowerCase().replace(/\s+/g, '-'))}>
                {f === ALL ? t('work.all') : f}
                <span className="text-xs">{f === ALL ? projects.length : projects.filter((p) => p.categories.includes(f)).length}</span>
              </button>
            ))}
          </div>
        </div>}
        <p className="sr-only" aria-live="polite">{t('work.showing', { count: visible.length })}</p>

        <ul className="mt-12 grid gap-x-8 gap-y-16 md:grid-cols-2">
          {visible.map((p, i) => (
            <li key={p.slug} className={'work-item ' + (i % 2 === 1 ? 'md:mt-24' : '')} style={{ animationDelay: Math.min(i, 5) * 70 + 'ms' }}>
              <ProjectCard project={p} index={projects.indexOf(p)} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
