# Design system — devcentr.org (preview redesign)

> **Source of truth & sync contract**
> - **CSS token & primitive contract:** [`src/styles/design-system.css`](src/styles/design-system.css) (framework-agnostic pure CSS, imported first by [`src/app.css`](src/app.css))
> - **Tailwind v4 / Kobalte bridge:** [`src/app.css`](src/app.css) (`@theme`, HSL legacy mappings, prose styles, elliptical theme reveal)
> - **Prose design system:** `DESIGN.md` (this file)
> - **Machine-readable export:** [`public/.well-known/design-system.kdl`](public/.well-known/design-system.kdl) — preview export (published at `https://devcentr.org/.well-known/design-system.kdl` when promoted to `main`; consumed by `@antora-supplemental/design-system` and `antora-wiki` tenants)
> - **Typeface lockfile:** [`.devcentr/fonts.kdl`](.devcentr/fonts.kdl)
> - **Desktop GUI separation:** Native desktop apps (DevHome, Vibrato, Gent Mail, etc.) follow `dev-centr/devcentr-ui/design.md` (`design.cmk`), not this web marketing spec.
>
> Keep `src/styles/design-system.css`, `DESIGN.md`, and `public/.well-known/design-system.kdl` in strict sync whenever tokens or roles change.
>
> Last edited: `2026-12-24`.

## Direction & Complexity Tier

- **Complexity tier:** **`editorial`** — 3-step cool steel neutral ramp + 2 ink levels + 2 border levels + **1 primary interactive accent (Teal)** + **1 restrained secondary landmark accent (Warm Copper / Amber)**, zero decorative gradient page backgrounds, optional hero dot grid.
- **Why this preview promoted from `minimal` → `editorial`:** Monochrome cool steel + single teal (`v0.2.0`) caused interactive actions, section landmarks, release badges, and telemetry statuses to compete inside one cool hue. Adding a restrained warm copper/amber hearth creates thermal balance and faster visual parsing without drifting into purple/blue glass gradients.
- **Voice:** Calm, architectural home base for developer craft. Cool steel neutrals, disciplined teal signals for action, warm copper/amber for orientation and brand core, geometric display and UI sans paired with monospace metadata and commands.
- **Product framing:** Flagship suite is **DevHome** (`/devhome`), launching 14 focused standalone apps including **Vibrato** (`/vibrato`). Lab identity lives elsewhere.

## Color System & Functional Roles

### Core neutral tokens

| Token | Light | Dark | Role / allowed utility |
| --- | --- | --- | --- |
| `--surface-primary` | `#f6f8fa` | `#090d12` | Default page canvas, hero band, odd alternating section bands, base list rows inside workbench |
| `--surface-muted` | `#ebf0f4` | `#0f151d` | Even alternating section bands, footer band, subtle hover fill, nested code/preview wells |
| `--surface-elevated` | `#ffffff` | `#141c26` | Interactive panels, workbench shell, orbital telemetry bar, secondary buttons, inputs, diagram card surfaces |
| `--text-primary` | `#0b131b` | `#ecf2f5` | Headings, body leads, active nav links, primary footer nav links, strong copy, interactive card titles |
| `--text-muted` | `#475566` | `#96a5b4` | Supporting prose, descriptions, metadata, dates, resting nav links, footer category headers, eyebrow defaults |
| `--border-subtle` | `rgba(11, 19, 27, 0.11)` | `rgba(236, 242, 245, 0.11)` | Section band dividers, hairline row rules, resting panel/card/input borders |
| `--border-strong` | `rgba(11, 19, 27, 0.22)` | `rgba(236, 242, 245, 0.22)` | Secondary button borders, mobile drawer edge, high-emphasis control frames, hover neutral borders |
| `--grid-dot` | `rgba(11, 19, 27, 0.08)` | `rgba(236, 242, 245, 0.08)` | 24px radial dot field used exclusively on `.architectural-grid` hero bands |

### Dual-accent color utility contract

Every chromatic token has one clear job so cool actions and warm landmarks never compete:

