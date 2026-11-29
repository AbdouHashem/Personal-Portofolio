import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { sharingUi, type SharingPlace } from '@/data/sharing';

interface Props {
  place: Pick<SharingPlace, 'name' | 'gallery'>;
  startIndex: number;
  onClose: () => void;
}

export function SharingLightbox({ place, startIndex, onClose }: Props) {
  const [index, setIndex] = useState(startIndex);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;
  const touchX = useRef<number | null>(null);
  const touchY = useRef<number | null>(null);
  const items = place.gallery;
  const many = items.length > 1;
  const item = items[index];

  const go = useCallback((d: number) => setIndex((i) => (i + d + items.length) % items.length), [items.length]);

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    const { overflow, paddingRight } = document.body.style;
    const gap = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = 'hidden';
    if (gap > 0) document.body.style.paddingRight = `${gap}px`;
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = overflow;
      document.body.style.paddingRight = paddingRight;
      opener?.focus?.({ preventScroll: true });
    };
  }, []);

  useEffect(() => {
    const rtl = document.documentElement.dir === 'rtl';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { e.preventDefault(); onCloseRef.current(); return; }
      if (e.key === 'ArrowRight' && many) { e.preventDefault(); go(rtl ? -1 : 1); return; }
      if (e.key === 'ArrowLeft' && many) { e.preventDefault(); go(rtl ? 1 : -1); return; }
      if (e.key === 'Tab' && dialogRef.current) {
        const f = Array.from(dialogRef.current.querySelectorAll<HTMLElement>('button:not([disabled]), [href]'))
          .filter((el) => el.getClientRects().length > 0);
        if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
        else if (!dialogRef.current.contains(document.activeElement)) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [go, many]);

  return createPortal(
    <div
      ref={dialogRef}
      className="sh-lb"
      role="dialog"
      aria-modal="true"
      aria-label={sharingUi.lightboxLabel(place.name)}
      data-testid="dialog-sharing-lightbox"
      onTouchStart={(e) => {
        touchX.current = e.touches[0].clientX;
        touchY.current = e.touches[0].clientY;
      }}
      onTouchCancel={() => { touchX.current = null; touchY.current = null; }}
      onTouchEnd={(e) => {
        if (touchX.current === null || !many) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        const dy = e.changedTouches[0].clientY - (touchY.current ?? e.changedTouches[0].clientY);
        touchX.current = null;
        touchY.current = null;
        const rtl = document.documentElement.dir === 'rtl';
        if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy)) go((dx < 0 ? 1 : -1) * (rtl ? -1 : 1));
      }}
    >
      <div className="container-wide flex items-center justify-between gap-4 py-5">
        <p className="min-w-0 truncate font-semibold">{place.name}</p>
        <div className="flex items-center gap-4">
          {many && <span className="text-sm tabular-nums text-[var(--muted-c)]" aria-live="polite">{sharingUi.counter(index + 1, items.length)}</span>}
          <button ref={closeRef} type="button" className="lb-btn" onClick={onClose} aria-label={sharingUi.close} data-testid="button-sharing-lightbox-close">
            <X size={20} aria-hidden />
          </button>
        </div>
      </div>
      <div className="sh-lb-stage" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
        <img
          key={item.id}
          className={'sh-lb-img' + (item.id.endsWith('logo') ? ' is-logo' : '')}
          src={item.src}
          alt={item.alt}
          width={item.width}
          height={item.height}
          data-testid={'img-sharing-lightbox-' + item.id}
        />
        {many && (
          <>
            <button type="button" className="lb-btn sh-lb-nav start-4" onClick={() => go(-1)} aria-label={sharingUi.prev} data-testid="button-sharing-lightbox-prev">
              <ChevronLeft size={20} aria-hidden className="rtl:-scale-x-100" />
            </button>
            <button type="button" className="lb-btn sh-lb-nav end-4" onClick={() => go(1)} aria-label={sharingUi.next} data-testid="button-sharing-lightbox-next">
              <ChevronRight size={20} aria-hidden className="rtl:-scale-x-100" />
            </button>
          </>
        )}
      </div>
      <p className="container-wide py-5 text-center text-sm text-[var(--muted-c)]">{item.caption}</p>
    </div>,
    document.body,
  );
}
