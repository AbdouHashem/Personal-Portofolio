# Adding a case study

Add **one object** to the `projects` array in `src/data/projects.ts`. That's all.
The home card, the filter chips (built from `categories`), the `/work/:slug` page, page title and
meta description, header chips, cover, numbered sections, contents rail, lightbox order and
"Other projects" are all derived from it. No component, route or filter edits.

```ts
{
  slug: 'my-project',                 // URL: /work/my-project (unique)
  title: 'My Project',
  summary: 'One line under the title and in the meta description.',
  description: 'Two lines for the home-page card.',
  categories: ['Mobile app', 'UX research', 'Fintech'], // 2–3; new ones appear as filters automatically
  cover: {
    src: `${import.meta.env.BASE_URL}images/my-project/cover.webp`,
    alt: 'What the image shows',
    fit: 'cover',
    tone: 'ink',
  },
  meta: { role: '…', timeline: '…', team: '…', domain: '…', tools: ['Figma'] },
  sections: [
    { id: 'context', label: 'Context', question: 'Who was it for?', intro: '2–3 lines.', blocks: [ /* … */ ] },
    // problem, process, solution, impact — numbered 01…05 automatically
  ],
}
```

For the example above, upload the image to `public/images/my-project/cover.webp`.
Public image paths let the entire case-study definition stay inside one object, without even adding imports.
Use the same base-prefixed URL pattern in each image block. Existing bundled images can also be reused.

Order in the array = order on the home page and the case-study number. `sections: []` shows a
"being written" page. Any text may contain `[ADD …]`; it renders highlighted as missing content.

## Block types (`src/data/project-types.ts`)

| type | shape |
|---|---|
| `heading` | `{ text }` |
| `paragraph` | `{ text }` |
| `list` | `{ items: string[], ordered? }` |
| `chips` | `{ label?, items: string[] }` |
| `image` | `{ image, tone? }` |
| `twoUp` | `{ images: [img, img], tone? }` |
| `gallery` | `{ images: img[], tone? }` |
| `fullBleed` | `{ image, tone? }` — edge to edge |
| `quote` | `{ text, attribution }` — real quotes only |
| `callout` | `{ label?, text }` |
| `numbers` | `{ items: { value, label }[] }` |
| `path` | `{ items: { label, optional? }[], caption? }` — stepped hierarchy |
| `video` | `{ title, embedUrl: string \| null, caption? }` — `null` shows an [ADD video] frame |

An image is `{ src, alt, caption?, width?, height? }`. Add intrinsic dimensions for the intended
aspect ratio; otherwise a stable 16:9 frame is reserved so lazy image loading cannot shift the page.
`tone` (`ink` · `paper` · `surface` · `accent`) is the backdrop
behind contained artwork. Every image, including the cover, opens in the lightbox.

A new block *type* (not a new project) is the only change that touches code: add it to the `Block`
union, and TypeScript will then refuse to build until `BlockView` in
`src/components/work/blocks.tsx` renders it.

## Brands
`src/data/brands.ts` contains only the eight supplied client logos. Its helper derives light/dark
artwork from each supplied SVG, preserving colour accents while making white lettering legible
on light cards. Do not add text-only brands or unprovided logos. The marquee stays in one row.

## Search and sharing metadata

The production build derives per-project HTML heads from `projects.ts`, including title, description,
Open Graph, and Twitter tags. No separate route list needs editing. Project titles containing
`[ADD]` are marked `noindex` and excluded from the sitemap.

After the first publish, set `siteOrigin` in `src/data/seo.ts` to the verified production origin
and rebuild. This enables canonical URLs and absolute sitemap entries without inventing a domain.
Before then, `sitemap.xml` intentionally has no URL entries and the build warns about the missing origin.
Never use the temporary development URL as the canonical origin.
