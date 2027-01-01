# Design system — devcentr.org (v0.2.1)

> **Source of truth & sync contract**
> - **CSS token & primitive contract:** [`src/styles/design-system.css`](src/styles/design-system.css) (framework-agnostic pure CSS, imported first by [`src/app.css`](src/app.css))
> - **Tailwind v4 / Kobalte bridge:** [`src/app.css`](src/app.css) (`@theme`, HSL legacy mappings, prose styles, elliptical theme reveal)
> - **Prose design system:** `DESIGN.md` (this file)
> - **Machine-readable export:** [`public/.well-known/design-system.kdl`](public/.well-known/design-system.kdl) — published at `https://devcentr.org/.well-known/design-system.kdl` and consumed automatically by Antora docs hubs (`@antora-supplemental/design-system`) and `antora-wiki` tenants
> - **Typeface lockfile:** [`.devcentr/fonts.kdl`](.devcentr/fonts.kdl)
> - **Desktop GUI separation:** Native desktop apps (DevHome, Vibrato, Gent Mail, etc.) follow `dev-centr/devcentr-ui/design.md` (`design.cmk`), not this web marketing spec.
>
> Keep `src/styles/design-system.css`, `DESIGN.md`, and `public/.well-known/design-system.kdl` in strict sync whenever tokens or roles change.
>
> Last edited: `2027-01-01`.

## Direction & Complexity Tier

- **Complexity tier:** **`minimal`** — 3-step cool steel neutral ramp + 2 ink levels + 2 border levels + **1 primary signal accent (Teal)**, zero decorative gradients, optional hero dot grid.
- **Voice:** Calm, architectural home base for developer craft. Cool steel neutrals, disciplined teal signals, geometric display and UI sans paired with monospace metadata and commands. Not cream-and-serif, not purple/blue glass, not broadsheet chrome.
- **Product framing:** Flagship suite is **DevHome** (`/devhome`), launching 14 focused standalone apps including **Vibrato** (`/vibrato`). Lab identity lives elsewhere.
- **Palette:** Cool steel neutrals with a single teal signal. Section labels, badges, and the brand mark stay in that same family.

## Color System & Functional Roles

### Core architectural tokens

| Token | Light | Dark | Role / allowed utility |
| --- | --- | --- | --- |
| `--surface-primary` | `#f6f8fa` | `#090d12` | Default page canvas, hero band, odd alternating section bands, base list rows inside workbench |
| `--surface-muted` | `#ebf0f4` | `#0f151d` | Even alternating section bands, footer band, subtle hover fill, nested code/preview wells |
| `--surface-elevated` | `#ffffff` | `#141c26` | Interactive panels, workbench shell, orbital telemetry bar, CTA secondary buttons, inputs, diagram card surfaces |
| `--text-primary` | `#0b131b` | `#ecf2f5` | Headings, body leads, active nav links, primary footer nav links, strong copy, interactive card titles |
| `--text-muted` | `#475566` | `#96a5b4` | Supporting prose, descriptions, metadata, dates, resting nav links, footer category headers, eyebrow defaults |
| `--accent` | `#0d7a6f` | `#2dd4bf` | **Primary signal:** CTA fills, active nav indicator, inline prose links, `:focus-visible` outline, card/input hover borders, orbital rings & active state, `Open →` action links, primary progress bars |
| `--accent-hover` | `#0a635a` | `#5eead4` | Hover/active variant of `--accent` |
| `--accent-ink` | `#ffffff` | `#061315` | Foreground ink sitting on solid `--accent` fills (WCAG AA contrast) |
| `--accent-soft` | `rgba(13, 122, 111, 0.08)` | `rgba(45, 212, 191, 0.11)` | Subtle tint fill for active tab rows, selected chips, and focus rings |
| `--border-subtle` | `rgba(11, 19, 27, 0.11)` | `rgba(236, 242, 245, 0.11)` | Section band dividers, hairline row rules, resting panel/card/input borders |
| `--border-strong` | `rgba(11, 19, 27, 0.22)` | `rgba(236, 242, 245, 0.22)` | Secondary button borders, mobile drawer edge, high-emphasis control frames, hover neutral borders |
| `--grid-dot` | `rgba(11, 19, 27, 0.08)` | `rgba(236, 242, 245, 0.08)` | 24px radial dot field used exclusively on `.architectural-grid` hero bands |

### What Teal owns vs. what stays neutral

- **Use `--accent` for:** interactive intent (primary CTAs, active nav underline, focus rings, links, filter toggles, hover borders), live product/diagram emphasis, and key metric highlights.
- **Keep neutral (`--text-primary` / `--text-muted` / `--surface-*`):** large display headings, body copy, section dividers, footer chrome, dense directory rows, and resting cards. Never flood an entire section background or hero canvas with teal or gradients.

### Diagram & Themed SVG bridge

