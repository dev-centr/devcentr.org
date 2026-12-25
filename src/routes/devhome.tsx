import { Meta, Title } from "@solidjs/meta";
import { For } from "solid-js";

import { DownloadCta } from "~/components/download-cta";
import { PageTrail } from "~/components/page-trail";
import { SiteFooter } from "~/components/site-footer";
import { DEVHOME_DOWNLOADS, DEVHOME_PORTABLE } from "~/lib/product-downloads";

type SuiteApp = {
  id: string;
  name: string;
  role: string;
  summary: string;
  href: string;
  logo: string;
  external?: boolean;
};

const featuredApps: SuiteApp[] = [
  {
    id: "vibrato",
    name: "Vibrato",
    role: "AI workspace",
    summary:
      "Standalone AI and vibe-coding workspace with Rules Editor, Chat Atlas search, agent task list, extensions catalog, and AI stack configuration.",
    href: "/vibrato",
    logo: "/apps/logos/vibrato.svg",
  },
  {
    id: "gent-mail",
    name: "Gent Mail",
    role: "Agent inbox",
    summary:
      "Local follow-up inbox, loopback HTML report server, and per-harness email routing bridge with optional managed subdomains.",
    href: "/gent-mail",
    logo: "/apps/logos/gent-mail.svg",
  },
  {
    id: "themed-svg-studio",
    name: "Themed SVG Studio",
    role: "Themed SVGs",
    summary:
      "Bind SVG fills and strokes to semantic light, dark, and host-controlled theme tokens without duplicating diagram assets.",
    href: "/themed-svg-studio",
    logo: "/apps/logos/themed-svg-studio.svg",
  },
  {
    id: "uniconfig",
    name: "UniConfig",
    role: "Config panel",
    summary:
      "Schema-driven settings panel for editing INI, YAML, TOML, KDL, SDL, and JSON config files that lack a native GUI.",
    href: "/ideas/uniconfig",
    logo: "/apps/logos/uniconfig.svg",
  },
];

const standaloneApps: SuiteApp[] = [
  {
    id: "projects",
    name: "Projects",
    role: "Workspace browser",
    summary:
      "Three-column repository and worktree browser with instant branch, remote, stack, and attached-tool analysis.",
    href: "https://github.com/dev-centr/projects",
    logo: "/apps/logos/projects.svg",
    external: true,
  },
  {
    id: "meditation",
    name: "Meditation",
    role: "Code editor",
    summary:
      "Fast native Windows code and text editor with copy-on-write buffers and viewport-first syntax highlighting.",
    href: "https://github.com/dev-centr/meditation",
    logo: "/apps/logos/meditation.svg",
    external: true,
  },
  {
    id: "font-browser",
    name: "Font Browser",
    role: "Typeface lab",
    summary:
      "Multi-warehouse font previewer and installer across OS fonts, Google Fonts, Nerd Fonts, and Fontshare.",
    href: "https://github.com/dev-centr/font-browser",
    logo: "/apps/logos/font-browser.svg",
    external: true,
  },
  {
    id: "chat-atlas",
    name: "Chat Atlas",
    role: "Chat search",
    summary:
      "Hybrid keyword (FTS5) and dense vector search across local AI coding harnesses and chat service exports.",
    href: "https://github.com/dev-centr/chat-atlas",
    logo: "/apps/logos/chat-atlas.svg",
    external: true,
  },
  {
    id: "rundock",
    name: "Rundock",
    role: "Server dock",
    summary:
      "One local dock for dev servers, static previews, GUI sessions, and background CLI runs.",
    href: "https://github.com/dev-centr/rundock",
    logo: "/apps/logos/rundock.svg",
    external: true,
  },
  {
    id: "pathman",
    name: "Pathman",
    role: "PATH editor",
    summary:
      "Inspect, reorder, and safely repair Windows PATH entries with overflow-shim protection.",
    href: "https://github.com/dev-centr/pathman",
    logo: "/apps/logos/pathman.svg",
    external: true,
  },
  {
    id: "library-toolbox",
    name: "Library Toolbox",
    role: "Package shelves",
    summary:
      "Desktop and CLI shelves for organizing and tracking local libraries and dependencies.",
    href: "https://github.com/dev-centr/library-toolbox",
    logo: "/apps/logos/library-toolbox.svg",
    external: true,
  },
  {
    id: "agent-rules-manager",
    name: "Agent Rules Manager",
    role: "Agent rules",
    summary:
      "Catalog, guard, compose, and sync layered agent instructions and skills across coding harnesses.",
    href: "https://github.com/dev-centr/agent-rules-manager",
    logo: "/apps/logos/agent-rules-manager.svg",
    external: true,
  },
  {
    id: "plush",
    name: "Plus Shell",
    role: "Structured shell",
    summary:
      "FreeCLI reference shell built in D for structured commands and predictable CLI workflows.",
    href: "https://github.com/FreeCLI/plush",
    logo: "/apps/logos/plush.svg",
    external: true,
  },
  {
    id: "pkgpublish",
    name: "PkgPublish",
    role: "Package publisher",
    summary:
      "Guided WinGet and Homebrew publication dashboard and scriptable --json release CLI.",
    href: "https://github.com/dev-centr/pkgpublish",
    logo: "/apps/logos/pkgpublish.svg",
    external: true,
  },
];

