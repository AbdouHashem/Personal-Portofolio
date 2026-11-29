import { useTranslation } from 'react-i18next';
import { aiIntro } from '@/data/ai-products';
import { aiShowcaseCards } from '@/data/ai-showcase';
import { AddText } from '@/lib/add-text';
import { SectionHead } from './section-head';

export function AiShowcase() {
  const { t } = useTranslation();

  return (
    <section id="ai-showcase" aria-labelledby="ai-showcase-title"
      className="relative overflow-hidden border-t border-[var(--line)] bg-[var(--surface)]">
      <div aria-hidden className="kufic-grid pointer-events-none absolute inset-0" />
      <div className="container-site relative py-[clamp(5rem,10vw,8rem)]">
        <SectionHead kicker={t('story.aiKicker')} title={t('story.aiTitle')} id="ai-showcase-title" />
        <p className="mt-8 max-w-[58ch] text-lg leading-relaxed text-[var(--soft)]">{aiIntro}</p>
        <ul className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {aiShowcaseCards.map((card) => (
            <li key={card.id} className="flex">
              <article className="flex w-full flex-col overflow-hidden rounded-[20px] border border-[var(--line)] bg-[var(--card-c)]"
                data-testid={'card-ai-showcase-' + card.id}>
                <div className="aspect-[2/1] overflow-hidden bg-[var(--bg)]">
                  <img src={card.image} alt="" width={1200} height={600} loading="lazy"
                    className="h-full w-full object-cover" />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-[family-name:var(--font-display)] text-xl font-extrabold leading-tight tracking-[-.01em]">
                    <AddText text={card.title} />
                  </h3>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {card.chips.map((chip) => (
                      <li key={chip} className="chip chip-quiet min-h-8 px-3 text-[.8125rem]">
                        <AddText text={chip} />
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 flex-1 leading-relaxed text-[var(--soft)]"><AddText text={card.description} /></p>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
