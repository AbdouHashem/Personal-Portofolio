import { useTranslation } from 'react-i18next';
import { ArrowUp } from 'lucide-react';
import { Logo } from './logo';
import { SocialIcons } from './social-icons';
import { ContactActions } from './contact-actions';

export function Footer() {
  const { t } = useTranslation();
  const toTop = () => window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  return (
    <footer id="contact" tabIndex={-1} aria-labelledby="contact-title" className="relative overflow-hidden border-t border-[var(--line)] bg-[var(--surface)] outline-none">
      <div aria-hidden className="kufic-grid pointer-events-none absolute inset-0" />
      <div aria-hidden className="pointer-events-none absolute inset-y-8 start-5 w-[min(70vw,560px)] md:start-8">
        <Logo className="h-full w-full text-[var(--text)] opacity-[0.06]" />
      </div>
      <div className="container-site relative pb-10 pt-[clamp(5rem,12vw,9rem)]">
        <p className="kicker section-eyebrow">{t('footer.kicker')}</p>
        <h2 id="contact-title" className="display mt-5 max-w-[14ch] text-[clamp(2.5rem,6.5vw,5.5rem)]">{t('footer.title')}</h2>

        <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-[var(--soft)]">{t('contact.lead')}</p>
        <div className="mt-10"><ContactActions /></div>

        <div className="mt-16 flex flex-wrap items-center gap-x-8 gap-y-6">
          <Logo className="h-7 w-auto text-[var(--text)]" />
          <p className="text-sm text-[var(--muted-c)]">{t('footer.rights', { year: new Date().getFullYear() })}</p>
          <div className="ms-auto flex items-center gap-4">
            <SocialIcons />
            <button type="button" onClick={toTop} className="chip" data-testid="button-back-to-top">
              <ArrowUp size={16} aria-hidden /> {t('footer.top')}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
