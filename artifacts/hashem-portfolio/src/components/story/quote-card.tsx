import { useTranslation } from 'react-i18next';
import type { Testimonial } from '@/data/testimonials';

function initials(name: string) {
  if (name.includes('[ADD]')) return '';
  return name.split(/\s+/).map((p) => p[0]).slice(0, 2).join('').toUpperCase();
}

export function QuoteCard({ item, index }: { item: Testimonial; index: number }) {
  const { t } = useTranslation();
  const empty = !item.quote;
  return (
    <figure className={'quote-card' + (empty ? ' is-empty' : '')} data-testid={'card-quote-' + item.id}>
      <div className="flex items-center justify-between">
        <span className="quote-glyph" aria-hidden />
        <span className="font-[family-name:var(--font-display)] text-[.8125rem] font-extrabold tracking-[.12em] text-[var(--muted-c)]">{String(index + 1).padStart(2, '0')}</span>
      </div>
      <blockquote className="mt-8 flex-1">
        {empty ? (
          <p className="text-lg leading-relaxed text-[var(--muted-c)]">
            <span className="todo">{t('story.quoteMissing')}</span> {t('story.quoteMissingBody')}
          </p>
        ) : (
          <p className="text-xl leading-relaxed text-[var(--text)]">{item.quote}</p>
        )}
      </blockquote>
      <figcaption className="mt-8 flex items-center gap-4 border-t border-[var(--line)] pt-5">
        <span className="quote-avatar" aria-hidden>{initials(item.name)}</span>
        <span className="min-w-0">
          <span className="block font-semibold text-[var(--text)]">{item.name}</span>
          <span className="block text-sm text-[var(--muted-c)]">{item.role} · {item.company}</span>
        </span>
      </figcaption>
    </figure>
  );
}
