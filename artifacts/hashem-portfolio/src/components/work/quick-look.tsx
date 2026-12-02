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

/** Swipeable strip of UI shots: scroll-snap, prev/next buttons, counter. Clicking a slide opens the lightbox. */
export function QuickLook({ label, images, open }: Props) {
  const { t } = useTranslation();
  const track = useRef<HTMLUListElement>(null);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const onScroll = () => {
      const slides = Array.from(el.children) as HTMLElement[];
      const mid = Math.abs(el.scrollLeft) + el.clientWidth / 2;
      let best = 0, dist = Infinity;
      slides.forEach((s, i) => {
        const c = s.offsetLeft + s.offsetWidth / 2;
        // offsetLeft is relative to the track's offset parent; normalise against the first slide.
        const d = Math.abs(c - slides[0].offsetLeft - mid);
        if (d < dist) { dist = d; best = i; }
      });
      setCurrent(best);
    };
    el.addEventListener('scroll', onScroll, { passive: true });
    return () => el.removeEventListener('scroll', onScroll);
  }, []);

  const go = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const slide = el.children[0] as HTMLElement | undefined;
    const step = (slide?.offsetWidth ?? el.clientWidth) + 16;
    el.scrollBy({ left: dir * step * (document.documentElement.dir === 'rtl' ? -1 : 1), behavior: 'smooth' });
  };

  return (
    <section aria-label={label ?? t('case.quickLook')} className="quick-look" data-testid="section-quick-look">
      <div className="container-wide">
        <div className="mb-5 flex items-end justify-between gap-4">
          <p className="kicker flex items-center gap-3">
            <span>{label ?? t('case.quickLook')}</span>
            <span className="tabular-nums text-[var(--muted-c)] normal-case tracking-normal" aria-live="polite" data-testid="text-quicklook-count">
              {current + 1} / {images.length}
            </span>
          </p>
          <div className="flex gap-2">
            <button type="button" className="circle-btn ql-btn" onClick={() => go(-1)} aria-label={t('lightbox.prev')} data-testid="button-quicklook-prev">
              <ChevronLeft size={20} className="arrow" aria-hidden />
            </button>
            <button type="button" className="circle-btn ql-btn" onClick={() => go(1)} aria-label={t('lightbox.next')} data-testid="button-quicklook-next">
              <ChevronRight size={20} className="arrow" aria-hidden />
            </button>
          </div>
        </div>
        <ul ref={track} className="ql-track" tabIndex={0} aria-label={label ?? t('case.quickLook')}>
          {images.map((im, i) => (
            <li key={i} className="ql-slide">
              <button type="button" className="ql-card" onClick={() => open(im)} aria-label={t('lightbox.open', { alt: im.alt })} data-testid={'button-quicklook-' + i}>
                <img src={im.src} alt={im.alt} loading={i === 0 ? 'eager' : 'lazy'} draggable={false} />
                <span className="figure-zoom" aria-hidden><Maximize2 size={16} /></span>
              </button>
              {im.caption && <p className="mt-3 text-sm text-[var(--muted-c)]"><AddText text={im.caption} /></p>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
