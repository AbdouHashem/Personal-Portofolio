import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { useTranslation } from 'react-i18next';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { ProjectImage } from '@/data/project-types';
import { AddText } from '@/lib/add-text';

interface Props {
  images: ProjectImage[];
  index: number | null;
  onChange: (i: number) => void;
  onClose: () => void;
}

/** Modal image viewer: arrows/Esc, focus trap, scroll lock, focus restored by the opener. */
export function Lightbox({ images, index, onChange, onClose }: Props) {
  const { t } = useTranslation();
  const ref = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const open = index !== null;
  const cb = useRef({ onChange, onClose, index, n: images.length });
  cb.current = { onChange, onClose, index, n: images.length };

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    const prevFocus = document.activeElement as HTMLElement | null;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const rtl = document.documentElement.dir === 'rtl';
    const onKey = (e: KeyboardEvent) => {
      const { index: i, n, onChange: go, onClose: close } = cb.current;
      if (i === null) return;
      if (e.key === 'Escape') { e.preventDefault(); close(); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); go((i + (rtl ? -1 : 1) + n) % n); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); go((i + (rtl ? 1 : -1) + n) % n); }
      else if (e.key === 'Tab' && ref.current) {
        const f = ref.current.querySelectorAll<HTMLElement>('button');
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
      prevFocus?.focus({ preventScroll: true });
    };
  }, [open]);

  if (index === null) return null;
  const img = images[index];
  const n = images.length;

  return createPortal(
    <div ref={ref} role="dialog" aria-modal="true" aria-label={t('lightbox.label')} className="lightbox" data-testid="dialog-lightbox"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="flex items-center justify-between gap-4 px-[clamp(1rem,3vw,2rem)] pt-4">
        <p className="text-sm tabular-nums text-[var(--muted-c)]" aria-live="polite" data-testid="text-lightbox-count">
          {t('lightbox.count', { current: index + 1, total: n })}
        </p>
        <button ref={closeRef} type="button" className="lb-btn" onClick={onClose} aria-label={t('lightbox.close')} data-testid="button-lightbox-close"><X size={20} aria-hidden /></button>
      </div>
      <figure className="flex min-h-0 flex-1 flex-col items-center justify-center gap-4 px-[clamp(1rem,8vw,7rem)] py-4" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
        <img key={img.src + index} src={img.src} alt={img.alt} className="lb-img" data-testid="img-lightbox" />
        {img.caption && <figcaption className="text-center text-sm text-[var(--muted-c)]"><AddText text={img.caption} /></figcaption>}
      </figure>
      {n > 1 && (
        <>
          <button type="button" className="lb-btn lb-nav start-[clamp(.5rem,2vw,1.5rem)]" onClick={() => onChange((index - 1 + n) % n)} aria-label={t('lightbox.prev')} data-testid="button-lightbox-prev">
            <ChevronLeft size={22} className="arrow" aria-hidden />
          </button>
          <button type="button" className="lb-btn lb-nav end-[clamp(.5rem,2vw,1.5rem)]" onClick={() => onChange((index + 1) % n)} aria-label={t('lightbox.next')} data-testid="button-lightbox-next">
            <ChevronRight size={22} className="arrow" aria-hidden />
          </button>
        </>
      )}
    </div>,
    document.body,
  );
}
