import { useTranslation } from 'react-i18next';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { Logo } from './logo';
import { SocialIcons } from './social-icons';
import { contact } from '@/data/contact';
import { EmailActions } from './copy-email';

export function Footer() {
  const { t } = useTranslation();
  const toTop = () => window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  const rows = [
    { label: t('footer.whatsapp'), value: t('contact.whatsappValue'), href: contact.whatsapp, id: 'whatsapp', ext: true },
  ];
  return (
    <footer id="contact" tabIndex={-1} aria-labelledby="contact-title" className="relative overflow-hidden border-t border-[var(--line)] bg-[var(--surface)] outline-none">
      <div aria-hidden className="kufic-grid pointer-events-none absolute inset-0" />
      <Logo className="pointer-events-none absolute -bottom-[6%] -end-[4%] w-[min(70vw,720px)] text-[var(--text)] opacity-[0.06]" />
      <div className="container-site relative pb-10 pt-[clamp(5rem,12vw,9rem)]">
        <p className="kicker">{t('footer.kicker')}</p>
        <h2 id="contact-title" className="display mt-5 max-w-[14ch] text-[clamp(2.5rem,6.5vw,5.5rem)]">{t('footer.title')}</h2>

        <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-[var(--soft)]">{t('contact.lead')}</p>
        <div className="mt-10"><EmailActions /></div>

        <ul className="mt-14 grid gap-px overflow-hidden rounded-[20px] border border-[var(--line)] bg-[var(--line)]">
          {rows.map((r) => (
            <li key={r.id} className="bg-[var(--surface)]">
              <a href={r.href} target={r.ext ? '_blank' : undefined} rel={r.ext ? 'noreferrer' : undefined}
                className="group flex h-full flex-col gap-6 p-6 transition-colors hover:bg-[var(--bg)]" data-testid={'link-footer-' + r.id}>
                <span className="flex items-center justify-between text-sm text-[var(--muted-c)]">{r.label}
                  <ArrowUpRight size={18} aria-hidden className="text-[var(--accent-c)] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
                <span className="break-all text-lg font-medium text-[var(--text)]">{r.value}</span>
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-16 flex flex-wrap items-center gap-x-8 gap-y-6">
          <Logo className="h-7 w-auto text-[var(--text)]" />
          <div className="pixel-divider" aria-hidden><span /><span /><span /></div>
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
