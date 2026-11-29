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
          <SnapRail label={t('story.kindRail')} id="rail-kind-words" stackHeadingOnMobile
            heading={<SectionHead kicker={t('story.kindKicker')} title={t('story.kindTitle')} id="kind-words-title" />}>
            {testimonials.map((item, i) => (
              <div key={item.id} data-rail-item className="snap-item"><QuoteCard item={item} index={i} /></div>
            ))}
          </SnapRail>
      </div>
    </section>
  );
}
