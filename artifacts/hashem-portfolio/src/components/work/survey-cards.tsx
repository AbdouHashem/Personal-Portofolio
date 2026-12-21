import type { SurveyItem } from '@/data/project-types';
import { AddText } from '@/lib/add-text';

const pct = (count: number, total: number) => (total ? (count / total) * 100 : 0);
const fmt = (n: number) => (Number.isInteger(n) ? String(n) : n.toFixed(1)) + '%';

/** Survey results drawn in code with the site's own card style and colours (replaces screenshots of the form charts). */
export function SurveyCards({ total, items, caption }: { total: number; items: SurveyItem[]; caption?: string }) {
  return (
    <div className="min-w-0">
      <ul className="grid min-w-0 gap-5 md:grid-cols-2">
        {items.map((it) => {
          const top = Math.max(...it.options.map((o) => o.count));
          return (
            <li key={it.question} className="survey-card grid min-w-0 content-start gap-5 rounded-[var(--radius)] border border-[var(--line)] bg-[var(--card-c)] p-6 md:p-8">
              <div>
                <h3 className="display cs-card-title text-xl"><AddText text={it.question} /></h3>
                <p className="kicker mt-3">{total} responses</p>
              </div>
              {it.kind === 'choice' ? (
                <ul className="grid gap-4">
                  {it.options.map((o) => (
                    <li key={o.label}>
                      <div className="flex items-baseline justify-between gap-4">
                        <span className="text-[var(--soft)]">{o.label}</span>
                        <span className="display tabular-nums">{fmt(pct(o.count, total))}<span className="sr-only"> ({o.count} of {total})</span></span>
                      </div>
                      <div className="survey-track" aria-hidden>
                        <div className={'survey-fill' + (o.count === top ? ' is-top' : '')} style={{ inlineSize: pct(o.count, total) + '%' }} />
                      </div>
                    </li>
                  ))}
                </ul>
              ) : (
                <div>
                  <ul className="survey-scale">
                    {it.options.map((o) => (
                      <li key={o.label} className="survey-col">
                        <span className="survey-col-value tabular-nums">{o.count}<span className="sr-only"> of {total} chose {o.label}</span></span>
                        <div className="survey-col-bar" aria-hidden>
                          <div className={'survey-fill' + (o.count === top ? ' is-top' : '')} style={{ blockSize: pct(o.count, total) + '%' }} />
                        </div>
                        <span className="survey-col-label tabular-nums">{o.label}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-3 text-sm text-[var(--muted-c)]">Rating from 1 (lowest) to 5 (highest). Bars show the number of people.</p>
                </div>
              )}
              {it.comments?.map(comment => (
                <blockquote key={comment} className="border-l-2 border-current pl-4 text-[var(--soft)]">“{comment}”</blockquote>
              ))}
            </li>
          );
        })}
      </ul>
      {caption && <p className="mt-3 text-center text-sm text-[var(--muted-c)]">{caption}</p>}
    </div>
  );
}
