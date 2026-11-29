import { useTranslation } from 'react-i18next';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, ArrowRight, Mail, Phone } from 'lucide-react';
import { Logo } from './logo';
import { SocialIcons } from './social-icons';
import { identity } from '@/data/identity';
import { contact } from '@/data/contact';
import { useSectionNav } from '@/lib/use-section-nav';

const ease = [0.2, 0.8, 0.2, 1] as const;

function Intro({ text }: { text: string }) {
  if (!text.startsWith('[ADD]')) return <>{text}</>;
  return <><span className="todo">[ADD]</span>{text.slice(5)}</>;
}

export function Hero() {
  const { t } = useTranslation();
  const go = useSectionNav();
  const reduce = useReducedMotion();
  const up = (d: number) => ({
    initial: { opacity: 0, y: reduce ? 0 : 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: reduce ? 0 : 0.5, delay: reduce ? 0 : d, ease },
  });
  const [first, ...rest] = identity.heroName.split(' ');

  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      <div aria-hidden className="kufic-grid pointer-events-none absolute inset-0" />
      <motion.div aria-hidden initial={{ opacity: 0 }} animate={{ opacity: 0.07 }} transition={{ duration: reduce ? 0 : 1.2, delay: reduce ? 0 : 0.2 }}
        className="pointer-events-none absolute end-[-8vw] top-[14vh] w-[min(78vw,980px)] text-[var(--text)] opacity-[0.07] md:top-[10vh]">
        <Logo className="h-auto w-full" />
      </motion.div>

      <div className="container-wide relative flex min-h-[100dvh] flex-col pb-10 pt-28 md:pt-32">
        <motion.div {...up(0)} className="flex items-center justify-between">
          <span className="chip" data-testid="text-hero-kicker">{t('hero.kicker')}</span>
          <span className="chip tabular-nums" data-testid="text-hero-year">{identity.year}</span>
        </motion.div>

        <div className="my-auto py-14">
          <h1 id="hero-title" className="display text-[clamp(3rem,9.4vw,8.5rem)] leading-[0.98] text-[var(--text)]" data-testid="text-hero-name">
            <motion.span {...up(0.08)} className="block">{first}</motion.span>
            <motion.span {...up(0.16)} className="flex flex-wrap items-center gap-x-[0.25em]">
              <span>{rest.join(' ')}</span>
              <button type="button" onClick={() => go('work')} aria-label={t('hero.toWork')} data-testid="button-hero-arrow"
                className="circle-btn size-[clamp(3rem,6vw,4.5rem)] translate-y-[0.04em]">
                <ArrowDownRight className="size-[45%]" strokeWidth={2.25} aria-hidden />
              </button>
            </motion.span>
          </h1>

          <motion.div {...up(0.26)} className="mt-8 grid gap-8 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <p className="font-[family-name:var(--font-display)] text-[clamp(1.5rem,3vw,2.375rem)] font-light tracking-[-0.01em] text-[var(--soft)]" data-testid="text-hero-role">
                {identity.role}
              </p>
              <p className="mt-5 max-w-[46ch] text-[1.0625rem] text-[var(--muted-c)] md:text-lg" data-testid="text-hero-intro">
                <Intro text={identity.intro} />
              </p>
            </div>
            <div className="flex flex-col items-start gap-5 md:col-span-5 md:items-end">
              {identity.available && (
                <span className="chip chip-quiet" data-testid="status-availability">
                  <span className="status-dot" aria-hidden /> <span className="text-[var(--text)]">{t('hero.available')}</span>
                </span>
              )}
              <div className="flex flex-wrap gap-3">
                <button type="button" onClick={() => go('work')} className="btn-primary" data-testid="button-view-work">
                  {t('hero.viewWork')} <ArrowRight size={18} className="arrow" aria-hidden />
                </button>
                <button type="button" onClick={() => go('contact')} className="chip min-h-[3.25rem] px-6" data-testid="button-say-hello">
                  {t('hero.sayHello')}
                </button>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div {...up(0.36)} className="flex flex-wrap items-center gap-3 border-t border-[var(--line)] pt-6">
          <a href={'mailto:' + contact.email} className="chip" aria-label={t('hero.emailLabel', { email: contact.email })} data-testid="link-hero-email">
            <Mail size={16} aria-hidden /> {contact.email}
          </a>
          <a href={contact.phoneHref} className="chip" aria-label={t('hero.phoneLabel', { phone: contact.phoneDisplay })} data-testid="link-hero-phone">
            <Phone size={16} aria-hidden /> <span dir="ltr">{contact.phoneDisplay}</span>
          </a>
          <SocialIcons className="sm:ms-auto" />
        </motion.div>
      </div>
    </section>
  );
}
