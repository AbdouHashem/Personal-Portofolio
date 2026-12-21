import { useEffect, useRef } from 'react';
import { SnapRail } from '../story/snap-rail';
import type { SurveyItem } from '@/data/project-types';
import { AddText } from '@/lib/add-text';

const pct = (count: number, total: number) => (total ? (count / total) * 100 : 0);
const fmt = (n: number) => (Number.isInteger(n) ? String(n) : n.toFixed(1)) + '%';

/** Survey results drawn in code with the site's own card style and colours (replaces screenshots of the form charts). */
export function SurveyCards({ title, total, items, caption }: { title: string; total: number; items: SurveyItem[]; caption?: string }) {
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!container.current || !('IntersectionObserver' in window)) return;
    container.current.classList.add('survey-ready');
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.intersectionRatio < 0.35) continue;
        entry.target.classList.add('is-revealed');
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.35 });

    container.current.querySelectorAll('.survey-card').forEach(card => observer.observe(card));
    return () => observer.disconnect();
  }, [items]);

  return (
    <div ref={container} className="min-w-0">
      <SnapRail id="rail-survey" label={title} stackHeadingOnMobile
        heading={<h3 className="display fs-block">{title}</h3>}>
        {items.map((it, index) => {
          const top = Math.max(...it.options.map((o) => o.count));
          return (
            <article key={it.question} data-rail-item className="snap-item">
              <div className="survey-card relative w-full grid min-w-0 content-start gap-5 rounded-[var(--radius)] border border-[var(--line)] bg-[var(--card-c)] p-6 md:p-8">
                <div>
                  <h4 className="display cs-card-title text-xl"><AddText text={it.question} /></h4>
                  <p className="kicker mt-3">{total} responses <span className="float-end">{index + 1} / {items.length}</span></p>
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
              </div>
            </article>
          );
        })}
      </SnapRail>
      {caption && <p className="mt-3 text-center text-sm text-[var(--muted-c)]">{caption}</p>}
    </div>
  );
}
