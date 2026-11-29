import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { header, items, recognitionPhotos, recognitionText, type RecognitionItem } from '@/data/recognition';
import placeholderCover from '@/assets/covers/placeholder.svg';
import { SectionHead } from './section-head';
import { SharingCarousel } from './sharing-carousel';
import { SharingLightbox } from './sharing-lightbox';
import './sharing.css';
import './recognition.css';

const cards = items.map((item) => ({ ...item, gallery: recognitionPhotos(item) }));
type RecognitionCard = typeof cards[number];

function visibleLinks(item: RecognitionItem) {
  return item.links.filter((link) =>
    link.href?.trim() && !link.href.includes('[ADD') && /^https?:\/\//.test(link.href),
  );
}

export function Recognition() {
  const [lightbox, setLightbox] = useState<{ card: RecognitionCard; index: number } | null>(null);

  return (
    <section id="recognition" aria-labelledby="recognition-title"
      className="relative overflow-hidden border-t border-[var(--line)] bg-[var(--surface)]">
      <div aria-hidden className="kufic-grid pointer-events-none absolute inset-0" />
      <div className="container-site relative py-[clamp(5rem,10vw,8rem)]">
        <SectionHead kicker="Recognition" title={header.headline} id="recognition-title" />
        <p className="mt-8 max-w-[58ch] text-lg leading-relaxed text-[var(--soft)]">{header.paragraph}</p>
        <ul className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {cards.map((card) => (
            <li key={card.id} className="flex">
              <article data-reveal className="recognition-card flex w-full flex-col overflow-hidden rounded-[20px] border border-[var(--line)] bg-[var(--card-c)]"
                data-testid={'card-recognition-' + card.id}>
                <div className="relative">
                  {card.gallery.length ? (
                    <SharingCarousel
                      place={{ name: card.title, chipLabel: card.title, gallery: card.gallery, coverId: card.gallery[0].id }}
                      testIdPrefix={card.id}
                      onOpen={(_, index) => setLightbox({ card, index })}
                    />
                  ) : (
                    <div className="aspect-[2/1] overflow-hidden bg-[var(--bg)]" role="img"
                      aria-label={`Photos for ${card.title} have not been added yet`}>
                      <img src={placeholderCover} alt="" width={1200} height={600} loading="lazy"
                        className="h-full w-full object-cover" />
                    </div>
                  )}
                  {card.logo && <div className="absolute start-4 top-4 z-10 grid h-12 w-12 place-items-center overflow-hidden rounded-xl border border-black/10 bg-white p-1.5">
                    <img src={card.logo} alt={`${card.title} logo`} loading="lazy" className="h-full w-full object-contain" />
                  </div>}
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-[family-name:var(--font-display)] text-xl font-extrabold leading-tight tracking-[-.01em]">
                    {card.title}
                  </h3>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    <li className="recognition-result">{card.result}</li>
                    {card.chips.filter((chip) => chip.trim() && !chip.includes('[ADD')).map((chip) => (
                      <li key={chip} className="chip chip-quiet min-h-8 px-3 text-[.8125rem]">{chip}</li>
                    ))}
                  </ul>
                  {recognitionText(card.text) && <p className="mt-4 leading-relaxed text-[var(--soft)]">{recognitionText(card.text)}</p>}
                  <div className="mt-auto flex flex-wrap gap-2 pt-6">
                    {visibleLinks(card).map((link) => (
                      <a key={link.label} href={link.href!} target="_blank" rel="noopener noreferrer"
                        className="chip px-3 text-sm">
                        {link.label}<ArrowUpRight size={16} aria-hidden />
                      </a>
                    ))}
                    {card.links.some((link) => link.label === 'Details' && !link.href?.trim()) && (
                      <span role="link" aria-disabled="true" title="Project link not added yet"
                        aria-label={`Details for ${card.title}, link not added yet`}
                        className="chip cursor-not-allowed px-3 text-sm opacity-50">
                        Details <ArrowUpRight size={16} aria-hidden />
                      </span>
                    )}
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
      {lightbox && <SharingLightbox
        place={{ name: lightbox.card.title, gallery: lightbox.card.gallery }}
        startIndex={lightbox.index}
        onClose={() => setLightbox(null)}
      />}
    </section>
  );
}
