import { useEffect, useLayoutEffect, useState, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Navbar } from './navbar';
import { Footer } from './footer';
import { FaWhatsapp } from 'react-icons/fa';
import { contact } from '@/data/contact';
import { scrollToId } from '@/lib/use-section-nav';

export function Layout({ children }: { children: ReactNode }) {
  const { t } = useTranslation();
  const { pathname, hash } = useLocation();
  const [footerInView, setFooterInView] = useState(false);

  useLayoutEffect(() => {
    const update = () => document.documentElement.style.setProperty('--viewport-inline-size', `${document.documentElement.clientWidth}px`);
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  useEffect(() => {
    const footer = document.getElementById('contact');
    if (!footer || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(([entry]) => setFooterInView(entry.isIntersecting), { threshold: .1 });
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (hash) {
      const id = decodeURIComponent(hash.slice(1));
      const raf = requestAnimationFrame(() => scrollToId(id));
      return () => cancelAnimationFrame(raf);
    }
    window.scrollTo(0, 0);
    return undefined;
  }, [pathname, hash]);

  return (
    <>
      <a href="#main" aria-label={t('skip')} aria-controls="main" onClick={() => document.getElementById('main')?.focus({ preventScroll: true })}
        className="skip-link fixed start-4 top-4 z-[70] -translate-y-24 rounded-full px-4 py-2 font-semibold focus:translate-y-0">{t('skip')}</a>
      <Navbar />
      <main id="main" tabIndex={-1} className="outline-none">{children}</main>
      <Footer />
      <a
        href={contact.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t('footer.whatsapp')}
        title={t('footer.whatsapp')}
        aria-hidden={footerInView || undefined}
        tabIndex={footerInView ? -1 : undefined}
        style={footerInView ? { visibility: 'hidden' } : undefined}
        className={'wa-float ' + (pathname !== '/' ? 'is-case ' : '') + 'fixed end-5 bottom-[max(1.25rem,env(safe-area-inset-bottom))] z-50 flex size-14 items-center justify-center rounded-full border border-[var(--accent-c)] bg-[var(--accent-surface)] text-[var(--on-accent-surface)] shadow-lg transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-c)] motion-reduce:transition-none'}
      >
        <FaWhatsapp size={30} aria-hidden />
      </a>
    </>
  );
}
