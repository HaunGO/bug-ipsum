# Bug Ipsum — style guide (foundations)

**Living UI:** [`/styleguide`](/styleguide) in the app.  
**Tokens:** [`docs/tokens.md`](tokens.md), [`src/app/globals.css`](../src/app/globals.css), [`tailwind.config.ts`](../tailwind.config.ts).

## Principles

1. **Real entomology, not stock.** All marketing imagery is from `public/images/bugs/only/` via `bugImages[]`. No generated, placeholder, or third-party photo URLs on product surfaces.
2. **Plate and cabinet.** Light = warm mount board (`:root`). Dark = ink cabinet (`html.dark`). Semantic tokens only in components; primitives are for Figma import.
3. **Field-guide paper.** Warm paper, ink type and fine rules frame the photographs. Botanical engravings are decorative only.
4. **Stateful chrome.** The theme control uses real semantics (`role="switch"`).
5. **Editorial typography.** Playfair Display for display (headlines, wordmark, specimen titles); Source Serif 4 for body and labels; Geist Mono for code and URLs. Specimen numbers use lining figures (`.fg-num`).

## Typography

| Role | Font | Tailwind | Use |
|------|------|----------|-----|
| Display | Playfair Display | `font-display` | Wordmark, headings, specimen numbers |
| Editorial | Instrument Serif | `font-editorial` | Legacy `/plate` page |
| Body | Source Serif 4 | `font-text` | Lede, descriptions, kickers |
| Mono | Geist Mono | `font-mono` | URLs, code, API parameters |

Utility classes: `.type-section`, `.type-subsection`, `.type-lede`, `.specimen-label` (see globals).

## Color

Semantics: `--background`, `--foreground`, `--muted`, `--accent`, `--border` (shadcn aliases).  
Themes: plate (pin-700 accent) ↔ cabinet (pin-300 accent).  
Photographs supply hue; UI stays neutral.

## Spacing & layout

Base unit 4px. Preferred steps: 4, 8, 12, 16, 24, 32, 40, 48, 64 (`docs/tokens.md`).  
Content max widths: hero shell `1440px`, style guide panels `max-w-3xl` / `4xl`.

## Field-guide layout (`fg-*`)

| Class | Purpose |
|-------|---------|
| `.fg-shell` | Shared 1440px page column |
| `.fg-rule-double` | Thick-and-thin periodical section rule |
| `.fg-num` | Lining figures for specimen numbers |
| `.fg-kicker` | 11px tracked uppercase labels |
| `.fg-kicker` | Tracked serif capitals for specimen labels |
| `.fg-rule` | Ink rule between sections |
| `.fg-hero-photo` | Fades the hero photograph into the paper |
| `.fg-specimen-card` | Double-ruled specimen card |
| `BotanicalEngraving` | Traced engravings from `public/botanical/*.webp` |
| `.fg-code` | Code sample block |

Implementation: `src/components/ui/EditorialHero.tsx`, `src/app/globals.css` (`@layer components`).

## Chrome controls

| Component | Role |
|-----------|------|
| `ThemeToggle` | Butterfly button in the footer (`role="switch"`, `aria-checked`) |
| `ThemeProvider` | Paints `html.light` / `html.dark`, persists to `localStorage` |

## Imagery

- **Catalog:** `src/lib/bug-images.ts` — order is API-stable (`?image=N`).
- **Homepage picks:** `src/lib/homepage-specimens.ts` — `APPROVED_HERO_SPECIMENS` (one opens the hero at random per load), the builder default `10`, and collection tiles.
- **Paths:** `specimenPhotoPath(index)` → `/images/bugs/only/<file>`.
- **Labels:** `filenameToLabel`, `formatPlateNumber` in `src/lib/specimen-labels.ts`.
- **Alt text:** Name + “BugIpsum collection” / catalog context; decorative thumbs use `sr-only` specimen name.

## Component patterns

- **Navigation / footer:** `siteNav` in both (`src/lib/site-nav.ts`).
- **Wordmark:** `Wordmark` size presets `nav` \| `footer` \| `plate`.
- **Buttons:** shadcn `Button` — default (ink fill) and `outline` on plate.
- **Cards:** shadcn `Card` on raised surface; hairline borders `border-border`.
- **Forms:** `Input`, URL fields mono on `bg-muted`.

## Figma

The earlier refresh frame is recorded in `docs/figma/homepage-code-handoff.md` (file `eoEasW5XkZ54fXEwS5yE6P`). The field-guide design now lives in code.

## Audit

Known dual APIs (`bg-background` vs `bg-page`), fixed `--destructive`, legacy pages (`/plate`, logo marks). Track in style guide **System audit** section.