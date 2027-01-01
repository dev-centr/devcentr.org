import { Meta, Title } from "@solidjs/meta";
import { For, createSignal } from "solid-js";

import { CopyCommand } from "~/components/copy-command";
import { DownloadCta } from "~/components/download-cta";
import { PageTrail } from "~/components/page-trail";
import { SiteFooter } from "~/components/site-footer";
import { ToolchainArchitectureDiagram } from "~/components/toolchain-architecture-diagram";
import { DEVHOME_DOWNLOADS, DEVHOME_PORTABLE } from "~/lib/product-downloads";
import {
  DEVHOME_APP,
  SUITE_APPS,
  SUITE_CATEGORIES,
  type SuiteCategory,
} from "~/lib/suite-apps";

const coreAreas = [
  {
    n: "01",
    title: "Home Launcher",
    body: "Detects installed DevCentr apps on your machine automatically and installs missing companions on demand via equivalence-rules-cli.",
  },
  {
    n: "02",
    title: "Tools & Helpers",
    body: "Inspect installed CLIs, browse the full equivalence-rules-cli catalog, and diagnose helper daemons from one unified dashboard.",
  },
  {
    n: "03",
    title: "Environments",
    body: "Configure WSL distros, language ecosystems like Flutter, and compatible host/target stacks powered by Stack Advisor definitions.",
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
    title: "Dependency Status Graph",
    body: "See when a library or package update makes downstream repositories outdated or broken, follow alerts straight to the affected node, and audit every change in the Activity Log.",
  },
  {
    n: "06",
    title: "Shared Chrome & Theme Sync",
    body: "Frame-synced light/dark and accent preferences, launch overlays, UniConfig handoff, and standardized updates and diagnostics.",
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
    "Flagship Development Orchestration Suite and desktop launcher for configuring developer machines, managing toolchains, tracking cross-repo dependency health, monitoring storage, and launching standalone DevCentr apps.",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
});

