import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronsLeftRight, Maximize2, X } from 'lucide-react';
import type { ProjectImage, Tone } from '@/data/project-types';
import { AddText } from '@/lib/add-text';

export interface CompareNote {
  side: 'before' | 'after';
  /** Position on the image, in percent from the left and top. */
  x: number;
  y: number;
  title: string;
  text?: string;
}

interface Props {
  before: ProjectImage;
  after: ProjectImage;
  beforeLabel?: string;
  afterLabel?: string;
  caption?: string;
  tone?: Tone;
  notes?: CompareNote[];
  /** CSS aspect-ratio for the frame, such as '16 / 9'. The images are cropped to fit. Defaults to the After image's shape. */
  aspect?: string;
  /** Show the expand button. Off inside the expanded view itself. */
  expandable?: boolean;
}

/** Before / after comparison. Drag the handle, click anywhere, or use the arrow keys on the slider. */
export function CompareSlider({ before, after, beforeLabel = 'Before', afterLabel = 'After', caption, tone = 'paper', notes = [], aspect, expandable = true }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState(50);
  const [openNote, setOpenNote] = useState<number | null>(null);
  /** Phones show the selected note in a panel under the image instead of a card over it. Starts on the first note. */
  const [sel, setSel] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const expandBtn = useRef<HTMLButtonElement>(null);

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
        style={{ aspectRatio: aspect ?? `${w} / ${h}` }}
        onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); moveTo(e.clientX); }}
        onPointerMove={(e) => { if (e.currentTarget.hasPointerCapture(e.pointerId)) moveTo(e.clientX); }}
      >
        <img src={after.src} alt={after.alt} width={w} height={h} loading="lazy" decoding="async" draggable={false} className="compare-img" />
        <img src={before.src} alt={before.alt} width={before.width ?? w} height={before.height ?? h} loading="lazy" decoding="async" draggable={false}
          className="compare-img" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }} />
        <span className="compare-label" style={{ insetInlineStart: '0.75rem' }}>{beforeLabel}</span>
        <span className="compare-label" style={{ insetInlineEnd: '0.75rem' }}>{afterLabel}</span>
        {notes.map((n, i) => {
          const visible = n.side === 'before' ? n.x < pos : n.x > pos;
          return (
            <div key={i} className={'compare-note compare-note-' + n.side + (visible ? '' : ' is-hidden') + (sel === i ? ' is-selected' : '')} style={{ left: `${n.x}%`, top: `${n.y}%` }}
              onPointerDown={(e) => e.stopPropagation()}>
              <button type="button" className="compare-pin" aria-expanded={openNote === i} tabIndex={visible ? 0 : -1}
                onClick={() => { setOpenNote(openNote === i ? null : i); setSel(i); }}>
                <span className="compare-dot" aria-hidden />
                <span className="compare-note-card">
                  <strong>{n.title}</strong>
                  {n.text && openNote === i && <span className="compare-note-text">{n.text}</span>}
                </span>
              </button>
            </div>
          );
        })}
        {expandable && (
          <button ref={expandBtn} type="button" className="compare-expand" aria-label={`Expand ${beforeLabel} and ${afterLabel} comparison`}
            onPointerDown={(e) => e.stopPropagation()} onClick={() => setExpanded(true)}>
            <Maximize2 size={16} aria-hidden />
          </button>
        )}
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
      {notes.length > 0 && (
        <div className="compare-note-panel" aria-live="polite">
          {notes.map((n, i) => (
            <div key={i} className={'compare-note-panel-item' + (sel === i ? ' is-active' : '')} aria-hidden={sel !== i}>
              <span className="kicker">{n.side === 'before' ? beforeLabel : afterLabel}</span>
              <strong>{n.title}</strong>
              {n.text && <span>{n.text}</span>}
            </div>
          ))}
        </div>
      )}
      {caption && <figcaption className="mt-3 text-center text-sm text-[var(--muted-c)]"><AddText text={caption} /></figcaption>}
      {expanded && (
        <CompareModal onClose={() => { setExpanded(false); expandBtn.current?.focus({ preventScroll: true }); }}
          before={before} after={after} beforeLabel={beforeLabel} afterLabel={afterLabel} caption={caption} tone={tone} notes={notes} />
      )}
    </figure>
  );
}

/** Full-screen view of the same slider (uncropped, with its notes). Esc or the close button returns. */
function CompareModal({ onClose, ...props }: Omit<Props, 'aspect' | 'expandable'> & { onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const w = props.after.width ?? 1600;
  const h = props.after.height ?? 900;
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { e.preventDefault(); onClose(); } };
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = prevOverflow; };
  }, [onClose]);
  return createPortal(
    <div role="dialog" aria-modal="true" aria-label="Before and after comparison" className="lightbox compare-modal"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="flex items-center justify-end px-[clamp(1rem,3vw,2rem)] pt-4">
        <button ref={closeRef} type="button" className="lb-btn" onClick={onClose} aria-label="Close"><X size={20} aria-hidden /></button>
      </div>
      <div className="compare-modal-body" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
        <div className="compare-modal-frame" style={{ ['--ar' as string]: w / h }}>
          <CompareSlider {...props} expandable={false} />
        </div>
      </div>
    </div>,
    document.body,
  );
}
