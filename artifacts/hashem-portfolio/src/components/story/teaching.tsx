import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { sharingHeader, sharingPlaces, sharingUi, sharingVoices, sharingWall, type PlaceId, type SharingPlace } from '@/data/sharing';
import { studentTestimonials, type Testimonial } from '@/data/testimonials';
import { SharingLightbox } from './sharing-lightbox';
import { SnapRail } from './snap-rail';
import './sharing.css';

// Preserve the memory wall for a future revisit without crowding the section now.
const SHOW_SHARING_WALL = false;

const placeById = (id: PlaceId) => sharingPlaces.find((p) => p.id === id)!;
const isPending = (v: string) => v.includes('[ADD');
const initials = (name: string) => name.split(/\s+/).map((p) => p[0]).slice(0, 2).join('').toUpperCase();

function PlaceCard({ place, onOpen }: { place: SharingPlace; onOpen: (p: SharingPlace, i: number) => void }) {
  const coverIndex = Math.max(0, place.gallery.findIndex((g) => g.id === place.coverId));
  const cover = place.gallery[coverIndex];
  const live = /^https?:\/\//.test(place.link.href);
  return (
    <article data-reveal className="sh-card" data-testid={'card-place-' + place.id}>
      <button type="button" className="sh-cover" onClick={() => onOpen(place, coverIndex)} aria-label={sharingUi.viewCover(place.name)} data-testid={'button-cover-' + place.id}>
        <img src={cover.src} alt={cover.alt} width={cover.width} height={cover.height} loading="lazy" decoding="async"
          className={cover.fit === 'contain' ? 'object-contain' : 'object-cover'} />
      </button>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-[family-name:var(--font-display)] text-xl font-extrabold leading-tight tracking-[-.01em]">{place.name}</h3>
        <ul className="mt-4 flex flex-wrap gap-2">
          {place.chips.map((c) => <li key={c} className="chip chip-quiet min-h-8 px-3 text-[.8125rem]">{c}</li>)}
        </ul>
        <details className="sh-desc mt-4 flex-1">
          <summary className="rounded-sm text-[var(--soft)]">
            <span className="sh-clamp leading-relaxed">{place.text}</span>
            <span className="sh-more" aria-hidden>{sharingUi.readMore}</span>
          </summary>
        </details>
        <div className="mt-6 flex items-center justify-between gap-4 border-t border-[var(--line)] pt-5">
          {live ? (
            <a href={place.link.href} target="_blank" rel="noopener noreferrer" className="flex w-full items-center justify-between gap-4 rounded-full font-semibold" data-testid={'link-place-' + place.id}>
              <span>{place.link.label}<span className="sr-only"> {sharingUi.opensNewTab}</span></span>
              <span className="circle-btn h-11 w-11"><ArrowUpRight size={18} aria-hidden className="rtl:-scale-x-100" /></span>
            </a>
          ) : (
            <span className="flex w-full items-center justify-between gap-4" aria-label={sharingUi.linkPendingLabel(place.link.label)} data-testid={'text-link-pending-' + place.id}>
              <span className="font-semibold text-[var(--muted-c)]">{place.link.label} <span className="todo">{sharingUi.linkPending}</span></span>
              <span className="circle-btn h-11 w-11 opacity-40" aria-hidden><ArrowUpRight size={18} /></span>
            </span>
          )}
        </div>
      </div>
    </article>
  );
}