| Token family | Light | Dark | Role / allowed utility |
| --- | --- | --- | --- |
| `--accent` | `#0d7a6f` | `#2dd4bf` | **Primary interactive accent (Teal):** primary CTA button fills, active header nav underline, `:focus-visible` outlines, inline prose links, card/input hover borders, orbiting node selection, `Open →` action links, `Essay` pill, primary storage bar segment, `Running` / `Healthy` / `Active` / `Connected` live states |
| `--accent-hover` | `#0a635a` | `#5eead4` | Hover/active variant of `--accent` |
| `--accent-ink` | `#ffffff` | `#061315` | Foreground ink sitting on solid `--accent` fills |
| `--accent-soft` | `rgba(13, 122, 111, 0.08)` | `rgba(45, 212, 191, 0.11)` | Subtle tint fill for active tab rows, `Essay` pill, selected chips, and focus rings |
| `--accent-warm` | `#b44c12` | `#f4a24c` | **Secondary landmark accent (Warm Copper / Amber):** two-tone `LogoMark` pulsing center diamond & inner containment ring (`var(--accent-warm, currentColor)`), `OrbitalShowcase` central DevHome diamond + live sightline + satellite dot + role pill, section `.eyebrow` markers, numbered steps (`01`–`05`), shell prompt sigil `$` in `CopyCommand`, release badges (`v0.7.0`, `v0.4.2`), `News` category pill, changelog source labels, secondary storage segment (reclaimable caches), `Synced` telemetry status, and diagram warning borders |
| `--accent-warm-hover` | `#963c0d` | `#f7b973` | Hover/active variant of `--accent-warm` |
| `--accent-warm-ink` | `#ffffff` | `#140d06` | Foreground ink if a solid warm surface is ever needed (keep rare) |
| `--accent-warm-soft` | `rgba(180, 76, 18, 0.09)` | `rgba(244, 162, 76, 0.13)` | Soft tint fill for release badges, `News` pill, role pill, DevHome pulsing diamond fill, and diagram warning surfaces |
| `--accent-warm-border` | `rgba(180, 76, 18, 0.28)` | `rgba(244, 162, 76, 0.34)` | Hairline warm framing on hero eyebrow capsule, `ldc2` chip, and editorial callouts |

### Thermal balance guardrails

- Keep warm copper/amber restrained at **~5–10% visual weight** across any viewport — it marks orientation, heritage, and status contrast, never large background fills.
- **Never** use `--accent-warm` as a primary CTA button fill where `--accent` teal signals primary interactive action.
- **Never** apply `--accent-warm` to inline prose links (`a` stays `--accent`).
- Keep `.eyebrow` inside `@layer components` (never `@layer utilities`) so `text-[var(--accent-warm)]` overrides the default muted color reliably in Tailwind CSS v4.
- Verify WCAG AA contrast on `--surface-primary`, `--surface-muted`, and `--surface-elevated` in both light (`#b44c12`) and dark (`#f4a24c`).

### Diagram & Themed SVG bridge

Inline and runtime-injected `<themed-svg>` diagrams read `--diagram-*` and `--themed-svg-diagram-color-*` (plus `--themed-svg-openshell-diagram-color-*` and `--themed-svg-freecli-diagram-color-*`) defined in `src/styles/design-system.css`:

| Role | Light | Dark |
| --- | --- | --- |
| `--diagram-ink` / `--diagram-muted` | `#0b131b` / `#475566` | `#ecf2f5` / `#96a5b4` |
| `--diagram-surface` / `--diagram-card` | `#ffffff` / `#ebf0f4` | `#141c26` / `#0f151d` |
| `--diagram-border` / `--diagram-edge` | `#cfd7df` / `#5d6c7c` | `#2a3644` / `#7b8c9d` |
| `--diagram-accent` / `--diagram-accent-soft` | `#0d7a6f` / `#e2f2f0` | `#2dd4bf` / `#102a29` |
| `--themed-svg-diagram-color-status-warning` | `var(--accent-warm-soft)` | `var(--accent-warm-soft)` |
| `--themed-svg-diagram-color-status-warning-border` | `var(--accent-warm)` | `var(--accent-warm)` |
| `--themed-svg-diagram-color-status-danger` / `-border` | `rgba(185, 28, 28, 0.14)` / `#b91c1c` | `rgba(248, 113, 113, 0.2)` / `#f87171` |

### Legacy Tailwind / Kobalte HSL bridge

Components originally built against shadcn/Kobalte utility classes (`bg-background`, `text-muted-foreground`, `bg-primary`, `border-input`, etc.) continue to resolve through HSL tokens in `src/app.css` mapped onto the same cool-steel + teal palette. **New pages and components must use the semantic `var(--surface-*)`, `var(--text-*)`, `var(--accent*)`, and `var(--border-*)` tokens directly.**

## Typography & Letter-Case Contract

All webfonts are self-hosted via Fontsource (zero CDN wait for first paint) and pinned in `.devcentr/fonts.kdl`:

| Token | Family | Weights loaded | Role |
| --- | --- | --- | --- |
| `--font-sans` | `Plus Jakarta Sans Variable` | variable `wght` | Body copy, UI controls, nav items, descriptions, footer links, `<select>` inputs |
| `--font-display` | `Space Grotesk Variable` | variable `wght` | `<h1>`, `<h2>`, `<h3>`, brand wordmark, panel titles, feature headings |
| `--font-mono` | `Source Code Pro` | Latin `400`, `500` | `.eyebrow`, version tags, roles, shell commands, counts, breadcrumbs, table headers, legacy `Button` variants |

### Type scale

- **Hero `<h1>`:** `clamp(2.6rem, 6vw, 4.6rem)`, weight `600`, leading `0.98`, tracking `-0.035em`.
- **Product page `<h1>`:** `text-4xl sm:text-6xl`, weight `600`, tracking `-0.035em`.
- **Section `<h2>`:** `text-3xl md:text-4xl` (compact subsections `text-2xl md:text-3xl`), weight `600`, tracking `-0.03em`.
- **Card / feature `<h3>`:** `text-lg` to `text-xl`, weight `600`, tracking tight.
- **Body / article prose (`.news-prose`, `.blog-prose`):** `1.03rem`, leading `1.75`, paragraphs colored `--text-muted`, `<strong>` colored `--text-primary`.
- **`.eyebrow`:** `11px` mono, weight `500`, tracking `0.18em`, `text-transform: var(--text-case)` (`uppercase`). Lives in `@layer components` so `text-[var(--accent-warm)]` overrides cleanly.
- **Mobile form controls (`<input>`, `<select>`):** `16px` (`text-base`) below `xl:` (dropping to `text-sm` at `xl:`) to prevent iOS Safari auto-zoom.

### Letter-case rule

Source strings stay in **sentence case**. Uppercase styling comes exclusively from `--text-case: uppercase` via `.eyebrow` or `.caps`. Footer category headings stay in sentence case at `13px`, muted, never uppercase.

## Shape, Spacing & Surface Elevation

- **Strict 2-step radius scale:**
  - `--radius-control: 6px` — buttons, inputs, `<select>`, chips, `CopyCommand`, tab triggers, compact thumbnails.
  - `--radius-panel: 14px` — workbench frame, showcase telemetry bar, suite cards, diagram containers, release-facts sheet.
  - Pill (`rounded-full`) is reserved exclusively for compact status capsules, icon `ModeToggle`, progress tracks, and tiny indicator dots.
  - **Wabi-sabi anchor break (`.anchor-panel`):** `border-radius: var(--radius-panel) 6px var(--radius-panel) 10px` paired with `border-t-2 border-t-[var(--accent-warm)]` on key editorial anchor panels (featured companions vs. ledger on `/`, release-facts `<aside>` on `/devhome`). Never apply it to uniform peer grids.
- **Spacing scale:** `--space-1` (`0.25rem`), `--space-2` (`0.5rem`), `--space-3` (`0.75rem`), `--space-4` (`1rem`), `--space-6` (`1.5rem`), `--space-8` (`2rem`), `--space-12` (`3rem`), `--space-16` (`4rem`), `--space-24` (`6rem`).
- **Container rhythm:** `mx-auto max-w-7xl px-4 sm:px-6 lg:px-10` (`--container-max: 80rem`). Standard band padding `py-16 md:py-24`.
- **Elevation:** Prefer **surface contrast + 1px `--border-subtle` hairlines** over drop shadows. Do not nest bordered cards inside bordered cards; separate peer lists with `divide-y divide-[var(--border-subtle)]`.

## Band Cadence & Page Archetypes

1. **Alternating bands:** Alternate adjacent full-width sections between `--surface-primary` and `--surface-muted`, separated by `border-b border-[var(--border-subtle)]`.
2. **Hero composition:** One calm asymmetric composition (warm-accented eyebrow capsule, `<h1>`, supporting lead, teal primary + neutral secondary CTA row, `CopyCommand` with warm `$`, paired with `OrbitalShowcase` or product replica / spec sheet). `.architectural-grid` belongs on hero bands only.
3. **Show the product:** Replace decorative icon tiles with real UI replicas (`OrbitalShowcase`, `DevHomeWorkbench`, miniature tool preview wells, Vibrato module preview) styled on the exact same tokens.
4. **Page classes (`data-ui-check-page`):**
   - `marketing` — `/`, `/devhome`, `/vibrato`
   - `directory` — `/apps/*`, `/assets/*`, `/skills`, `/extensions`, catalog listings
   - `document` — `/news/[slug]`, `/blog/[slug]`
5. **Access path (`PageTrail`):** Section / Child / Current above the `<h1>` (`Home` omitted on `/`); topic tags sit below, never inside the trail.