export default function DevHome() {
  const [filter, setFilter] = createSignal<SuiteCategory | "all">("all");

  const filteredApps = () =>
    filter() === "all" ? SUITE_APPS : SUITE_APPS.filter((a) => a.category === filter());

  const countFor = (cat: SuiteCategory | "all") =>
    cat === "all" ? SUITE_APPS.length : SUITE_APPS.filter((a) => a.category === cat).length;

  return (
    <main data-ui-check-page="marketing">
      <Title>DevHome — DevCentr</Title>
      <Meta
        name="description"
        content="DevHome is our flagship Development Orchestration Suite and desktop launcher for configuring developer machines, managing toolchains, tracking cross-repo dependency health, monitoring storage, and launching standalone DevCentr apps."
      />
      <script type="application/ld+json">{SCHEMA_LD}</script>

      {/* Hero */}
      <section class="architectural-grid border-b border-[var(--border-subtle)] bg-[var(--surface-primary)]">
        <div class="mx-auto max-w-7xl px-4 pb-16 pt-6 sm:px-6 md:pb-24 md:pt-8 lg:px-10">
          <PageTrail crumbs={[{ label: "DevCentr", href: "/" }, { label: "DevHome" }]} />

          <div class="mt-8 grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
            <div>
              <div class="flex items-start gap-4 sm:gap-5">
                <img
                  src={DEVHOME_APP.logo}
                  alt=""
                  width="64"
                  height="64"
                  class="mt-1 size-14 shrink-0 rounded-[var(--radius-panel)] object-contain sm:size-16"
                />
                <div class="min-w-0">
                  <p class="eyebrow text-[var(--accent)]">
                    Development Orchestration Suite
                  </p>
                  <h1 class="mt-2 font-display text-4xl font-semibold tracking-[-0.035em] text-[var(--text-primary)] sm:text-6xl">
                    DevHome
                  </h1>
                </div>
              </div>

              <p class="mt-6 max-w-xl font-display text-xl font-medium leading-snug tracking-tight text-[var(--text-primary)] sm:text-2xl">
                One calm launcher for everything around your code.
              </p>
              <p class="mt-3 max-w-2xl text-base leading-relaxed text-[var(--text-muted)]">
                Configure developer machines, manage toolchains and environments, watch
                cross-repo dependency health and drive pressure, and launch every standalone
                DevCentr app from one place—including{" "}
                <a
                  class="font-medium text-[var(--accent)] underline underline-offset-4"
                  href="/vibrato"
                >
                  Vibrato
                </a>
                , our AI workspace.
              </p>

              <div class="mt-8">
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
                        target="_blank"
                        rel="noopener noreferrer"
                        class="inline-flex h-11 items-center justify-center rounded-[var(--radius-button)] border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-5 text-sm font-medium text-[var(--text-primary)] no-underline transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                      >
                        Docs ↗
                      </a>
                      <a
                        href="https://github.com/dev-centr/devhome"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="inline-flex h-11 items-center justify-center rounded-[var(--radius-button)] border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-5 text-sm font-medium text-[var(--text-primary)] no-underline transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                      >
                        GitHub ↗
                      </a>
                    </>
                  }
                />
                <div class="mt-5">
                  <CopyCommand
                    command="winget install DevCentr.DevHome"
                    label="Copy WinGet command for DevHome"
                    note="Pending approval by Microsoft"
                  />
                </div>
              </div>
            </div>

            {/* Technical spec sheet panel */}
            <aside class="anchor-panel border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-6">
              <p class="eyebrow">Release facts</p>
              <dl class="mt-5 divide-y divide-[var(--border-subtle)] text-sm">
                <div class="flex items-baseline justify-between gap-4 py-3">
                  <dt class="text-[var(--text-muted)]">Current release</dt>
                  <dd class="font-mono font-medium text-[var(--text-primary)]">v0.7.0</dd>
                </div>
                <div class="flex items-baseline justify-between gap-4 py-3">
                  <dt class="text-[var(--text-muted)]">WinGet ID</dt>
                  <dd class="font-mono text-xs text-[var(--text-primary)]">DevCentr.DevHome</dd>
                </div>
                <div class="flex items-baseline justify-between gap-4 py-3">
                  <dt class="text-[var(--text-muted)]">Companion apps</dt>
                  <dd class="font-mono font-medium text-[var(--text-primary)]">14 standalone</dd>
                </div>
                <div class="flex items-baseline justify-between gap-4 py-3">
                  <dt class="text-[var(--text-muted)]">Installer</dt>
                  <dd class="text-right text-[var(--text-primary)]">NSIS setup · portable zip</dd>
                </div>
                <div class="flex items-baseline justify-between gap-4 py-3">
                  <dt class="text-[var(--text-muted)]">License</dt>
                  <dd class="font-mono text-xs text-[var(--text-primary)]">CSL-1.0-BCI</dd>
                </div>
              </dl>
            </aside>
          </div>
        </div>
      </section>

      {/* Filterable 14 sub-apps showcase */}
      <section
        id="suite"
        class="scroll-mt-20 border-b border-[var(--border-subtle)] bg-[var(--surface-muted)]"
        aria-labelledby="suite-apps-heading"
      >
        <div class="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-10">
          <div class="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div class="max-w-2xl">
              <p class="eyebrow">Suite apps</p>
              <h2
                id="suite-apps-heading"
                class="mt-3 font-display text-3xl font-semibold tracking-[-0.03em] text-[var(--text-primary)] md:text-4xl"
              >
                Built to launch together, shipped to stand alone
              </h2>
              <p class="mt-3 text-sm leading-relaxed text-[var(--text-muted)] md:text-base">
                Every app carries its own authentic project icon and installs independently via{" "}
                <code class="rounded bg-[var(--surface-elevated)] px-1.5 py-0.5 font-mono text-xs text-[var(--text-primary)]">
                  equivalence-rules-cli
                </code>
                .
              </p>
            </div>

            <div class="flex flex-wrap gap-2" role="group" aria-label="Filter suite apps">
              <For each={SUITE_CATEGORIES}>
                {(cat) => {
                  const active = () => filter() === cat.id;
                  return (
                    <button
                      type="button"
                      aria-pressed={active()}
                      onClick={() => setFilter(cat.id)}
                      class={`inline-flex min-h-9 items-center rounded-[var(--radius-button)] border px-3 text-xs font-medium transition-colors ${
                        active()
                          ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)]"
                          : "border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--text-primary)] hover:border-[var(--accent)]"
                      }`}
                    >
                      {cat.label}
                      <span class="ml-1.5 font-mono text-[10px] opacity-80">
                        {countFor(cat.id)}
                      </span>
                    </button>
                  );
                }}
              </For>
            </div>
          </div>

          <div class="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <For each={filteredApps()}>
              {(app) => (
                <a
                  href={app.href}
                  target={app.external ? "_blank" : undefined}
                  rel={app.external ? "noopener noreferrer" : undefined}
                  class={`group flex flex-col justify-between gap-4 rounded-[var(--radius-panel)] border p-6 no-underline transition-colors ${
                    app.featured
                      ? "border-[var(--border-strong)] bg-[var(--surface-elevated)] hover:border-[var(--accent)]"
                      : "border-[var(--border-subtle)] bg-[var(--surface-primary)] hover:border-[var(--accent)]"
                  }`}
                >
                  <div class="flex items-start gap-4">
                    <img
                      src={app.logo}
                      alt=""
                      width={48}
                      height={48}
                      class="size-12 shrink-0 rounded-[10px] object-contain"
                    />
                    <div class="min-w-0 flex-1">
                      <h3 class="font-display text-lg font-semibold tracking-tight text-[var(--text-primary)] group-hover:text-[var(--accent)]">
                        {app.name}
                      </h3>
                      <p class="mt-0.5 font-mono text-[11px] text-[var(--text-muted)]">
                        {app.role}
                      </p>
                    </div>
                  </div>
                  <p class="text-sm leading-relaxed text-[var(--text-muted)]">{app.summary}</p>
                  <div class="flex items-center justify-between border-t border-[var(--border-subtle)] pt-3 text-xs">
                    <span class="font-mono text-[var(--text-muted)]">
                      {app.featured ? "Guide & details" : "Source repository"}
                    </span>
                    <span class="font-mono font-medium text-[var(--accent)]">
                      {app.external ? "GitHub ↗" : "Open →"}
                    </span>
                  </div>
                </a>
              )}
            </For>
          </div>
        </div>
      </section>

      {/* Core built-in areas */}
      <section class="bg-[var(--surface-primary)]" aria-labelledby="core-areas-heading">
        <div class="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-10">
          <p class="eyebrow">Built into DevHome</p>
          <h2
            id="core-areas-heading"
            class="mt-3 max-w-2xl font-display text-3xl font-semibold tracking-[-0.03em] text-[var(--text-primary)] md:text-4xl"
          >
            Core orchestration out of the box
          </h2>
          <ol class="mt-12 grid gap-x-10 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
            <For each={coreAreas}>
              {(area) => (
                <li class="border-t border-[var(--border-subtle)] pt-5">
                  <p class="font-mono text-xs font-medium text-[var(--accent)]">{area.n}</p>
                  <h3 class="mt-2 font-display text-xl font-semibold tracking-tight text-[var(--text-primary)]">
                    {area.title}
                  </h3>
                  <p class="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">{area.body}</p>
                  {"href" in area && area.href ? (
                    <a
                      href={area.href}
                      class="mt-3 inline-block font-mono text-xs font-medium text-[var(--accent)] no-underline hover:underline"
                    >
                      {area.hrefLabel} →
                    </a>
                  ) : null}
                </li>
              )}
            </For>
          </ol>
        </div>
      </section>

      <section class="border-t border-[var(--border-subtle)] bg-[var(--surface-muted)]" aria-labelledby="toolchain-architecture-heading">
        <div class="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 md:py-20 lg:grid-cols-[0.88fr_1.12fr] lg:px-10">
          <div>
            <p class="eyebrow">How toolchains should work</p>
            <h2
              id="toolchain-architecture-heading"
              class="mt-3 font-display text-3xl font-semibold tracking-[-0.03em] text-[var(--text-primary)] md:text-4xl"
            >
              One official entrypoint per language
            </h2>
            <p class="mt-4 text-base leading-relaxed text-[var(--text-muted)]">
              DevHome expects each language’s official command to resolve the project pin, install
              the runtime if it is missing, and leave the machine default alone.
            </p>
          </div>
          <div class="rounded-[var(--radius-panel)] border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-4 sm:p-6">
            <ToolchainArchitectureDiagram />
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
