import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { ArrowLeft, ArrowRight } from 'lucide-react';

/** Scroll-snap rail with keyboard-friendly previous/next controls. */
export function SnapRail({ label, children, id }: { label: string; children: ReactNode; id: string }) {
  const { t } = useTranslation();
  const ref = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  const measure = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    const pos = Math.abs(el.scrollLeft);
    const max = el.scrollWidth - el.clientWidth;
    setEdges({ start: pos < 4, end: pos > max - 4 });
  }, []);

  useEffect(() => {
    measure();
    const el = ref.current;
    if (!el) return;
    el.addEventListener('scroll', measure, { passive: true });
    window.addEventListener('resize', measure);
    return () => { el.removeEventListener('scroll', measure); window.removeEventListener('resize', measure); };
  }, [measure]);

  const go = (dir: 1 | -1) => {
    const el = ref.current;
    if (!el) return;
    const rtl = getComputedStyle(el).direction === 'rtl';
    const card = el.querySelector<HTMLElement>('[data-rail-item]');
    const step = card ? card.offsetWidth + 20 : el.clientWidth * 0.8;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollBy({ left: step * dir * (rtl ? -1 : 1), behavior: reduce ? 'auto' : 'smooth' });
  };

  return (
    <div>
      <div className="flex justify-end gap-2">
        <button type="button" className="lb-btn disabled:opacity-35" onClick={() => go(-1)} disabled={edges.start} aria-controls={id} aria-label={t('story.prev')} data-testid={'button-prev-' + id}>
          <ArrowLeft size={18} aria-hidden className="arrow" />
        </button>
        <button type="button" className="lb-btn disabled:opacity-35" onClick={() => go(1)} disabled={edges.end} aria-controls={id} aria-label={t('story.next')} data-testid={'button-next-' + id}>
          <ArrowRight size={18} aria-hidden className="arrow" />
        </button>
      </div>
      <div ref={ref} id={id} role="region" aria-roledescription="carousel" aria-label={label} tabIndex={0} className="snap-rail mt-6">
        {children}
      </div>
    </div>
  );
}
