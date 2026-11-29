import { useTranslation } from 'react-i18next';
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
  return (
    <section aria-labelledby="brands-title" className="border-t border-[var(--line)] py-[clamp(4.5rem,9vw,7rem)]">
      <div className="container-site mb-10 flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="kicker">{t('brands.kicker')}</p>
          <h2 id="brands-title" className="display mt-4 max-w-[18ch] text-[clamp(2rem,4.2vw,3rem)]">{t('brands.title')}</h2>
        </div>
        <p className="max-w-[34ch] text-[var(--muted-c)]">{t('brands.note')}</p>
      </div>
      <div tabIndex={0} role="group" aria-label={t('brands.region')} className="marquee-region" data-testid="region-brands">
        <Row items={brands} label={t('brands.row', { n: 1 })} />
      </div>
    </section>
  );
}