Inline and runtime-injected `<themed-svg>` diagrams read `--diagram-*` and `--themed-svg-diagram-color-*` (plus `--themed-svg-openshell-diagram-color-*` and `--themed-svg-freecli-diagram-color-*`) defined in `src/styles/design-system.css`:

| Role | Light | Dark |
| --- | --- | --- |
| `--diagram-ink` / `--diagram-muted` | `#0b131b` / `#475566` | `#ecf2f5` / `#96a5b4` |
| `--diagram-surface` / `--diagram-card` | `#ffffff` / `#ebf0f4` | `#141c26` / `#0f151d` |
| `--diagram-border` / `--diagram-edge` | `#cfd7df` / `#5d6c7c` | `#2a3644` / `#7b8c9d` |
| `--diagram-accent` / `--diagram-accent-soft` | `#0d7a6f` / `#e2f2f0` | `#2dd4bf` / `#102a29` |
| `--themed-svg-diagram-color-status-warning` | `var(--surface-muted)` | `var(--surface-muted)` |
| `--themed-svg-diagram-color-status-warning-border` | `var(--text-muted)` | `var(--text-muted)` |
| `--themed-svg-diagram-color-status-danger` / `-border` | `rgba(185, 28, 28, 0.14)` / `#b91c1c` | `rgba(248, 113, 113, 0.2)` / `#f87171` |

### Legacy Tailwind / Kobalte HSL bridge

Components originally built against shadcn/Kobalte utility classes (`bg-background`, `text-muted-foreground`, `bg-primary`, `border-input`, etc., such as `/gent-mail`, `Button`, `Card`, `DownloadCta`, and `src/toolchain-advisor.css`) continue to resolve through HSL tokens in `src/app.css` mapped onto the same cool-steel + teal palette. **New pages and components must use the semantic `var(--surface-*)`, `var(--text-*)`, `var(--accent*)`, and `var(--border-*)` tokens directly.**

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
- **`.eyebrow`:** `11px` mono, weight `500`, tracking `0.18em`, `text-transform: var(--text-case)` (`uppercase`). Defined in `@layer components` so utility color classes can override `color: var(--text-muted)` cleanly.
- **Mobile form controls (`<input>`, `<select>`):** `16px` (`text-base`) below `xl:` (dropping to `text-sm` at `xl:`) to prevent iOS Safari auto-zoom.

### Letter-case rule

Source strings stay in **sentence case**. Uppercase styling comes exclusively from `--text-case: uppercase` via `.eyebrow` or `.caps`. Footer category headings stay in sentence case at `13px`, muted, never uppercase.

## Shape, Spacing & Surface Elevation

- **Radius scale:**
  - `--radius-button: 9999px` — buttons and CTA links (`Get DevHome`, hero CTAs, `DownloadCta`, copy buttons, filter chips, header/menu actions). Fully rounded / pill.
  - `--radius-control: 6px` — inputs, `<select>`, `CopyCommand` chrome, non-button chips, compact thumbnails, and in-window tabs on the homepage DevHome replica (that replica is a product demo with its own control chrome).
  - `--radius-panel: 14px` — workbench frame, showcase telemetry bar, suite cards, diagram containers, release-facts sheet.
  - Status capsules, icon `ModeToggle`, progress tracks, and tiny indicator dots stay pill/circle.
  - **Wabi-sabi anchor break (`.anchor-panel`):** `border-radius: var(--radius-panel) 6px var(--radius-panel) 10px` — reserved sparingly for distinct anchor panels (featured companions vs. ledger on `/`, release-facts `<aside>` on `/devhome`) to visually separate non-peer regions. Never apply it to uniform peer grids.
- **Spacing scale:** `--space-1` (`0.25rem`), `--space-2` (`0.5rem`), `--space-3` (`0.75rem`), `--space-4` (`1rem`), `--space-6` (`1.5rem`), `--space-8` (`2rem`), `--space-12` (`3rem`), `--space-16` (`4rem`), `--space-24` (`6rem`).
- **Container rhythm:** `mx-auto max-w-7xl px-4 sm:px-6 lg:px-10` (`--container-max: 80rem`). Standard band padding `py-16 md:py-24`.
- **Elevation:** Prefer **surface contrast + 1px `--border-subtle` hairlines** over drop shadows. Do not nest bordered cards inside bordered cards; separate peer lists with `divide-y divide-[var(--border-subtle)]`.

## Band Cadence & Page Archetypes

1. **Alternating bands:** Alternate adjacent full-width sections between `--surface-primary` and `--surface-muted`, separated by `border-b border-[var(--border-subtle)]`.
2. **Hero composition:** One calm asymmetric composition (eyebrow capsule, `<h1>`, supporting lead, primary/secondary CTA row, optional `CopyCommand`, paired with an interactive product visual or spec sheet). `.architectural-grid` belongs on hero bands only. No generic card grids in the hero.
3. **Show the product:** Replace decorative icon tiles with real UI replicas (`OrbitalShowcase`, `DevHomeWorkbench`, miniature tool preview wells, Vibrato module preview) styled on the exact same tokens.
4. **Page classes (`data-ui-check-page`):**
   - `marketing` — `/`, `/devhome`, `/vibrato`
   - `directory` — `/apps/*`, `/assets/*`, `/skills`, `/extensions`, catalog listings
   - `document` — `/news/[slug]`, `/blog/[slug]`
