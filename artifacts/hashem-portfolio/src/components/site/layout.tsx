import { useEffect, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Navbar } from './navbar';
import { Footer } from './footer';
import { scrollToId } from '@/lib/use-section-nav';

export function Layout({ children }: { children: ReactNode }) {
  const { t } = useTranslation();
  const { pathname, hash } = useLocation();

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
      <a href="#main" className="fixed start-4 top-4 z-[70] -translate-y-24 rounded-full bg-[var(--accent-c)] px-4 py-2 font-semibold text-[#101010] focus:translate-y-0">{t('skip')}</a>
      <Navbar />
      <main id="main" tabIndex={-1} className="outline-none">{children}</main>
      <Footer />
    </>
  );
}
