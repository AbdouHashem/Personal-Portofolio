import { useTranslation } from 'react-i18next';
import type { ReactNode } from 'react';
import { identity } from '@/data/identity';

export function About({ after }: { after?: ReactNode }) {
  const { t } = useTranslation();
  const { paragraphs, portrait } = identity.about;

  return (
    <section id="about" tabIndex={-1} aria-labelledby="about-title"
      className="border-t border-[var(--line)] bg-[var(--bg)] outline-none">
      <div className={'container-site pt-[clamp(5rem,10vw,8rem)] ' + (after ? 'pb-10 md:pb-12' : 'pb-[clamp(5rem,10vw,8rem)]')}>
        <h2 id="about-title" className="display text-center text-[clamp(1.5rem,3vw,2rem)]">{t('about.title')}</h2>
        <div className="mx-auto mt-12 grid max-w-[1040px] items-start gap-10 md:mt-20 md:grid-cols-2 lg:gap-20">
          <div className="mx-auto w-full max-w-[440px]">
            <img
              src={portrait.src}
              alt={portrait.alt}
              width={portrait.width}
              height={portrait.height}
              loading="lazy"
              decoding="async"
              className="aspect-square w-full object-contain"
            />
          </div>
          <div className="grid min-w-0 max-w-[52ch] gap-5 text-base leading-relaxed text-[var(--soft)]">
            {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        </div>
      </div>
      {after}
    </section>
  );
}
