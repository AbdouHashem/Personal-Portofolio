import { useEffect, useRef, useState, type CSSProperties, type TouchEvent } from 'react';
import { ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import type { ProjectImage, Tone } from '@/data/project-types';
import { AddText } from '@/lib/add-text';
import { CompareSlider, type CompareNote } from './compare-slider';

export interface DecisionItem {
  title: string;
  problem: string;
  decision: string;
  why: string;
  image?: ProjectImage;
  compare?: { before: ProjectImage; after: ProjectImage; beforeLabel?: string; afterLabel?: string; notes?: CompareNote[] };
  /** A switcher over several screenshots in one frame; the buttons are the labels. */
  levels?: { label: string; image: ProjectImage }[];
  tone?: Tone;
}

/**
 * Experiment: scale the media so tabs, text and image fit one screen.
 * To go back to the old full-width layout, set this to false (or revert the commit that added it).
 */
const FIT_TO_VIEWPORT = true;

/** Height in the media box that is not the image itself (the caption), so every tab fills the same stage. */
function extraRem(it: DecisionItem): string {
  const caption = it.levels ? it.levels[0]?.image.caption : it.image?.caption;
  return (caption ? 2 : 0) + 'rem';
}

function mediaRatio(it: DecisionItem): number {
  const im = it.levels?.[0]?.image ?? it.image;
  if (it.compare) return 16 / 9;
  return im ? (im.width ?? 16) / (im.height ?? 9) : 16 / 9;
}

interface Props {
  items: DecisionItem[];
  open: (img: ProjectImage) => void;
}

/** One design decision at a time: problem, decision and reason, with an image or a before/after slider. */
export function Decisions({ items, open }: Props) {
  const [i, setI] = useState(0);
  const [lv, setLv] = useState(0);
  const go = (d: 1 | -1) => { setI((i + d + items.length) % items.length); setLv(0); };
  const it = items[i];
  const tabsRef = useRef<HTMLDivElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);

  // Keep the active tab in view when the decision changes by swipe or arrow.
  useEffect(() => {
    const box = tabsRef.current;
    const el = box?.querySelector<HTMLElement>('.is-active');
    if (box && el) box.scrollTo({ left: el.offsetLeft - (box.clientWidth - el.offsetWidth) / 2, behavior: 'smooth' });
  }, [i]);

  // Touch: swipe sideways on the card to move between decisions (the before/after slider and tab rows keep their own drag).
  const onTouchStart = (e: TouchEvent) => {
    const t = e.touches[0];
    touch.current = (e.target as HTMLElement).closest('.compare, .level-switch') ? null : { x: t.clientX, y: t.clientY };
  };
  const onTouchEnd = (e: TouchEvent) => {
    const s = touch.current; touch.current = null;
    if (!s) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - s.x, dy = t.clientY - s.y;
    if (Math.abs(dx) > 56 && Math.abs(dx) > Math.abs(dy) * 1.5) go(dx < 0 ? 1 : -1);
  };

  return (
    <div className="min-w-0 max-w-full">
      <div className="decision-tabs" role="tablist" aria-label="Design decisions" ref={tabsRef}>
        {items.map((d, n) => (
          <button key={d.title} type="button" role="tab" aria-selected={n === i} className={'decision-tab' + (n === i ? ' is-active' : '')} onClick={() => { setI(n); setLv(0); }}>
            {d.title}
          </button>
        ))}
      </div>

      <div className="decision-card" role="tabpanel" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
        <div className="decision-text">
          {items.map((d, n) => (
            <dl key={d.title} className={'decision-text-slot grid gap-6 md:grid-cols-3 md:gap-8' + (n === i ? ' is-active' : '')} aria-hidden={n !== i}>
              <div><dt className="kicker">Problem</dt><dd className="mt-1 text-[var(--soft)]"><AddText text={d.problem} /></dd></div>
              <div><dt className="kicker">Decision</dt><dd className="mt-1 text-[var(--soft)]"><AddText text={d.decision} /></dd></div>
              <div><dt className="kicker">Why</dt><dd className="mt-1 text-[var(--soft)]"><AddText text={d.why} /></dd></div>
            </dl>
          ))}
        </div>
        <div className="decision-stage">
          {items.map((d, n) => (
            <div key={d.title} className={'decision-slot' + (n === i ? ' is-active' : '')} aria-hidden={n !== i} {...(n !== i ? { inert: '' as unknown as boolean } : {})}>
              <DecisionMedia it={d} lv={n === i ? lv : 0} setLv={setLv} open={open} />
            </div>
          ))}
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

function DecisionMedia({ it, lv, setLv, open }: { it: DecisionItem; lv: number; setLv: (n: number) => void; open: (img: ProjectImage) => void }) {
  return (
    <div className={'min-w-0' + (FIT_TO_VIEWPORT ? ' decision-media' : '') + (it.levels ? ' has-side' : '')} style={FIT_TO_VIEWPORT ? ({ '--ar': mediaRatio(it), '--extra': extraRem(it) } as CSSProperties) : undefined}>
      {it.levels ? (
        <div className="decision-levels">
          <div className="level-switch" role="group" aria-label="Filter levels">
            {it.levels.map((l, n) => (
              <button key={l.label} type="button" aria-pressed={n === lv} className={'decision-tab' + (n === lv ? ' is-active' : '')} onClick={() => setLv(n)}>{l.label}</button>
            ))}
          </div>
          <LevelFigure image={it.levels[Math.min(lv, it.levels.length - 1)].image} tone={it.tone} open={open} />
        </div>
      ) : it.compare ? (
        <CompareSlider {...it.compare} tone={it.tone} aspect="16 / 9" />
      ) : it.image ? (
        <figure>
          <button type="button" onClick={() => open(it.image!)} className={'figure-btn tone-' + (it.tone ?? 'paper')} aria-label={'Open image: ' + it.image.alt}>
            <img src={it.image.src} alt={it.image.alt} width={it.image.width ?? 1600} height={it.image.height ?? 900} loading="lazy" decoding="async"
              className={'block w-full object-contain ' + (it.tone === 'navy' ? '' : 'max-h-[60vh]')} />
            <span className="figure-zoom" aria-hidden><Maximize2 size={16} /></span>
          </button>
          {it.image.caption && <figcaption className="mt-3 text-center text-sm text-[var(--muted-c)]"><AddText text={it.image.caption} /></figcaption>}
        </figure>
      ) : null}
    </div>
  );
}

function LevelFigure({ image, tone, open }: { image: ProjectImage; tone?: Tone; open: (img: ProjectImage) => void }) {
  return (
    <figure>
      <button type="button" onClick={() => open(image)} className={'figure-btn tone-' + (tone ?? 'paper')} aria-label={'Open image: ' + image.alt}>
        <img src={image.src} alt={image.alt} width={image.width ?? 1400} height={image.height ?? 713} decoding="async" className="block w-full object-contain" />
        <span className="figure-zoom" aria-hidden><Maximize2 size={16} /></span>
      </button>
      {image.caption && <figcaption className="mt-3 text-center text-sm text-[var(--muted-c)]"><AddText text={image.caption} /></figcaption>}
    </figure>
  );
}