5. **Access path (`PageTrail`):** Section / Child / Current above the `<h1>` (`Home` omitted on `/`); topic tags sit below, never inside the trail.

## Navigation, Footer, Controls & Accessibility

- **Header (`SiteHeader`):** Sticky `top-0 z-40`, `h-14 lg:h-16`, `backdrop-blur-md`, `color-mix(in srgb, var(--surface-primary) 88%, transparent)`, hairline bottom border. Single-row mobile bar (Brand, `ModeToggle`, Hamburger drawer); `Get DevHome` button visible at `lg:` and links directly to `/devhome` so the hero stays at `scrollY = 0`. Active nav item shows a `2px` `--accent` bottom bar.
- **Theme toggle (`ModeToggle`):** Iconified sun/moon button in the header top-right (no dropdown, no "System" option; OS `prefers-color-scheme` changes clear any manual override via `ThemeSystemSync`). Switches via elliptical View Transition reveal (`src/lib/theme-reveal.ts`) anchored to button center.
- **Footer (`SiteFooter`):** Cloudflare-style hierarchy on `--surface-muted` — muted sentence-case `13px` category headings, prominent `0.95rem` `--text-primary` links with **no resting underline** (underline + `--accent` shift on `:hover` / `:focus-visible`), one entry point per partner org under `Related` (never listing `devcentr.org`). Inline prose links remain underlined.
- **Controls:** Minimum touch target `min-h-10` / `h-11` for primary interactive controls; `CopyCommand` keeps truncate + accessible `aria-live="polite"` confirmation; `DownloadCta` keeps `appearance-none` `<select>` with optically centered chevron SVG and honest `aria-disabled` hints.
- **Focus:** Global `2px solid var(--accent)` with `outline-offset: 2px` on `:focus-visible`.

## Brand Mark & Motion

- **Orbiting center-of-gravity mark:** Dashed counter-rotating rings + inner ring + rotated pulsing square hub (`src/components/logo-mark.tsx`, wall-clock phased so reloads stay continuous).
- **Canonical assets:** `public/brand/` (`logo.svg`, `logo-on-dark-256.png`, `logo-motion.svg`, `logo.riv` twin target) and immutable `/.well-known/identity.json` (spec `1`, `use.default: "mark"`).
- **Motion tokens:** `--motion-rise` (`0.55s cubic-bezier(0.22, 1, 0.36, 1)`), `--motion-orbit` (`56s linear infinite`), `--motion-orbit-rev` (`40s linear infinite`), `--motion-hub-pulse` (`4.5s ease-in-out infinite`). All animations, smooth scrolling, and View Transitions respect `@media (prefers-reduced-motion: reduce)`.
- **Regenerate rasters:** `pnpm run brand:raster`.

## Anti-Patterns (Do Not Do)

- Do **not** use raw Tailwind palette utilities (`bg-slate-800`, `text-gray-500`, `text-teal-500`) in new markup; use semantic CSS tokens.
- Do **not** nest bordered, shadowed cards inside another bordered card.
- Do **not** introduce extra corner radii outside `--radius-button` (`9999px`), `--radius-control` (`6px`), and `--radius-panel` (`14px`) (except `.anchor-panel` and pill dots/toggles).
- Do **not** give buttons the old `6px` control radius; buttons stay fully rounded.
- Do **not** introduce purple/blue glass gradients or generic Lucide icons inside glowing rounded squares as section illustrations.
- Do **not** drop hover-shifting font weight/padding on tabs or let tab switches resize outer frames (`DevHomeWorkbench` holds fixed `min-h-[340px] md:min-h-[360px]`).
- Do **not** forget to check `ui-check` in both light and dark modes after visual edits.

## Evolving This System

When adding a token, promoting the complexity tier (e.g., `minimal` -> `editorial`), or adjusting contrast/roles:

1. Verify WCAG AA contrast on `--surface-primary`, `--surface-muted`, and `--surface-elevated` in **both** light and dark modes.
2. Update `src/styles/design-system.css`, `DESIGN.md`, and `public/.well-known/design-system.kdl` in the **same change** (and `src/app.css` only if the HSL bridge or Tailwind `@theme` mapping changes).
3. Test on a representative slice in both themes (`pnpm run build`, `pnpm run test:extensions`, `pnpm run news:diagrams:test -- --browser`, and `ui-check` across `mobile-web`, `ipad-web`, and `web`).
4. Note that pushing `public/.well-known/design-system.kdl` triggers `.github/workflows/notify-docs-hub.yml` so dependent Antora hubs pick up token changes automatically.
