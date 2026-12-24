# Adding a case study

The usual way is **`/admin`** on the site: sign in with Google, edit or add a case, press Publish.
Each publish is one commit that changes `src/data/projects.json` and adds images under `src/assets/uploads/`.

By hand: add **one object** to `src/data/projects.json`. Pull first, because `/admin` may have saved since.
The home card, the filter chips (built from `categories`), the `/work/:slug` page, page title and
meta description, header chips, cover, numbered sections, contents rail, lightbox order and
"Other projects" are all derived from it. No component, route or filter edits.

Images are written as `"asset:damen/cover.webp"`, a path inside `src/assets`. Only images used by a published
case are bundled. `"draft": true` keeps a case out of the site, but this repository is public, so a draft can
still be read on GitHub. The build stops if the content is not valid (`src/admin/validate.mjs`).

## Setting up /admin

`api/admin.mjs` needs three environment variables in Vercel, for Production and Preview:

| name | value |
|---|---|
| `GOOGLE_CLIENT_ID` | OAuth client (Web application) with the site's address as an authorised JavaScript origin |
| `ADMIN_EMAIL` | the only Google account that may sign in |
| `GITHUB_TOKEN` | fine-grained token for this repository only, Contents: read and write |

The live site saves to `main`. A preview saves to its own branch.
A new block type also needs an entry in `src/admin/schema.ts` and a rule in `src/admin/validate.mjs`.

## Shape of a case

```ts
{
  slug: 'my-project',                 // URL: /work/my-project (unique)
  title: 'My Project',
  summary: 'One line under the title and in the meta description.',
  description: 'Two lines for the home-page card.',
  categories: ['Mobile app', 'UX research', 'Fintech'], // 2–3; new ones appear as filters automatically
  cover: {
    src: 'asset:my-project/cover.webp',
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
| `imageTabs` | `{ label, items: { label, image }[], tone? }` — views of one screen, switched with tabs |
| `fullBleed` | `{ image, tone? }` — edge to edge |
| `quote` | `{ text, attribution }` — real quotes only |
| `callout` | `{ label?, text }` |
| `numbers` | `{ items: { value, label }[] }` |
| `path` | `{ items: { label, optional? }[], caption? }` — stepped hierarchy |
| `video` | `{ title, embedUrl: string \| null, caption? }` — `null` shows an [ADD video] frame |
| `clip` | `{ title, src, poster, width, height, caption? }` — short silent recording bundled with the site |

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

The production build derives per-project HTML heads from `projects.json`, including title, description,
Open Graph, and Twitter tags. No separate route list needs editing. Project titles containing
`[ADD]` are marked `noindex` and excluded from the sitemap.

After the first publish, set `siteOrigin` in `src/data/seo.ts` to the verified production origin
and rebuild. This enables canonical URLs and absolute sitemap entries without inventing a domain.
Before then, `sitemap.xml` intentionally has no URL entries and the build warns about the missing origin.
Never use the temporary development URL as the canonical origin.

## Choosing a style: large cards or the light list

Keep every case study consistent with Insutech. Decide per section, not per item.

**Large cards (`cards`)** for what the reader must remember: findings, decisions, execution
steps, the impact, and the definition of a core thing (for example the business lines). Use them
when an item has an image, number or tree, or when each item is a title plus one or two sentences
(2 to 5 items). Short text does not make an item unimportant.

**Light list (`cards` with `plain: true`)** for sections that only support the story: the author's
role, the problem summary, or commentary under a table. Pair it with `compact: true` on the
section (smaller heading, tighter spacing). Use both together, never one alone.

"My role" always uses the same container: `compact: true` on the section, and four `cards` with
`plain: true, contained: true, columns: 4`.

Rule of thumb: if removing the item would break the story, use a large card; if the reader
would carry on without it, use the light list. When unsure, start with a large card.
Do not mix the two styles inside one section unless one group is clearly secondary
(for example takeaways under an evidence table).

Related options: `callout` with `compact: true` for source and caveat notes (body-size text).
`personas` block for compact persona cards (portrait, role, quote, wants, frustrations).

## Section order and naming

Context, My role, Discovery (the initial problem plus research findings), Audit, Execution, Solution, Impact.
Section labels have no leading "The". Say what the author did in "My role", and credit proposed
ideas where they appear. Explain each piece of research once, in Discovery; the
Execution section starts from those findings.

## When to number items

Use `ordered: true` only when the order is real: steps that depend on each other (Execution: repository, then IA, then templates) or layers that build on one another. Parallel items such as problems, findings, goals, takeaways, roles and solution points are not numbered. Section numbers in the headings (`02 MY ROLE`) stay. Too many numbers in a row make a page feel heavy.

## Before / after slider

Block `compare`: two images with the same proportions, shown with a draggable divider (mouse, touch, or the arrow keys once focused).

```ts
{ type: 'compare',
  before: { src: oldImg, width: 1511, height: 881, alt: 'Old homepage' },
  after:  { src: newImg, width: 1511, height: 881, alt: 'New homepage' },
  beforeLabel: 'Before', afterLabel: 'After',   // optional
  caption: 'Drag to compare.' }                  // optional
```

Optional `notes` add pins on the image: `{ side: 'before' | 'after', x: 38, y: 27, title: 'Complex navigation', text?: '…' }` (x and y are percentages from the left and top). A pin shows only while its side is revealed, so keep it inside that side's half. On phones the pins become a short list under the image.

The slider takes its shape from the `after` image, and the `before` image is cropped to fit, so export both at the same size.

## Image budget

Keep each case study under about 2 MB of images, and each image under about 200 KB at a maximum width of 1600px. Export as WebP. To shrink new PNG or JPG files:

```
python3 scripts/optimize_images.py src/assets/my-project --max-width 1600 --quality 80 --replace
```

It needs Pillow (`pip install pillow`). Update the imports to the new `.webp` names afterwards. Images in `public/recognition` are found automatically, so any format works there.

## Design decisions (stepper)

Block `decisions`: one decision at a time, with tabs on top and a `1 / 5` pager underneath. Each item has `title` (short tab label), `problem`, `decision`, `why`, and optionally an `image` or a `compare` (before/after, with `notes` pins). Place it inside the Solution section, after the structure, under a heading such as "How each decision solved a problem". Keep the tab titles to two or three words so all decisions stay visible at a glance.
