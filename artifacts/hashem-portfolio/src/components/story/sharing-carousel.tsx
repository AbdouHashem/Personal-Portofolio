import { useId, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { sharingUi, type SharingImage, type SharingPlace } from '@/data/sharing';

/** Manual photo carousel with native touch scrolling and compact counter controls. */
export function SharingCarousel<T extends Pick<SharingPlace, 'name' | 'chipLabel' | 'gallery' | 'coverId'>>({ place, onOpen, testIdPrefix = 'creativa' }: {
  place: T;
  onOpen: (place: T, index: number) => void;
  testIdPrefix?: string;
}) {
  const track = useRef<HTMLDivElement>(null);
  const trackId = useId();
  const [active, setActive] = useState(0);
  const photos = place.gallery.filter((image) => image.fit === 'cover');
  const cover = photos.find((image) => image.id === place.coverId);
  const slides: SharingImage[] = cover ? [cover, ...photos.filter((image) => image.id !== cover.id)] : photos;

  const go = (index: number) => {
    const el = track.current;
    if (!el) return;
    const next = (index + slides.length) % slides.length;
    const rtl = getComputedStyle(el).direction === 'rtl';
    el.scrollTo({
      left: next * el.clientWidth * (rtl ? -1 : 1),
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    });
  };

  return (
    <div className="sh-carousel" role="region" aria-roledescription="carousel" aria-label={sharingUi.viewCover(place.name)}>
      <div ref={track} id={trackId} className="sh-carousel-track"
        onScroll={() => {
          const el = track.current;
          if (el?.clientWidth) setActive(Math.min(slides.length - 1, Math.round(Math.abs(el.scrollLeft) / el.clientWidth)));
        }}
        onKeyDown={(event) => {
          if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
          event.preventDefault();
          const rtl = getComputedStyle(event.currentTarget).direction === 'rtl';
          go(active + ((event.key === 'ArrowRight') !== rtl ? 1 : -1));
        }}>
        {slides.map((image, index) => (
          <button key={image.id} type="button" className="sh-carousel-slide"
            aria-label={`${sharingUi.counter(index + 1, slides.length)}. ${sharingUi.openGallery(place.chipLabel)}`}
            onClick={() => onOpen(place, place.gallery.findIndex((item) => item.id === image.id))}
            data-testid={'button-slide-' + image.id}>
            <img src={image.src} alt={image.alt} width={image.width} height={image.height} loading="lazy" decoding="async" />
          </button>
        ))}
      </div>
      {slides.length > 1 && <div className="sh-carousel-controls" role="group" aria-label={sharingUi.photoNavigation}>
        <button type="button" className="sh-carousel-arrow" aria-label={sharingUi.prev} aria-controls={trackId}
          onClick={() => go(active - 1)} data-testid={'button-' + testIdPrefix + '-prev'}>
          <ChevronLeft size={15} strokeWidth={1.75} aria-hidden className="rtl:rotate-180" />
        </button>
        <span className="sh-carousel-count" aria-live="polite" aria-atomic="true">
          {sharingUi.counter(active + 1, slides.length)}
        </span>
        <button type="button" className="sh-carousel-arrow" aria-label={sharingUi.next} aria-controls={trackId}
          onClick={() => go(active + 1)} data-testid={'button-' + testIdPrefix + '-next'}>
          <ChevronRight size={15} strokeWidth={1.75} aria-hidden className="rtl:rotate-180" />
        </button>
      </div>}
    </div>
  );
}
