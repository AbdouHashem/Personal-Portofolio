import { useTranslation } from 'react-i18next';
import { teaching } from '@/data/teaching';
import { SectionHead } from './section-head';
import { SnapRail } from './snap-rail';
import { QuoteCard } from './quote-card';

export function Teaching() {
  const { t } = useTranslation();
  const isAdd = (v: string) => v.includes('[ADD]');
  return (
    <section id="teaching" aria-labelledby="teaching-title" className="border-t border-[var(--line)] bg-[var(--bg)]">
      <div className="container-site py-[clamp(5rem,10vw,8rem)]">
        <SectionHead kicker={t('story.teachKicker')} title={t('story.teachTitle')} id="teaching-title" />
        <p className="mt-8 max-w-[58ch] text-lg leading-relaxed text-[var(--soft)]">{teaching.intro}</p>

        <div className="mt-14 overflow-hidden rounded-[20px] border border-[var(--line)] bg-[var(--card-c)]">
          <div className="hidden grid-cols-[3rem_1.6fr_1fr_.6fr_.8fr] gap-4 border-b border-[var(--line)] px-6 py-4 text-sm text-[var(--muted-c)] md:grid">
            <span aria-hidden />
            <span>{t('story.colInitiative')}</span><span>{t('story.colRole')}</span><span>{t('story.colYear')}</span><span className="text-end">{t('story.colLearners')}</span>
          </div>
          <ol>
            {teaching.initiatives.map((it, i) => (
              <li key={it.id} className="teach-row grid grid-cols-[3rem_1fr] gap-x-4 gap-y-1 border-b border-[var(--line)] px-6 py-6 last:border-b-0 md:grid-cols-[3rem_1.6fr_1fr_.6fr_.8fr] md:items-center" data-testid={'row-initiative-' + it.id}>
                <span className="font-[family-name:var(--font-display)] text-[.8125rem] font-extrabold tracking-[.12em] text-[var(--accent-c)] md:row-auto">{String(i + 1).padStart(2, '0')}</span>
                <span className={'text-lg font-semibold ' + (isAdd(it.name) ? 'todo' : '')}>{it.name}</span>
                <span className={'col-start-2 md:col-start-auto ' + (isAdd(it.role) ? 'todo' : 'text-[var(--soft)]')}><span className="sr-only md:hidden">{t('story.colRole')}: </span>{it.role}</span>
                <span className={'col-start-2 md:col-start-auto ' + (isAdd(it.year) ? 'todo' : 'text-[var(--soft)]')}><span className="sr-only">{t('story.colYear')}: </span>{it.year}</span>
                <span className="col-start-2 md:col-start-auto md:text-end">
                  {it.learners === null
                    ? <span className="todo">{t('story.learnersMissing')}</span>
                    : <span className="font-[family-name:var(--font-display)] text-2xl font-extrabold">{it.learners.toLocaleString()} <span className="text-sm font-medium text-[var(--muted-c)]">{t('story.learners')}</span></span>}
                </span>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-20">
          <h3 className="kicker">{t('story.studentsKicker')}</h3>
          <div className="mt-2">
            <SnapRail label={t('story.studentsRail')} id="rail-students">
              {teaching.studentTestimonials.map((item, i) => (
                <div key={item.id} data-rail-item className="snap-item"><QuoteCard item={item} index={i} /></div>
              ))}
            </SnapRail>
          </div>
        </div>
      </div>
    </section>
  );
}
