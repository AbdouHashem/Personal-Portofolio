# Image guidelines for case studies

Keep every case study visually consistent. Values below match the code (card aspect ratio, Quick look frame).

## 1. Thumbnail (project card)

- Ratio 4:3, 1600×1200 px, `.webp` (quality about 86), under about 150 KB.
- One strong screen (home page or the key screen) inside a laptop frame.
- Laptop centred, slightly above the vertical middle, about 80% of the image width.
- Dark charcoal background with a soft gradient, the same in every project.
- No text, logo or number on the image. The card adds the number itself.
- File: `src/assets/<project>/cover-laptop.webp`. In `projects.ts`: `cover.src`, `fit: 'cover'`, `tone: 'ink'`.

## 2. Quick look images (top of the case study)

- Ratio 16:10 on every screen size, 1600×1000 px, `.webp`, under about 150 KB each.
- 4 to 6 images, ordered from general to specific (navigation, lists, product page, secondary pages).
- Same laptop frame, same size and same position in every image (about 80% of the width, even margin around it), so the slider does not jump.
- Same background as the thumbnail.
- Each image needs `alt` (describes the screen) and `caption` (3 to 6 words, no full stop).
- File: `src/assets/<project>/ui-<screen>.webp`. In `projects.ts`: `quickLook.images`.

## 3. Shared rules

1. Use real screenshots inside the frame. AI image tools garble small text (menus, headers). Generate one blank laptop frame, then place the real screenshots in it, or crop and compose in code.
2. Crop with code, not with an image generator, so pixels stay exact.
3. `.webp` only. Names: `ui-<screen>.webp` and `cover-laptop.webp`.
4. Check the result on desktop and on a 390 px wide phone before pushing.

## Prompt for the blank laptop frame

```
A clean front-view mockup of a modern silver-gray laptop on a dark charcoal gradient background, centered, laptop filling about 80% of the image width, soft subtle vignette, no reflection, no shadow, no hands, no text. Screen is completely blank white. 16:10 aspect ratio, 1600x1000 px.
```
