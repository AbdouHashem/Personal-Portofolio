import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { siteDescription, siteOrigin } from '@/data/seo';

export function useMeta(title: string, description = siteDescription, noIndex = false) {
  const { pathname } = useLocation();
  useEffect(() => {
    document.title = title;
    for (const selector of ['meta[name="description"]', 'meta[property="og:description"]', 'meta[name="twitter:description"]']) {
      document.querySelector(selector)?.setAttribute('content', description);
    }
    for (const selector of ['meta[property="og:title"]', 'meta[name="twitter:title"]']) {
      document.querySelector(selector)?.setAttribute('content', title);
    }
    document.querySelector('meta[name="robots"]')?.setAttribute('content', noIndex ? 'noindex, follow' : 'index, follow');
    const oldCanonical = document.querySelector('link[rel="canonical"]');
    const oldUrl = document.querySelector('meta[property="og:url"]');
    if (siteOrigin && !noIndex) {
      const canonical = oldCanonical ?? document.head.appendChild(document.createElement('link'));
      canonical.setAttribute('rel', 'canonical');
      canonical.setAttribute('href', new URL(import.meta.env.BASE_URL.replace(/\/$/, '') + pathname, siteOrigin).href);
      const ogUrl = oldUrl ?? document.head.appendChild(document.createElement('meta'));
      ogUrl.setAttribute('property', 'og:url');
      ogUrl.setAttribute('content', canonical.getAttribute('href')!);
    } else {
      oldCanonical?.remove();
      oldUrl?.remove();
    }
  }, [title, description, noIndex, pathname]);
}
