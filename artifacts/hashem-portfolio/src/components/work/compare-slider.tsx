import { useCallback, useRef, useState } from 'react';
import { ChevronsLeftRight } from 'lucide-react';
import type { ProjectImage, Tone } from '@/data/project-types';
import { AddText } from '@/lib/add-text';

interface Props {
  before: ProjectImage;
  after: ProjectImage;
  beforeLabel?: string;
  afterLabel?: string;
  caption?: string;
  tone?: Tone;
}

/** Before / after comparison. Drag the handle, click anywhere, or use the arrow keys on the slider. */
export function CompareSlider({ before, after, beforeLabel = 'Before', afterLabel = 'After', caption, tone = 'paper' }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState(50);

  const moveTo = useCallback((clientX: number) => {
    const el = box.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    setPos(Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100)));
  }, []);

  const w = after.width ?? 1600;
  const h = after.height ?? 900;

  return (
    <figure>
      <div
        ref={box}
        dir="ltr"
        className={'compare tone-' + tone}
        style={{ aspectRatio: `${w} / ${h}` }}
        onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); moveTo(e.clientX); }}
        onPointerMove={(e) => { if (e.currentTarget.hasPointerCapture(e.pointerId)) moveTo(e.clientX); }}
      >
        <img src={after.src} alt={after.alt} width={w} height={h} loading="lazy" decoding="async" draggable={false} className="compare-img" />
        <img src={before.src} alt={before.alt} width={before.width ?? w} height={before.height ?? h} loading="lazy" decoding="async" draggable={false}
          className="compare-img" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }} />
        <span className="compare-label" style={{ insetInlineStart: '0.75rem' }}>{beforeLabel}</span>
        <span className="compare-label" style={{ insetInlineEnd: '0.75rem' }}>{afterLabel}</span>
        <div className="compare-line" style={{ left: `${pos}%` }} aria-hidden>
          <span className="compare-knob"><ChevronsLeftRight size={18} /></span>
        </div>
        <input
          type="range" min={0} max={100} step={1} value={Math.round(pos)}
          onChange={(e) => setPos(Number(e.target.value))}
          aria-label={`Compare ${beforeLabel} and ${afterLabel}`}
          className="compare-range"
        />
      </div>
      {caption && <figcaption className="mt-3 text-center text-sm text-[var(--muted-c)]"><AddText text={caption} /></figcaption>}
    </figure>
  );
}
