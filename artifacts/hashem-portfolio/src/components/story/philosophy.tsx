import { useTranslation } from 'react-i18next';
import { philosophy } from '@/data/philosophy';

export function Philosophy() {
  const { t } = useTranslation();
  return (
    <section id="philosophy" aria-labelledby="philosophy-title" className="border-t border-[var(--line)] bg-[var(--bg)]">
      <div className="container-site py-[clamp(5rem,10vw,8rem)]">
        <p className="kicker">{t('story.philoKicker')}</p>
        <div className="mt-8 grid items-center gap-14 lg:grid-cols-[1.35fr_1fr] lg:gap-20">
          <h2 id="philosophy-title" className="display text-[clamp(2.25rem,5.2vw,4.25rem)]">
            {philosophy.statement} <span className="text-[var(--accent-c)]">{philosophy.emphasis}</span>
          </h2>
          <figure className="balance" aria-label={t('story.balanceLabel')}>
            <div className="balance-sq is-function"><span>{t('story.function')}</span></div>
            <div className="balance-sq is-beauty"><span>{t('story.beauty')}</span></div>
            <div className="balance-overlap" aria-hidden />
          </figure>
        </div>

        <ol className="mt-20 grid gap-px overflow-hidden rounded-[20px] border border-[var(--line)] bg-[var(--line)] md:grid-cols-3">
          {philosophy.principles.map((p, i) => (
            <li key={p.id} className="flex flex-col gap-4 bg-[var(--card-c)] p-7" data-testid={'text-principle-' + p.id}>
              <span className="font-[family-name:var(--font-display)] text-[.8125rem] font-extrabold tracking-[.12em] text-[var(--accent-c)]">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="font-[family-name:var(--font-display)] text-xl font-extrabold leading-tight">{p.title}</h3>
              <p className="text-[var(--soft)]">{p.body.split('[ADD').map((chunk, k) => k === 0 ? chunk : <span key={k} className="todo">[ADD{chunk}</span>)}</p>
            </li>
          ))}
        </ol>

        <div className="mt-16 flex flex-wrap items-center gap-6">
          <div className="pixel-divider" aria-hidden><span /><span /><span /></div>
          <p className="display text-[clamp(1.5rem,3vw,2.25rem)]">{philosophy.closing}</p>
        </div>
      </div>
    </section>
  );
}
