# Site generation prompt for devcentr.org

Vision and content for the official **DevCentr** organization landing page.

## Context

- **Domain:** https://devcentr.org (org home for developers—not a lab public identity)
- **Hosting:** GitHub Pages (static SolidStart build; custom domain)
- **Organization:** DevCentr / Dev-Centr
- **Identity:** Cultural resource for developers—with a flagship Development Orchestration Suite (not “just a tool”)
- **Product:** DevCentr Vibrato at https://devcentr.org/vibrato — DOS (`/orchestrator` redirects)
- **Mission:** A development path—become a better developer, from 0 to pro
- **Lab identity:** Lives elsewhere (separate surface), Google-Labs style—not this site’s public title or hero

## Naming stance

- **Umbrella (product):** Development Orchestration Suite (DOS), branded DevCentr Vibrato, canonical at `/vibrato`
- **DevOps:** One **facet** of the flagship suite—list it in body pillars; allude in literature; do not brand the org hero as “DevOps GUI”
- **“Dev OS”:** Optional light mention in body copy for mental association only—never the hero headline

## Design (do not regress)

- Cool steel neutrals + teal signal — **not** cream/serif/terracotta, **not** purple glass, **not** broadsheet rules
- Brand-first hero: wordmark **DevCentr** is the hero signal; one headline; one supporting sentence; CTA group; full-bleed orbital visual
- No cards in the hero; cards only for real interactions
- Fonts: Space Grotesk (body, headings, and buttons) + Source Code Pro (nav and meta). Org teal, not the old app rose.
- Motion: orbit / reverse orbit / hub pulse
- Theme: light/dark with system sync; circular clip from exact center of the mode toggle (`theme-reveal`). State A = load / OS scheme change. A→B: easeOutSine expand; B→A: easeOutSine contract edge→button (forward keyframes, not animation-direction: reverse). No blend modes, masks, or dual overlays.
- Brand marks: web `LogoMark` uses `currentColor`; print/designer canonical colors in `public/brand/logo.svg` / `logo-canonical.svg`

## Messaging funnel

1. **org hero (path + outcome):** eyebrow “Developer ecosystem and support”; H1 **DevCentr**; slogan “From first setup to full command.”; body is the writing, catalogs, and support, and points at DevCentr Vibrato — **no DevOps or Dev OS in the hero**; primary CTA “Download” → `/vibrato`
2. **org body:** Four practical ideas including DevOps; light Dev OS association in section lead if useful
3. **Vibrato page:** `/vibrato` — eyebrow “Development Orchestration Suite”, title DevCentr Vibrato, “Stop managing tools. Orchestrate ecosystems.” Capabilities stay in the two-column list; product mark and scroll-tilt screenshot below the hero.
4. **Quiet claims:** Footer / details only when needed—not competing with the path/outcome hero

## Content pillars

1. Ecosystem Management — treat shells, toolchains, and environments as versioned project assets
2. Visual DevEx — see dependencies, environments, and structure without opaque folder archaeology
3. AI Synergy — shared grounded project context for humans and AI where the work happens
4. DevOps — one facet of the suite (CI/CD, infra, traditional ops)

## Links

- https://devcentr.org/vibrato — flagship product
- https://docs.devcentr.org — docs
- /stack-advisor — stack decision (legacy `/toolchain-browser` and `/toolchain-advisor` redirect)
- https://github.com/dev-centr — org
