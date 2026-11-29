# Phase 4 checks

## Changes

- Fitted the complete hero logo inside the section using a responsive 40-by-27-unit grid.
- Added a subtle square grid to Selected Work; removed section-wide rounded focus styling.
- Adjusted light-theme accent, warm, and muted text and dark-theme muted text for AA contrast.
- Preserved readable placeholder text on dark project-cover overlays.
- Removed the remaining visible email from the mobile menu.
- Fixed small-screen hero text sizing and wrapping case-study metadata.
- Corrected full-bleed case-study width to exclude the browser scrollbar.
- Hid redundant mobile case-study floating controls; retained the inline Back link and footer WhatsApp link.
- Hid the home WhatsApp float at the footer so it does not cover Back to top or copyright.
- Made programmatic focus on the lightbox close button visible.
- Added a brand-animation pause/resume control, a short non-blocking logo reveal, and progressive scroll reveals.
- Preloaded locally hosted variable fonts with optional display to avoid late font swaps.
- Reserved image aspect ratios, retained lazy loading, and split React/motion build chunks.
- Generated per-route HTML metadata from projects.ts, added a social preview image, and excluded draft projects from indexing.
- Added robots.txt, sitemap.xml generation, structured Person data, and mobile browser zoom support.

## Verification

- TypeScript and production build passed.
- Text-token checks passed across all three surfaces in both themes: minimum **4.61:1**.
- Lightbox/menu focus, brand pause/resume, and mobile contact privacy were verified in the browser.
- Home and Insutech were inspected at **360px and 390px**, in light and dark themes.
- The follow-up check measured **0px document overflow** on the corrected case-study pages at both widths.
- The complete hero mark fit at both mobile widths and at 1280px desktop.
- Buffered layout-shift observers reported **CLS 0** in the sampled home/case-study loads and scrolling sessions.
- The missing 390px dark case-study sample was measured separately after the fixes and also reported CLS 0.
- The footer overlap correction was confirmed at 390px; the same responsive rule applies at 360px.
- Reduced-motion handling was checked in source; runtime emulation was unavailable to the browser checker.

These are development-browser observations, not a production Lighthouse score, a complete WCAG certification,
or field Core Web Vitals. Disabled social placeholders, decorative indices, and brand artwork are not text-contrast claims.

## Before public launch

- Replace or remove remaining `[ADD]` content. No testimonials, results, product URLs, or personal facts were invented.
- Publish only with the owner's approval.
- After the first publish, retrieve the verified production origin, set `siteOrigin` in `src/data/seo.ts`,
  and rebuild. Until then canonical URLs are omitted and the generated sitemap intentionally has no entries.

## Repeatable checks

```sh
pnpm --filter @workspace/hashem-portfolio run typecheck
pnpm --filter @workspace/hashem-portfolio run check:contrast
```

The configured artifact publishing build runs the production Vite build and generates the route heads and crawl files.
