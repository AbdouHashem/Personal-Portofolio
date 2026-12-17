# Design system

One set of tokens drives the case-study pages. All of them live in `src/index.css`, in the first `:root` block. New components use these tokens and never introduce a raw value.

## Rules

1. **Spacing, radius, type and backdrop colours come from tokens.** If a value you need is not on a scale, pick the nearest step. Do not add a new step for one component.
2. **Colours come from the theme variables** (`--text`, `--soft`, `--muted-c`, `--line`, `--accent-c`, `--accent-surface`, `--card-c`, `--bg`, `--surface`). Hard-coded hex values belong only in the token blocks.
3. **Text on cards** uses `--soft` for body text and `--text` for titles. Muted text (`--muted-c`) is for captions and secondary labels only.
4. **Sizes that depend on the screen use `clamp()`**, and only through the fluid type tokens below.
5. **Check every UI change** at 1440 and 390 wide, in dark and light mode, with no horizontal overflow.

## Spacing

Use for `gap`, `padding` and `margin`.

| Token | Value | Typical use |
|---|---|---|
| `--space-1` | 0.25rem | Tight pairs, icon gaps |
| `--space-2` | 0.5rem | Chip and pill gaps, small vertical rhythm |
| `--space-3` | 0.75rem | Compact padding, list gaps |
| `--space-4` | 1rem | Default gap, card inner gaps |
| `--space-5` | 1.25rem | Quote and callout padding |
| `--space-6` | 1.5rem | Card padding (mobile), grid gaps |
| `--space-7` | 2rem | Card padding (desktop), block gaps |
| `--space-8` | 3rem | Between sub-blocks |
| `--space-9` | 4rem | Between large blocks |
| `--space-10` | 6rem | Between sections |

## Radius

| Token | Value | Use |
|---|---|---|
| `--r-sm` | 0.75rem | Small cards, tree nodes |
| `--r-md` | 1rem | Image frames, tabs panels |
| `--r-lg` | 1.25rem | Cards and large frames (same as `--radius`) |
| `--r-pill` | 999px | Chips, tabs, avatars, dots |

## Type

Body and small text:

| Token | Value | Use |
|---|---|---|
| `--fs-body` | 1rem | Body copy |
| `--fs-caption` | 0.875rem | Captions, tabs, kickers |
| `--fs-micro` | 0.75rem | Annotations inside images |

Fluid display type, applied through the `.fs-*` classes:

| Class | Token | Use |
|---|---|---|
| `.fs-hero` | `--fs-hero` | Home hero |
| `.fs-statement` | `--fs-statement` | Large statements |
| `.fs-number` | `--fs-number` | Key figures |
| `.fs-section` | `--fs-section` | Section headings |
| `.fs-subsection` | `--fs-subsection` | Sub-section headings |
| `.fs-block` | `--fs-block` | Block headings inside a case study |
| `.fs-title` | `--fs-title` | Card titles |

Card titles also use `.cs-card-title` (weight and tracking). Small uppercase labels use `.kicker`.

## Backdrops for imagery

| Token | Use |
|---|---|
| `--tone-charcoal` | Laptop mockups and screenshots (`tone: 'charcoal'`) |
| `--tone-navy` | Artwork that has its own navy backdrop (`tone: 'navy'`) |

Available `tone` values for images: `paper`, `ink`, `surface`, `accent`, `charcoal`, `navy`, `clear` (no frame), `blend` (flush in dark mode, charcoal panel in light mode, for transparent artwork).

## Layout

- Case-study content sits in `.container-site` (max width `--maxw`). Wide media may use `.container-wide`.
- Decision cards fit the viewport through `FIT_TO_VIEWPORT` in `components/work/decisions.tsx`. It is an experiment and can be switched off in one line.

## Scope and status

Applied to the Insutech case-study styles (decision stepper, comparison slider, figures, personas, tabs, TOC, tree, lightbox). The home page and other pages still use their original values; move them to the tokens when each is next touched.
