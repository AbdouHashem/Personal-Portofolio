import { useEffect } from 'react';

/** Progressive enhancement: never hide content without observer support,
 * and never animate when the visitor prefers reduced motion. */
export function useReveal() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.animate(
          [{ opacity: .25, transform: 'translateY(12px)' }, { opacity: 1, transform: 'none' }],
          { duration: 400, easing: 'cubic-bezier(.2,.8,.2,1)' },
        );
        observer.unobserve(entry.target);
      }
    }, { threshold: .1 });
    document.querySelectorAll('[data-reveal]').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}
