import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import type { ProjectImage } from '@/data/project-types';
import { AddText } from '@/lib/add-text';

interface Props {
  label?: string;
  images: ProjectImage[];
  open: (img: ProjectImage) => void;
}

/** One framed UI shot at a time: swipe, arrows or dots. Clicking a slide opens the lightbox. */
export function QuickLook({ label, images, open }: Props) {
  const { t } = useTranslation();
  const track = useRef<HTMLUListElement>(null);
  const [current, setCurrent] = useState(0);
  const title = label ?? t('case.quickLook');

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const onScroll = () => {
      const w = el.clientWidth || 1;
      setCurrent(Math.min(images.length - 1, Math.max(0, Math.round(Math.abs(el.scrollLeft) / w))));
    };
    el.addEventListener('scroll', onScroll, { passive: true });
    return () => el.removeEventListener('scroll', onScroll);
  }, [images.length]);

  const goTo = (i: number) => {
    const el = track.current;
    if (!el) return;
    const dir = document.documentElement.dir === 'rtl' ? -1 : 1;
    el.scrollTo({ left: i * el.clientWidth * dir, behavior: 'smooth' });
  };
  const go = (d: 1 | -1) => goTo(Math.min(images.length - 1, Math.max(0, current + d)));
  const caption = images[current]?.caption;

  return (
    <section aria-label={title} className="quick-look" data-testid="section-quick-look">
      <div className="container-wide">
        <div className="mb-5 flex items-end justify-between gap-4">
          <p className="kicker flex items-center gap-3">
            <span>{title}</span>
            <span className="tabular-nums text-[var(--muted-c)] normal-case tracking-normal" aria-live="polite" data-testid="text-quicklook-count">
              {current + 1} / {images.length}
            </span>
          </p>
          <div className="flex gap-2">
            <button type="button" className="circle-btn ql-btn" onClick={() => go(-1)} disabled={current === 0} aria-label={t('lightbox.prev')} data-testid="button-quicklook-prev">
              <ChevronLeft size={20} className="arrow" aria-hidden />
            </button>
            <button type="button" className="circle-btn ql-btn" onClick={() => go(1)} disabled={current === images.length - 1} aria-label={t('lightbox.next')} data-testid="button-quicklook-next">
              <ChevronRight size={20} className="arrow" aria-hidden />
            </button>
          </div>
        </div>
        <ul ref={track} className="ql-track" tabIndex={0} aria-label={title}>
          {images.map((im, i) => (
            <li key={i} className="ql-slide" aria-roledescription="slide" aria-label={t('lightbox.count', { current: i + 1, total: images.length })}>
              <button type="button" className="ql-card tone-surface" onClick={() => open(im)} aria-label={t('lightbox.open', { alt: im.alt })} data-testid={'button-quicklook-' + i}>
                <img src={im.src} alt={im.alt} loading={i === 0 ? 'eager' : 'lazy'} draggable={false} />
                <span className="figure-zoom" aria-hidden><Maximize2 size={16} /></span>
              </button>
            </li>
          ))}
        </ul>
        {caption && <p className="mt-3 text-sm text-[var(--muted-c)]" data-testid="text-quicklook-caption"><AddText text={caption} /></p>}
        <div className="ql-dots" role="group" aria-label={title}>
          {images.map((_, i) => (
            <button key={i} type="button" className="ql-dot" aria-current={i === current ? 'true' : undefined}
              onClick={() => goTo(i)} aria-label={t('lightbox.count', { current: i + 1, total: images.length })} data-testid={'button-quicklook-dot-' + i} />
          ))}
        </div>
      </div>
    </section>
  );
}