const coreAreas = [
  {
    n: "01",
    title: "Home Launcher",
    body: "Detects installed DevCentr apps on your machine automatically and offers one-click installation for missing companions via equivalence-rules-cli.",
  },
  {
    n: "02",
    title: "Tools & Helpers",
    body: "Inspect installed CLIs, browse the full equivalence-rules-cli catalog, and diagnose helper daemons from one unified dashboard.",
  },
  {
    n: "03",
    title: "Environments",
    body: "Configure WSL distros, language ecosystems like Flutter, and compatible host/target stacks powered by the same definitions as Stack Advisor.",
    href: "/stack-advisor",
    hrefLabel: "Open Stack Advisor",
  },
  {
    n: "04",
    title: "Storage Monitor",
    body: "Watch drive pressure across your code volume and clear stale build artifacts and caches before disk space blocks a build.",
  },
  {
    n: "05",
    title: "Shared Chrome & Theme Sync",
    body: "Frame-synced light/dark and accent preferences, launch overlays, UniConfig handoff, and standardized updates and diagnostics across every app.",
  },
] as const;

const SCHEMA_LD = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "DevHome",
  alternateName: "DevCentr Home",
  applicationCategory: "DeveloperApplication",
  operatingSystem: "Windows, macOS, Linux",
  url: "https://devcentr.org/devhome",
  downloadUrl: "https://github.com/dev-centr/devhome/releases/latest",
  description:
    "Flagship Development Orchestration Suite and desktop launcher for configuring developer machines, managing toolchains, monitoring storage, and launching standalone DevCentr apps.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
});

