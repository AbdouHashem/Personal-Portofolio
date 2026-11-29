import { useRef, useState } from 'react';
import { sharingUi, type SharingImage, type SharingPlace } from '@/data/sharing';

/** Manual photo carousel: native touch scrolling, keyboard navigation, and clickable dots. */
export function SharingCarousel({ place, onOpen }: {
  place: SharingPlace;
  onOpen: (place: SharingPlace, index: number) => void;
}) {
  const track = useRef<HTMLDivElement>(null);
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
      <div ref={track} className="sh-carousel-track"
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
      <div className="sh-carousel-dots" aria-label={sharingUi.photoNavigation}>
        {slides.map((image, index) => (
          <button key={image.id} type="button" className="sh-carousel-dot"
            aria-label={sharingUi.showPhoto(index + 1, slides.length)} aria-pressed={active === index}
            onClick={() => go(index)} data-testid={'button-dot-' + image.id}>
            <span aria-hidden />
          </button>
        ))}
      </div>
    </div>
  );
}
