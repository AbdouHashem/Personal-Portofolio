import { useTranslation } from 'react-i18next';
import type { Testimonial } from '@/data/testimonials';

function initials(name: string) {
  if (name.includes('[ADD]')) return '';
  return name.split(/\s+/).map((p) => p[0]).slice(0, 2).join('').toUpperCase();
}

export function QuoteCard({ item, index }: { item: Testimonial; index: number }) {
  const { t } = useTranslation();
  const empty = !item.quote && !item.summary;
  const paragraphs = item.quote?.split(/\n\s*\n/) ?? [];
  return (
    <figure className={'quote-card' + (empty ? ' is-empty' : '')} data-testid={'card-quote-' + item.id}>
      <div className="flex items-center justify-between">
        {item.summary ? <span className="kicker">Feedback summary</span> : <span className="quote-glyph" aria-hidden />}
        <span className="font-[family-name:var(--font-display)] text-sm font-extrabold tracking-[.12em] text-[var(--muted-c)]">{String(index + 1).padStart(2, '0')}</span>
      </div>
      {item.summary ? (
        <p className="mt-8 flex-1 text-xl leading-relaxed text-[var(--text)]">{item.summary}</p>
      ) : <blockquote className="mt-8 flex-1" cite={item.profileUrl}>
        {empty ? (
          <p className="text-lg leading-relaxed text-[var(--muted-c)]">
            <span className="todo">{t('story.quoteMissing')}</span> {t('story.quoteMissingBody')}
          </p>
        ) : (
          <div className="text-xl leading-relaxed text-[var(--text)]">
            <p>{paragraphs[0]}</p>
            {paragraphs.length > 1 && (
              <details className="mt-5">
                <summary className="cursor-pointer rounded-sm text-sm font-semibold text-[var(--accent-c)] underline-offset-4 hover:underline">
                  {t('story.readFullQuote')}
                </summary>
                <div className="mt-5 grid gap-5">
                  {paragraphs.slice(1).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                </div>
              </details>
            )}
          </div>
        )}
      </blockquote>}
      <figcaption className="mt-8 flex items-center gap-4 border-t border-[var(--line)] pt-5">
        {item.photo ? (
          <img className="quote-avatar object-cover" src={item.photo} alt="" width={160} height={160} loading="lazy" decoding="async" />
        ) : (
          <span className="quote-avatar" aria-hidden>{initials(item.name)}</span>
        )}
        <span className="min-w-0">
          {item.profileUrl ? (
            <a className="block rounded-sm font-semibold text-[var(--text)] underline-offset-4 hover:underline" href={item.profileUrl}
              target="_blank" rel="noopener noreferrer">{item.name}</a>
          ) : (
            <span className="block font-semibold text-[var(--text)]">{item.name}</span>
          )}
          <span className="block text-sm text-[var(--muted-c)]">{item.role} · {item.company}</span>
        </span>
      </figcaption>
    </figure>
  );
}
