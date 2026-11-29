import { useTranslation } from 'react-i18next';
import { identity } from '@/data/identity';

export function About() {
  const { t } = useTranslation();
  const { paragraphs, portrait } = identity.about;

  return (
    <section id="about" tabIndex={-1} aria-labelledby="about-title"
      className="border-t border-[var(--line)] bg-[var(--bg)] outline-none">
      <div className="container-site grid gap-10 py-[clamp(5rem,10vw,8rem)] md:grid-cols-12">
        <div className="md:col-span-4">
          <h2 id="about-title" className="display text-[clamp(2.5rem,5vw,3.5rem)]">{t('about.title')}</h2>
          <div className="pixel-divider mt-6" aria-hidden><span /><span /><span /></div>
        </div>
        <div className="min-w-0 md:col-span-8">
          <div className="grid max-w-[58ch] gap-5 text-lg leading-relaxed text-[var(--soft)]">
            {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
          <img
            src={portrait.src}
            alt={portrait.alt}
            width={portrait.width}
            height={portrait.height}
            loading="lazy"
            decoding="async"
            className="mt-10 aspect-square w-full max-w-[30rem] rounded-[24px] border border-[var(--line)] object-cover"
          />
        </div>
      </div>
    </section>
  );
}
