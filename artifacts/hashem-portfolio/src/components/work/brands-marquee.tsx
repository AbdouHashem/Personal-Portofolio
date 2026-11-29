import { useTranslation } from 'react-i18next';
import { useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { brands, type Brand } from '@/data/brands';

function Tile({ brand }: { brand: Brand }) {
  return (
    <li className="brand-tile" data-testid={'brand-' + brand.id}>
      <img src={brand.logoLight} alt={brand.name} loading="lazy" decoding="async" className="brand-logo brand-logo-light" />
      <img src={brand.logo} alt={brand.name} loading="lazy" decoding="async" className="brand-logo brand-logo-dark" />
    </li>
  );
}

function Row({ items, reverse, label }: { items: Brand[]; reverse?: boolean; label: string }) {
  return (
    <div className="marquee">
      <div className="marquee-track" data-reverse={reverse ? 'true' : undefined}>
        <ul className="marquee-group" aria-label={label}>{items.map((b) => <Tile key={b.id} brand={b} />)}</ul>
        <ul className="marquee-group marquee-dupe" aria-hidden>{items.map((b) => <Tile key={b.id} brand={b} />)}</ul>
      </div>
    </div>
  );
}

export function BrandsMarquee() {
  const { t } = useTranslation();
  const [paused, setPaused] = useState(false);
  return (
    <section aria-labelledby="brands-title" data-marquee-paused={paused} className="border-t border-[var(--line)] py-[clamp(4.5rem,9vw,7rem)]">
      <div className="container-site mb-10 flex flex-wrap items-end justify-between gap-6">
        <div>
          <h2 id="brands-title" className="display mt-4 max-w-[18ch] text-balance text-[clamp(2rem,4.2vw,3rem)]">{t('brands.title')}</h2>
        </div>
        <div className="motion-reduce:hidden">
          <button type="button" className="lb-btn" onClick={() => setPaused(!paused)} aria-label={t(paused ? 'brands.resume' : 'brands.pause')} aria-pressed={paused}>
            {paused ? <Play size={18} aria-hidden /> : <Pause size={18} aria-hidden />}
          </button>
        </div>
      </div>
      <div tabIndex={0} role="group" aria-label={t('brands.region')} className="marquee-region" data-testid="region-brands">
        <Row items={brands} label={t('brands.row', { n: 1 })} />
      </div>
    </section>
  );
}