## Navigation, Footer, Controls & Accessibility

- **Header (`SiteHeader`):** Sticky `top-0 z-40`, `h-14 lg:h-16`, `backdrop-blur-md`, `color-mix(in srgb, var(--surface-primary) 88%, transparent)`, hairline bottom border. Single-row mobile bar (Brand with two-tone `LogoMark`, `ModeToggle`, Hamburger drawer); `Get DevHome` button visible at `lg:` and links directly to `/devhome` so the hero stays at `scrollY = 0`. Active nav item shows a `2px` `--accent` bottom bar.
- **Theme toggle (`ModeToggle`):** Iconified sun/moon button in the header top-right (no dropdown, no "System" option; OS `prefers-color-scheme` changes clear any manual override via `ThemeSystemSync`). Switches via elliptical View Transition reveal (`src/lib/theme-reveal.ts`) anchored to button center.
- **Footer (`SiteFooter`):** Cloudflare-style hierarchy on `--surface-muted` — muted sentence-case `13px` category headings, prominent `0.95rem` `--text-primary` links with **no resting underline** (underline + `--accent` shift on `:hover` / `:focus-visible`), one entry point per partner org under `Related` (never listing `devcentr.org`). Inline prose links remain underlined.
- **Controls:** Minimum touch target `min-h-10` / `h-11` for primary interactive controls; `CopyCommand` keeps truncate + accessible `aria-live="polite"` confirmation; `DownloadCta` keeps `appearance-none` `<select>` with optically centered chevron SVG and honest `aria-disabled` hints.
- **Focus:** Global `2px solid var(--accent)` with `outline-offset: 2px` on `:focus-visible`.

## Brand Mark & Motion

- **Two-tone center-of-gravity mark (`src/components/logo-mark.tsx`):** Cool teal dashed counter-rotating outer rings (`currentColor`) framing a warm copper/amber inner containment ring and pulsing rotated square core (`var(--accent-warm, currentColor)`), wall-clock phased so reloads stay continuous.
- **Canonical assets:** `public/brand/` (`logo.svg`, `logo-on-dark-256.png`, `logo-motion.svg`, `logo.riv` twin target) and immutable `/.well-known/identity.json` (spec `1`, `use.default: "mark"`).
- **Motion tokens:** `--motion-rise` (`0.55s cubic-bezier(0.22, 1, 0.36, 1)`), `--motion-orbit` (`56s linear infinite`), `--motion-orbit-rev` (`40s linear infinite`), `--motion-hub-pulse` (`4.5s ease-in-out infinite`). All animations, smooth scrolling, and View Transitions respect `@media (prefers-reduced-motion: reduce)`.
- **Regenerate rasters:** `pnpm run brand:raster`.

## Anti-Patterns (Do Not Do)

- Do **not** use raw Tailwind palette utilities (`bg-slate-800`, `text-orange-500`, `text-teal-500`) in new markup; use semantic CSS tokens.
- Do **not** let warm copper overtake teal or act as primary button fills or body link colors.
- Do **not** move `.eyebrow` back into `@layer utilities` (Tailwind utility overrides would silently stop working).
- Do **not** nest bordered, shadowed cards inside another bordered card.
- Do **not** introduce a third corner radius outside `--radius-control` (`6px`) and `--radius-panel` (`14px`) (except `.anchor-panel` and pill dots/toggles).
- Do **not** introduce purple/blue glass gradients or generic Lucide icons inside glowing rounded squares as section illustrations.
- Do **not** drop hover-shifting font weight/padding on tabs or let tab switches resize outer frames (`DevHomeWorkbench` holds fixed `min-h-[340px] md:min-h-[360px]`).

## Evolving & Promoting This System

When promoting this preview onto `main` or adjusting tokens/roles:

1. Verify WCAG AA contrast on `--surface-primary`, `--surface-muted`, and `--surface-elevated` in **both** light and dark modes.
2. Update `src/styles/design-system.css`, `DESIGN.md`, and `public/.well-known/design-system.kdl` in the **same change** (and `src/app.css` only if the HSL bridge or Tailwind `@theme` mapping changes).
3. Test on a representative slice in both themes (`pnpm run build`, `pnpm run test:extensions`, `pnpm run news:diagrams:test -- --browser`, and `ui-check` across `mobile-web`, `ipad-web`, and `web`).
4. When promoted to `main`, remove `channel "preview"` from `public/.well-known/design-system.kdl` — pushing it triggers `.github/workflows/notify-docs-hub.yml` so dependent Antora hubs pick up the dual-accent tokens automatically.
