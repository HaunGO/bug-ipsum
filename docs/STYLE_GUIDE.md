# Bug Ipsum — style guide (foundations)

**Living UI:** [`/styleguide`](/styleguide) in the app (footer link only).  
**Tokens:** [`docs/tokens.md`](tokens.md), [`src/app/globals.css`](../src/app/globals.css), [`tailwind.config.ts`](../tailwind.config.ts).

## Principles

1. **Real entomology, not stock.** All marketing imagery is from `public/images/bugs/only/` via `bugImages[]`. No generated, placeholder, or third-party photo URLs on product surfaces.
2. **Plate and cabinet.** Light = warm mount board (`:root`). Dark = ink cabinet (`html.dark`). Semantic tokens only in components; primitives are for Figma import.
3. **Viewport wins on the homepage hero.** The `ha-*` anchor system caps layout at `100dvw` × `100dvh`. Specimen panel stays top-right at every size.
4. **Stateful chrome.** Theme and page-view controls use real semantics (`role="switch"`, scroll targets)—not decorative toggles.
5. **Editorial typography.** Fraunces / Instrument Serif for display; Source Serif 4 for text; Geist Mono for labels and API chrome.

## Typography

| Role | Font | Tailwind | Use |
|------|------|----------|-----|
| Display lockup | Fraunces | `font-display` | Wordmark, large headings |
| Editorial hero | Instrument Serif | `font-editorial` | “Bugs”, specimen names |
| Body | Source Serif 4 | `font-text` | Lede, descriptions |
| Mono | Geist Mono | `font-mono` | Specimen no., API, controls |

Utility classes: `.type-section`, `.type-subsection`, `.type-lede`, `.specimen-label` (see globals).

## Color

Semantics: `--background`, `--foreground`, `--muted`, `--accent`, `--border` (shadcn aliases).  
Themes: plate (pin-700 accent) ↔ cabinet (pin-300 accent).  
Photographs supply hue; UI stays neutral.

## Spacing & layout

Base unit 4px. Preferred steps: 4, 8, 12, 16, 24, 32, 40, 48, 64 (`docs/tokens.md`).  
Content max widths: hero shell `1440px`, style guide panels `max-w-3xl` / `4xl`.

## Homepage anchor system (`ha-*`)

CSS variables on `:root`: `--ha-nav-block`, `--ha-copy-reserve`, `--ha-body-height`, `--ha-anchor-width`, `--ha-corner-size`, `--ha-copy-max`, `--ha-grid-gap`.

| Class | Purpose |
|-------|---------|
| `.ha-page` | Page wrapper; `max-width: 100dvw`; no horizontal scroll |
| `.ha-shell` | Hero viewport shell (`100dvh`) |
| `.ha-body` | Hero content area under nav |
| `.ha-anchor` | Top-right specimen panel (always present) |
| `.ha-anchor__media`, `__corners`, `__corner`, `__meta` | Photo mount + corners + caption |
| `.ha-copy` | Headline column; scrolls inside body height on small viewports |
| `.ha-feature-specimen` | Feature-strip catalog thumbnail |
| `.ha-type-feature` | Homepage typographic catalog band (count + statement) |

Implementation: `src/components/ui/EditorialHero.tsx`, `src/app/globals.css` (`@layer components`).

## Chrome controls

| Class / component | Role |
|-------------------|------|
| `.theme-control` | Fixed plate ↔ cabinet switch (`ThemeToggle`, `role="switch"`, `aria-checked`) |
| `.ha-view-control` | Fixed “next view” on homepage (`HomepageViewNavigator`) |
| `ThemeProvider` | Paints `html.light` / `html.dark`, persists to `localStorage` |

Theme control uses `right: calc(safe-area + 1.5em)` for scrollbar clearance.

## Imagery

- **Catalog:** `src/lib/bug-images.ts` — order is API-stable (`?image=N`).
- **Homepage picks:** `src/lib/homepage-specimens.ts` — hero default index `10`, collection tiles, feature specimens.
- **Paths:** `specimenPhotoPath(index)` → `/images/bugs/only/<file>`.
- **Labels:** `filenameToLabel`, `formatPlateNumber` in `src/lib/specimen-labels.ts`.
- **Alt text:** Name + “BugIpsum collection” / catalog context; decorative thumbs use `sr-only` specimen name.

## Component patterns

- **Navigation / footer:** `mainSiteNav`; Style Guide footer-only (`src/lib/site-nav.ts`).
- **Wordmark:** `Wordmark` size presets `nav` \| `footer` \| `plate`.
- **Buttons:** shadcn `Button` — default (ink fill) and `outline` on plate.
- **Cards:** shadcn `Card` on raised surface; hairline borders `border-border`.
- **Forms:** `Input`, URL fields mono on `bg-muted`.

## Figma

Approved homepage frame: `docs/figma/homepage-code-handoff.md` (file `eoEasW5XkZ54fXEwS5yE6P`). Code may diverge on hero headline per product freeze; tokens should still align.

## Audit

Known dual APIs (`bg-background` vs `bg-page`), fixed `--destructive`, legacy pages (`/plate`, logo marks). Track in style guide **System audit** section.