export default function DevHome() {
  return (
    <main>
      <Title>DevHome — DevCentr</Title>
      <Meta
        name="description"
        content="DevHome (DevCentr Home) is our flagship Development Orchestration Suite and desktop launcher for configuring developer machines, managing toolchains, monitoring storage, and launching standalone DevCentr apps."
      />
      <script type="application/ld+json">{SCHEMA_LD}</script>

      <section class="border-b border-border/60">
        <div class="mx-auto max-w-6xl px-6 pb-16 pt-6 md:px-10 md:pb-24 md:pt-8">
          <PageTrail crumbs={[{ label: "DevCentr", href: "/" }, { label: "DevHome" }]} />

          <div class="mt-8 flex items-start gap-5 md:gap-7">
            <img
              src="/apps/logos/devhome.svg"
              alt=""
              width="72"
              height="72"
              class="mt-1 size-14 shrink-0 rounded-[1.1rem] shadow-[0_12px_40px_-18px_hsl(var(--primary)/0.55)] md:size-[4.5rem]"
            />
            <div class="min-w-0">
              <p class="eyebrow text-primary">Development Orchestration Suite · DevCentr Home</p>
              <h1 class="mt-4 max-w-3xl font-display text-4xl font-semibold tracking-tight text-foreground md:text-6xl">
                DevHome
              </h1>
            </div>
          </div>

          <p class="mt-6 max-w-xl font-display text-xl font-medium leading-snug tracking-tight text-foreground/90 md:text-2xl">
            One calm launcher for everything around your code.
          </p>
          <p class="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-[1.05rem]">
            Configure developer machines, manage toolchains and environments, watch drive pressure, and
            launch every standalone DevCentr app from one place — including{" "}
            <a class="text-primary underline-offset-4 hover:underline" href="/vibrato">
              Vibrato
            </a>
            , our AI workspace.
          </p>

          <div class="mt-10">
            <DownloadCta
              label="Download DevHome"
              owner="dev-centr"
              repo="devhome"
              downloads={DEVHOME_DOWNLOADS}
              portables={DEVHOME_PORTABLE}
              anchor="download"
              trailing={
                <>
                  <a
                    href="https://docs.devcentr.org"
                    class="inline-flex h-11 items-center justify-center rounded-md border border-border/80 bg-background/40 px-6 font-mono text-xs font-medium caps tracking-[0.16em] text-foreground backdrop-blur-sm transition-colors hover:bg-accent hover:text-accent-foreground"
                  >
                    Read the docs
                  </a>
                  <a
                    href="https://github.com/dev-centr/devhome"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="inline-flex h-11 items-center justify-center rounded-md border border-border/80 bg-background/40 px-6 font-mono text-xs font-medium caps tracking-[0.16em] text-foreground backdrop-blur-sm transition-colors hover:bg-accent hover:text-accent-foreground"
                  >
                    Source on GitHub
                  </a>
                </>
              }
            />
            <p class="mt-4 font-mono text-xs text-muted-foreground">
              Windows (WinGet):{" "}
              <code class="rounded bg-foreground/[0.06] px-2 py-0.5 text-foreground">
                winget install DevCentr.DevHome
              </code>
            </p>
          </div>
        </div>
      </section>

      <section class="border-b border-border/60" aria-labelledby="suite-apps-heading">
        <div class="mx-auto max-w-6xl px-6 py-20 md:px-10 md:py-24">
          <p class="eyebrow">Suite apps</p>
          <h2 id="suite-apps-heading" class="mt-3 max-w-2xl font-display text-3xl font-semibold tracking-tight md:text-4xl">
            Built to launch together, shipped to stand alone
          </h2>
          <p class="mt-4 max-w-2xl text-muted-foreground">
            DevHome discovers installed DevCentr apps on your machine and installs missing ones on demand
            via <code class="rounded bg-foreground/[0.06] px-1.5 py-0.5 text-sm text-foreground">equivalence-rules-cli</code>.
            Every app carries its own dedicated icon and can run independently.
          </p>

          <div class="mt-12 grid gap-5 md:grid-cols-2">
            <For each={featuredApps}>
              {(app) => (
                <a
                  href={app.href}
                  class="group flex flex-col gap-4 rounded-xl border border-border/80 bg-card p-6 no-underline transition-colors hover:border-primary/50"
                >
                  <div class="flex items-start justify-between gap-4">
                    <div class="flex min-w-0 items-center gap-4">
                      <img
                        src={app.logo}
                        alt=""
                        width={48}
                        height={48}
                        class="size-12 shrink-0 rounded-xl object-contain"
                      />
                      <div class="min-w-0">
                        <h3 class="font-display text-xl font-semibold tracking-tight text-foreground group-hover:text-primary">
                          {app.name}
                        </h3>
                        <p class="mt-0.5 font-mono text-[11px] caps tracking-[0.16em] text-primary">
                          {app.role}
                        </p>
                      </div>
                    </div>
                    <span class="shrink-0 font-mono text-xs text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary">
                      →
                    </span>
                  </div>
                  <p class="text-sm leading-relaxed text-muted-foreground md:text-[0.95rem]">
                    {app.summary}
                  </p>
                </a>
              )}
            </For>
          </div>

          <div class="mt-14">
            <p class="eyebrow">Workspace &amp; developer apps</p>
            <ul class="mt-6 grid gap-x-8 gap-y-2 border-t border-border/70 sm:grid-cols-2 lg:grid-cols-2">
              <For each={standaloneApps}>
                {(app) => (
                  <li class="border-b border-border/60">
                    <a
                      href={app.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      class="group flex items-start gap-4 py-5 no-underline transition-colors"
                    >
                      <img
                        src={app.logo}
                        alt=""
                        width={48}
                        height={48}
                        class="size-12 shrink-0 rounded-xl object-contain"
                      />
                      <div class="min-w-0 flex-1">
                        <div class="flex items-baseline justify-between gap-3">
                          <span class="font-display text-lg font-semibold tracking-tight text-foreground group-hover:text-primary">
                            {app.name}
                          </span>
                          <span class="shrink-0 font-mono text-[10px] caps tracking-[0.16em] text-muted-foreground group-hover:text-primary">
                            {app.role} ↗
                          </span>
                        </div>
                        <p class="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                          {app.summary}
                        </p>
                      </div>
                    </a>
                  </li>
                )}
              </For>
            </ul>
          </div>
        </div>
      </section>

      <section aria-labelledby="core-areas-heading">
        <div class="mx-auto max-w-6xl px-6 py-20 md:px-10 md:py-28">
          <p class="eyebrow">Built into DevHome</p>
          <h2 id="core-areas-heading" class="mt-3 max-w-2xl font-display text-3xl font-semibold tracking-tight md:text-4xl">
            Core orchestration out of the box
          </h2>
          <p class="mt-4 max-w-2xl text-muted-foreground">
            The desktop shell handles discovery, environment diagnostics, and system storage while
            keeping specialized workflows in focused companion apps.
          </p>
          <ul class="mt-14 grid gap-10 md:grid-cols-2">
            <For each={coreAreas}>
              {(area) => (
                <li class="border-t border-border/70 pt-6">
                  <p class="font-mono text-[11px] caps tracking-[0.18em] text-primary">{area.n}</p>
                  <h3 class="mt-2 font-display text-xl font-semibold tracking-tight">{area.title}</h3>
                  <p class="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground md:text-base">
                    {area.body}
                  </p>
                  {"href" in area && area.href ? (
                    <a
                      href={area.href}
                      class="mt-3 inline-block font-mono text-[11px] caps tracking-[0.16em] text-primary underline-offset-4 hover:underline"
                    >
                      {area.hrefLabel} →
                    </a>
                  ) : null}
                </li>
              )}
            </For>
          </ul>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
