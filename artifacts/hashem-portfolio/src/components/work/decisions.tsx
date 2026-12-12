import { useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import type { ProjectImage, Tone } from '@/data/project-types';
import { AddText } from '@/lib/add-text';
import { CompareSlider, type CompareNote } from './compare-slider';

export interface DecisionItem {
  title: string;
  /** Which of the main decisions this one puts into practice. */
  serves?: string;
  problem: string;
  decision: string;
  why: string;
  image?: ProjectImage;
  compare?: { before: ProjectImage; after: ProjectImage; beforeLabel?: string; afterLabel?: string; notes?: CompareNote[] };
  tone?: Tone;
}

interface Props {
  items: DecisionItem[];
  open: (img: ProjectImage) => void;
}

/** One design decision at a time: problem, decision and reason, with an image or a before/after slider. */
export function Decisions({ items, open }: Props) {
  const [i, setI] = useState(0);
  const go = (d: 1 | -1) => setI((i + d + items.length) % items.length);
  const it = items[i];

  return (
    <div className="min-w-0 max-w-full">
      <div className="decision-tabs" role="tablist" aria-label="Design decisions">
        {items.map((d, n) => (
          <button key={d.title} type="button" role="tab" aria-selected={n === i} className={'decision-tab' + (n === i ? ' is-active' : '')} onClick={() => setI(n)}>
            {d.title}
          </button>
        ))}
      </div>

      <div className="decision-card" role="tabpanel" key={i}>
        <div className="decision-text">
          {it.serves && <p className="mb-4 text-sm text-[var(--muted-c)]">Part of: <span className="font-medium text-[var(--soft)]"><AddText text={it.serves} /></span></p>}
          <dl className="grid gap-6 md:grid-cols-3 md:gap-8">
            <div><dt className="kicker">Problem</dt><dd className="mt-1 text-[var(--soft)]"><AddText text={it.problem} /></dd></div>
            <div><dt className="kicker">Decision</dt><dd className="mt-1 text-[var(--soft)]"><AddText text={it.decision} /></dd></div>
            <div><dt className="kicker">Why</dt><dd className="mt-1 text-[var(--soft)]"><AddText text={it.why} /></dd></div>
          </dl>
        </div>
        <div className="min-w-0">
          {it.compare ? (
            <CompareSlider {...it.compare} tone={it.tone} aspect="16 / 9" />
          ) : it.image ? (
            <figure>
              <button type="button" onClick={() => open(it.image!)} className={'figure-btn tone-' + (it.tone ?? 'paper')} aria-label={'Open image: ' + it.image.alt}>
                <img src={it.image.src} alt={it.image.alt} width={it.image.width ?? 1600} height={it.image.height ?? 900} loading="lazy" decoding="async"
                  className="block w-full object-contain max-h-[60vh]" />
                <span className="figure-zoom" aria-hidden><Maximize2 size={16} /></span>
              </button>
              {it.image.caption && <figcaption className="mt-3 text-center text-sm text-[var(--muted-c)]"><AddText text={it.image.caption} /></figcaption>}
            </figure>
          ) : null}
        </div>
      </div>

      <div className="ql-controls decision-pager" role="group" aria-label="Decision pager">
        <button type="button" className="ql-arrow" onClick={() => go(-1)} aria-label="Previous decision"><ChevronLeft size={15} strokeWidth={1.75} aria-hidden /></button>
        <span className="ql-count" aria-live="polite" aria-atomic="true">{i + 1} / {items.length}</span>
        <button type="button" className="ql-arrow" onClick={() => go(1)} aria-label="Next decision"><ChevronRight size={15} strokeWidth={1.75} aria-hidden /></button>
      </div>
    </div>
  );
}
