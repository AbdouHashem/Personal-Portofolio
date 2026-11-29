import { useTranslation } from 'react-i18next';

interface Props { id: 'work' | 'about'; phase: 2 | 3; index: string; tone?: 'bg' | 'surface' }

/** Honest anchor target for sections scheduled in a later build phase. */
export function PhasePlaceholder({ id, phase, index, tone = 'bg' }: Props) {
  const { t } = useTranslation();
  return (
    <section id={id} tabIndex={-1} aria-labelledby={id + '-title'}
      className={'border-t border-[var(--line)] outline-none ' + (tone === 'surface' ? 'bg-[var(--surface)]' : 'bg-[var(--bg)]')}>
      <div className="container-site grid gap-8 py-[clamp(5rem,10vw,8rem)] md:grid-cols-12">
        <div className="md:col-span-4">
          <p className="kicker">{index}</p>
          <div className="pixel-divider mt-5" aria-hidden><span /><span /><span /></div>
        </div>
        <div className="md:col-span-8">
          <h2 id={id + '-title'} className="display text-[clamp(2.5rem,5vw,3.5rem)]">{t('phase.' + id + '.title')}</h2>
          <p className="mt-5 max-w-[52ch] text-[var(--muted-c)]">{t('phase.' + id + '.body')}</p>
          <span className="chip chip-quiet mt-8" data-testid={'status-phase-' + id}>
            <span className="size-1.5 bg-[var(--warm)]" aria-hidden /> {t('phase.label')} · Phase {phase}
          </span>
        </div>
      </div>
    </section>
  );
}
