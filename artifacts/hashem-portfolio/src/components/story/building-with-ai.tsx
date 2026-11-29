import { useTranslation } from 'react-i18next';
import { ArrowUpRight } from 'lucide-react';
import { aiIntro, aiProducts } from '@/data/ai-products';
import { SectionHead } from './section-head';

export function BuildingWithAi() {
  const { t } = useTranslation();
  const isAdd = (v: string) => v.includes('[ADD]');
  return (
    <section id="ai" aria-labelledby="ai-title" className="relative overflow-hidden border-t border-[var(--line)] bg-[var(--surface)]">
      <div aria-hidden className="kufic-grid pointer-events-none absolute inset-0" />
      <div className="container-site relative py-[clamp(5rem,10vw,8rem)]">
        <SectionHead kicker={t('story.aiKicker')} title={t('story.aiTitle')} id="ai-title" />
        <p className="mt-8 max-w-[58ch] text-lg leading-relaxed text-[var(--soft)]">{aiIntro}</p>
        <ul className="mt-14 grid gap-4 lg:grid-cols-3">
          {aiProducts.map((p, i) => (
            <li key={p.id} className="ai-card" data-testid={'card-ai-' + p.id}>
              <div className="flex items-start justify-between gap-4">
                <span className="font-[family-name:var(--font-display)] text-[.8125rem] font-extrabold tracking-[.12em] text-[var(--muted-c)]">{String(i + 1).padStart(2, '0')}</span>
                <span className="chip chip-quiet chip-meta !min-h-8 text-sm" data-testid={'status-ai-' + p.id}>
                  <span className={'ai-dot is-' + p.status} aria-hidden />{t('story.status.' + p.status)}
                </span>
              </div>
              <h3 className={'display mt-10 text-[clamp(1.6rem,3vw,2.1rem)] ' + (isAdd(p.name) ? 'todo' : '')}>{p.name}</h3>
              <p className={'mt-3 max-w-[40ch] ' + (isAdd(p.value) ? 'todo font-medium' : 'text-[var(--soft)]')}>{p.value}</p>
              <div className="mt-auto flex flex-wrap items-end justify-between gap-4 pt-10">
                <ul className="flex flex-wrap gap-2" aria-label={t('story.tools')}>
                  {p.tools.map((tool) => <li key={tool} className={'chip chip-quiet !min-h-8 text-sm ' + (isAdd(tool) ? '!text-[var(--warm)]' : '')}>{tool}</li>)}
                </ul>
                {p.url ? (
                  <a href={p.url} target="_blank" rel="noreferrer" className="circle-btn h-12 w-12" aria-label={t('story.openProduct', { name: p.name })} data-testid={'link-ai-' + p.id}>
                    <ArrowUpRight size={20} aria-hidden />
                  </a>
                ) : (
                  <span role="link" aria-disabled="true" className="circle-btn h-12 w-12 cursor-not-allowed opacity-35" aria-label={t('story.linkMissing')} title={t('story.linkMissing')} data-testid={'link-ai-' + p.id}>
                    <ArrowUpRight size={20} aria-hidden />
                  </span>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
