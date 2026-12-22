import { useId, useRef, useState, type KeyboardEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { Maximize2 } from 'lucide-react';
import type { ProjectImage, Tone } from '@/data/project-types';
import { AddText } from '@/lib/add-text';

interface Props {
  label: string;
  items: { label: string; image: ProjectImage }[];
  tone?: Tone;
  open: (img: ProjectImage) => void;
}

/** Several views of one screen in a single frame; the tabs pick which one shows. */
export function ImageTabs({ label, items, tone = 'paper', open }: Props) {
  const { t } = useTranslation();
  const id = useId();
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const { image } = items[active];

  const onKeyDown = (e: KeyboardEvent) => {
    const next = { ArrowRight: active + 1, ArrowLeft: active - 1, Home: 0, End: items.length - 1 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    const n = (next + items.length) % items.length;
    setActive(n);
    tabs.current[n]?.focus();
  };

  return (
    <div className="min-w-0 max-w-full">
      <div className="decision-tabs" role="tablist" aria-label={label} onKeyDown={onKeyDown}>
        {items.map((it, n) => (
          <button key={it.label} ref={(el) => { tabs.current[n] = el; }} type="button" role="tab" id={`${id}-tab-${n}`} aria-controls={`${id}-panel`}
            aria-selected={n === active} tabIndex={n === active ? 0 : -1} className={'decision-tab' + (n === active ? ' is-active' : '')} onClick={() => setActive(n)}>
            {it.label}
          </button>
        ))}
      </div>
      <figure role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-tab-${active}`}>
        <button type="button" onClick={() => open(image)} className={'figure-btn tone-' + tone} aria-label={t('lightbox.open', { alt: image.alt })}>
          {/* From tablet up every view shares one 16:9 stage, so nothing below moves when switching. */}
          <img key={image.src} src={image.src} alt={image.alt} width={image.width ?? 1600} height={image.height ?? 900} loading="lazy" decoding="async"
            className="block max-h-[70vh] w-full object-contain md:aspect-video" />
          <span className="figure-zoom" aria-hidden><Maximize2 size={16} /></span>
        </button>
        {image.caption && <figcaption className="mt-3 text-center text-sm text-[var(--muted-c)]"><AddText text={image.caption} /></figcaption>}
      </figure>
    </div>
  );
}
