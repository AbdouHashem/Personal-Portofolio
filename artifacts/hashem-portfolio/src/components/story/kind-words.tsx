import { useTranslation } from 'react-i18next';
import { testimonials } from '@/data/testimonials';
import { SectionHead } from './section-head';
import { SnapRail } from './snap-rail';
import { QuoteCard } from './quote-card';

export function KindWords() {
  const { t } = useTranslation();
  return (
    <section id="kind-words" aria-labelledby="kind-words-title" className="border-t border-[var(--line)] bg-[var(--surface)]">
      <div className="container-site py-[clamp(5rem,10vw,8rem)]">
        <SectionHead kicker={t('story.kindKicker')} title={t('story.kindTitle')} id="kind-words-title" showDivider={false} />
        <div className="mt-12">
          <SnapRail label={t('story.kindRail')} id="rail-kind-words">
            {testimonials.map((item, i) => (
              <div key={item.id} data-rail-item className="snap-item"><QuoteCard item={item} index={i} /></div>
            ))}
          </SnapRail>
        </div>
      </div>
    </section>
  );
}
