import { useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'start' });
  el.focus({ preventScroll: true });
}

/** Scrolls to a home section, navigating home first when on another route. */
export function useSectionNav() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  return useCallback((id: string) => {
    if (pathname === '/') {
      history.replaceState(null, '', '#' + id);
      scrollToId(id);
    } else {
      navigate('/#' + id);
    }
  }, [pathname, navigate]);
}