function Voice({ item }: { item: Testimonial }) {
  const anon = !item.name.trim() || isPending(item.name) || item.name === sharingVoices.anonymousName;
  const name = anon ? sharingVoices.anonymousName
    : item.nameConfirmed === false ? initials(item.name).split('').join('. ') + '.' : item.name;
  const meta = item.role && !isPending(item.role) ? item.role : '';
  return (
    <figure className="sh-voice" data-testid={'card-voice-' + item.id}>
      <div className="flex items-start justify-between gap-4">
        <span className="sh-marks" aria-hidden>&ldquo;</span>
      </div>
      <blockquote className="mt-4 flex-1">
        {item.quote ? (
          <p className="text-lg leading-relaxed">{item.quote}</p>
        ) : (
          <p className="leading-relaxed text-[var(--muted-c)]">
            <span className="todo">{sharingVoices.quoteMissing}</span> {sharingVoices.quoteMissingBody}
          </p>
        )}
      </blockquote>
      <figcaption className="mt-6 flex items-center gap-4 border-t border-[var(--line)] pt-5">
        <span className="sh-avatar" aria-hidden>{anon ? sharingVoices.anonymousInitials : initials(item.name)}</span>
        <span className="min-w-0">
          <span className="block font-semibold">{name}</span>
          {meta && <span className="block text-sm text-[var(--muted-c)]">{meta}</span>}
        </span>
      </figcaption>
    </figure>
  );
}

export function Teaching() {
  const [open, setOpen] = useState<{ place: SharingPlace; index: number } | null>(null);
  const openGallery = (place: SharingPlace, index: number) => setOpen({ place, index });

  return (
    <section id="teaching" aria-labelledby="teaching-title" className="border-t border-[var(--line)] bg-[var(--bg)]">
      <div className="container-site py-[clamp(5rem,10vw,8rem)]">
        <header data-reveal>
          <div>
            <p className="kicker">{sharingHeader.kicker}</p>
            <h2 id="teaching-title" className="display mt-5 max-w-[11ch] text-[clamp(2.75rem,7vw,5.5rem)]">{sharingHeader.headline}</h2>
          </div>
          <p className="mt-8 max-w-[80ch] text-lg leading-relaxed text-[var(--soft)]">{sharingHeader.paragraph}</p>
        </header>

        {SHOW_SHARING_WALL && <ul data-reveal className="sh-wall mt-14" aria-label={sharingUi.wallLabel}>
          {sharingWall.map((tile) => {
            const place = placeById(tile.place);
            const idx = place.gallery.findIndex((g) => g.id === tile.imageId);
            const img = place.gallery[idx];
            const cls = tile.layout === 'logo' ? ' is-logo' : img.fit === 'contain' ? ' is-contain' : '';
            return (
              <li key={tile.imageId} className={'sh-' + tile.layout}>
                <button type="button" className={'sh-tile' + cls} onClick={() => openGallery(place, idx)}
                  aria-label={`${img.alt}. ${sharingUi.openGallery(place.chipLabel)}`} data-testid={'button-wall-' + tile.imageId}>
                  <img src={img.src} alt={img.alt} width={img.width} height={img.height} loading="lazy" decoding="async"
                    className={img.fit === 'contain' ? 'object-contain' : 'object-cover'} />
                  <span className="sh-chip" aria-hidden>{place.chipLabel}</span>
                </button>
              </li>
            );
          })}
        </ul>}

        <div id="sharing-places" className="mt-16 grid gap-6 md:grid-cols-3">
          {sharingPlaces.map((p) => <PlaceCard key={p.id} place={p} onOpen={openGallery} />)}
        </div>

        <div id="sharing-voices" data-reveal className="mt-20">
          <h3 className="font-[family-name:var(--font-display)] text-2xl font-extrabold tracking-[-.01em]">{sharingVoices.title}</h3>
          <div className="mt-6">
            <SnapRail label={sharingVoices.railLabel} id="rail-students">
              {studentTestimonials.filter((item) => !item.hidden && item.name.trim() && !isPending(item.name) && item.name !== sharingVoices.anonymousName).map((item) => (
                <div key={item.id} data-rail-item className="snap-item"><Voice item={item} /></div>
              ))}
            </SnapRail>
          </div>
        </div>
      </div>
      {open && <SharingLightbox place={open.place} startIndex={open.index} onClose={() => setOpen(null)} />}
    </section>
  );
}
