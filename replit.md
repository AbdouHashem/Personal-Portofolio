# Hashem Portfolio

A static English-language Product / UX Designer portfolio with a square-Kufic visual identity.

## Run & Operate

- `pnpm --filter @workspace/hashem-portfolio run dev` — portfolio frontend (start using its managed workflow)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- The portfolio does not use the scaffold's API server or database.

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Portfolio: React + Vite + TypeScript, Tailwind CSS, React Router, Framer Motion, react-i18next
- Unused API/database scaffold remains separate from the static portfolio.

## Where things live

_Populate as you build — short repo map plus pointers to the source-of-truth file for DB schema, API contracts, theme files, etc._

## Architecture decisions

_Populate as you build — non-obvious choices a reader couldn't infer from the code (3-5 bullets)._

## Product

_Describe the high-level user-facing capabilities of this app once they exist._

## User preferences

- GDSC and Creativa have no outbound resource links: use matching training cards without link footers. Creativa uses its classroom photos in an inline carousel. The YouTube talk has a distinct wide layout because it has a watch link.

- Keep the Creativa carousel's compact bottom-right arrow-and-counter control (`‹ 1 / 5 ›`), not dots. The user selected this version after comparison.

- Keep the Sharing knowledge photo collage (memory wall) hidden for now because it feels crowded. Preserve its code and assets for a future revisit; keep the place cards and participant slider visible.

- Default to dark mode regardless of system preference. Keep the light-mode toggle and remember the visitor's explicit choice.

- Build one approved phase at a time and stop after each phase for review. Phase 4 is authorized.
- Phase 1: tokens, fonts, theme toggle, SVG logo, floating navbar, hero, footer, routing.
- Phase 2: brands marquee, work grid, project template with all block types, Insutech case study.
- Phase 3: testimonials, about and identity bento, teaching, AI products, philosophy, contact.
- Phase 4: motion, responsive/accessibility/SEO polish, performance check, deployment.
- Static frontend only: no backend, database, authentication, CMS, or analytics.
- Content belongs in typed data files; UI labels go through an English-only i18n layer. Use logical CSS properties to prepare for future Arabic without loading Arabic fonts.
- Adding a case study must require adding only one object to `projects.ts`, never component, routing, or filter edits.
- Use supplied brand assets and facts. Missing content must be marked `[ADD]`; never invent testimonials, client names, social profiles, or impact results.
- Brands: show only the eight supplied client logos in one row, with legible light/dark artwork. No text-only brands or unprovided logos.
- Reuse the same spacing scale, kicker style, and card style from Phases 1 and 2 throughout Phase 3.
- Keep About Me visible, including its portrait and navigation link. Preserve the original layout: large “Meet Abdulrahman” heading and biography on the left, transparent portrait without a frame on the right, stacked text then photo on mobile. The supplied reference was only for the PNG image treatment, not the title, typography, or layout.
- Hide the “Crafting UX with Diverse Experiences” identity slider for now; keep its component, content, and styling in code for a future revisit.
- Hide the section eyebrows for My work, Kind words, Teaching and mentoring, Building with AI, Design philosophy, and How to contact for now. Preserve their text and leave main headings and navigation links unchanged.
- Keep “Who I am, in tiles” compact and visually secondary, like the company-logo strip, not a large bento grid.
- Identity cards use stacked icon, title, and description in a single auto-scrolling row like the company logos, with a pause control.
- Do not use the decorative three-square dividers anywhere; they look like non-working pagination indicators.
- Show the first four projects in the data order on the homepage with a “View all projects” link to `/work`, which lists all projects.
- On the homepage, place the subtle “View all projects” text link beside “Selected work” on desktop and below it on mobile, replacing the intro paragraph and bottom button.
- Keep the project filter bar hidden for now because there are few projects. Preserve the filter code for future use; the homepage shows four featured projects and the dedicated projects page shows all.
- Keep the original "Using AI to ship things that are worth using." section hidden for a future revisit. Preserve its component and data; keep Recognition visible.
- Show the LinkedIn, Behance, and Dribbble social icons directly beneath the hero job title; retain them in the footer as well.
- Do not restore removed hero chips, intro, availability status, or CTA buttons. Keep email addresses and phone numbers out of visible copy; retain floating WhatsApp access.

## Gotchas

- Phase 4 is authorized. Do not publish automatically; the user controls publishing.
- Canonicals and sitemap entries require the verified published origin in `src/data/seo.ts`. Never substitute the temporary preview domain.
- Fonts use preload plus `font-display: optional` intentionally: a slow font download must not cause a late text reflow.

_Populate as you build — sharp edges, "always run X before Y" rules._

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
