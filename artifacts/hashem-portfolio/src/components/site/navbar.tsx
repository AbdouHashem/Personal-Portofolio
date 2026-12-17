import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { Logo } from './logo';
import { ThemeToggle } from './theme-toggle';
import { SocialIcons } from './social-icons';
import { navItems, resumeUrl } from '@/data/navigation';
import { useSectionNav } from '@/lib/use-section-nav';
import { activeNavSection } from './navbar-active-section';

export function Navbar() {
  const { t } = useTranslation();
  const go = useSectionNav();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const menuBtn = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const nav = useRef<HTMLElement>(null);
  const [active, setActive] = useState<ReturnType<typeof activeNavSection>>(null);
  const [hidden, setHidden] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => setOpen(false), [pathname]);

  // Hide on scroll down to give the content the space, show again on scroll up (or on focus / near the top).
  useEffect(() => {
    let last = window.scrollY;
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = Math.max(0, window.scrollY);
      const delta = y - last;
      if (y < 80) setHidden(false);
      else if (delta > 8) setHidden(true);
      else if (delta < -8) setHidden(false);
      if (Math.abs(delta) > 8 || y < 80) last = y;
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { cancelAnimationFrame(frame); window.removeEventListener('scroll', onScroll); };
  }, []);
  useEffect(() => { setHidden(false); }, [pathname]);
  useEffect(() => { if (open) setHidden(false); }, [open]);

  useEffect(() => {
    let frame = 0;
    let disposed = false;
    const update = () => {
      frame = 0;
      const sections = navItems.flatMap(({ target }) => {
        const element = document.getElementById(target);
        if (!element) return [];
        const { top, bottom } = element.getBoundingClientRect();
        return [{ target, top, bottom }];
      });
      setActive(activeNavSection(pathname, sections, window.innerHeight, (nav.current ? nav.current.offsetHeight + 16 : 68) + 8));
    };
    const schedule = () => {
      if (!disposed && !frame) frame = requestAnimationFrame(update);
    };
    update();
    if (pathname !== '/') return;

    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(schedule);
    observer?.observe(document.body);
    navItems.forEach(({ target }) => {
      const element = document.getElementById(target);
      if (element) observer?.observe(element);
    });
    void document.fonts?.ready.then(schedule);
    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      observer?.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const focusables = () => Array.from(panel.current?.querySelectorAll<HTMLElement>('a[href],button:not([disabled])') ?? []);
    requestAnimationFrame(() => focusables()[0]?.focus());
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setOpen(false); return; }
      if (e.key !== 'Tab') return;
      const f = focusables(); if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = prev; document.removeEventListener('keydown', onKey); menuBtn.current?.focus(); };
  }, [open]);

  const select = (id: string) => { setOpen(false); requestAnimationFrame(() => go(id)); };

  return (
    <>
      <header className="site-header fixed inset-x-0 top-4 z-50 flex justify-center px-4" data-hidden={hidden && !open} onFocus={() => setHidden(false)}>
        <nav ref={nav} aria-label={t('nav.primary')}
          className="flex w-full max-w-[47.5rem] items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--nav-bg)] py-2 ps-5 pe-2 backdrop-blur-xl">
          <Link to="/" aria-label={t('nav.home')} className="flex items-center gap-3 rounded-full py-1 text-[var(--text)]" data-testid="link-home">
            <Logo className="logo-intro h-[1.125rem] w-auto" />
          </Link>
          <ul className="mx-auto hidden items-center gap-1 md:flex">
            {navItems.map((n) => (
              <li key={n.target}>
                <a href={'/#' + n.target} onClick={(e) => { e.preventDefault(); go(n.target); }}
                  aria-label={t('nav.sectionLabel', { name: t(n.key) })}
                  aria-current={active === n.target ? (pathname === '/' ? 'location' : 'page') : undefined}
                  className="rounded-full px-3.5 py-2 text-base font-medium text-[var(--muted-c)] transition-colors hover:text-[var(--text)]"
                  data-testid={'link-nav-' + n.target}>{t(n.key)}</a>
              </li>
            ))}
          </ul>
          <div className="ms-auto flex items-center gap-1 md:ms-0">
            <ThemeToggle />
            <a href={resumeUrl} target="_blank" rel="noopener noreferrer" className="btn-primary sm nav-contact" data-testid="button-nav-resume">
              {t('nav.resumeCta')}
            </a>
            <button ref={menuBtn} type="button" onClick={() => setOpen(true)} aria-expanded={open} aria-controls="mobile-menu"
              aria-label={t('nav.openMenu')} className="grid size-10 place-items-center rounded-full bg-[var(--text)] text-[var(--bg)] md:hidden" data-testid="button-menu-open">
              <Menu size={18} aria-hidden />
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div id="mobile-menu" ref={panel} role="dialog" aria-modal="true" aria-label={t('nav.menu')}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduce ? 0 : 0.3 }}
            className="fixed inset-0 z-[60] flex flex-col overflow-y-auto overscroll-contain bg-[var(--bg)] md:hidden">
            <div aria-hidden className="kufic-grid pointer-events-none absolute inset-0" />
            <div className="relative flex shrink-0 items-center justify-between px-8 pt-8">
              <Logo className="h-[1.375rem] w-auto text-[var(--text)]" />
              <div className="flex items-center gap-2">
                <ThemeToggle />
                <button type="button" onClick={() => setOpen(false)} aria-label={t('nav.closeMenu')}
                  className="grid size-10 place-items-center rounded-full bg-[var(--text)] text-[var(--bg)]" data-testid="button-menu-close">
                  <X size={18} aria-hidden />
                </button>
              </div>
            </div>
            <ol className="relative mt-8 shrink-0 px-8">
              {navItems.map((n, i) => (
                <motion.li key={n.target} initial={{ opacity: 0, y: reduce ? 0 : 24 }} animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: reduce ? 0 : 0.06 * i + 0.08, duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}
                  className="border-b border-[var(--line)]">
                  <a href={'/#' + n.target} onClick={(e) => { e.preventDefault(); select(n.target); }}
                    aria-label={t('nav.sectionLabel', { name: t(n.key) })}
                    aria-current={active === n.target ? (pathname === '/' ? 'location' : 'page') : undefined}
                    className="group flex items-baseline gap-4 py-5" data-testid={'link-mobile-' + n.target}>
                    <span className="kicker tabular-nums">0{i + 1}</span>
                    <span className="display text-[clamp(2.25rem,10vw,3.5rem)] text-[var(--text)]">{t(n.key)}</span>
                    <ArrowUpRight className="ms-auto self-center text-[var(--accent-c)]" aria-hidden />
                  </a>
                </motion.li>
              ))}
            </ol>
            <div className="relative flex shrink-0 flex-wrap items-center justify-between gap-4 px-8 pb-10 pt-8">
              <SocialIcons />
              <a href={resumeUrl} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}
                className="btn-primary sm" data-testid="button-mobile-resume">{t('nav.resumeCta')}</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
