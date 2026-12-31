import { Meta, Title } from "@solidjs/meta";
import { For } from "solid-js";

import { CopyCommand } from "~/components/copy-command";
import { DevHomeWorkbench } from "~/components/devhome-workbench";
import { OrbitalShowcase } from "~/components/orbital-showcase";
import { SiteFooter } from "~/components/site-footer";
import { ToolchainArchitectureDiagram } from "~/components/toolchain-architecture-diagram";
import { getPosts as getBlogPosts } from "~/lib/blog";
import { getChangelogEntries } from "~/lib/changelog";
import { getPosts as getNewsPosts } from "~/lib/news";
import { FEATURED_SUITE_APPS, STANDALONE_SUITE_APPS } from "~/lib/suite-apps";

const ecosystemTools = [
  {
    id: "stack-advisor",
    eyebrow: "Decide",
    title: "Stack Advisor",
    summary:
      "Pick a compatible host, target, language, and toolchain stack using the same KDL definitions that power DevHome.",
    href: "/stack-advisor",
    cta: "Launch advisor",
    preview: (
      <div class="flex flex-wrap gap-1.5 font-mono text-[11px]">
        <span class="rounded-[var(--radius-control)] border border-[var(--accent)] bg-[var(--accent-soft)] px-2 py-1 text-[var(--accent)]">
          windows-x64
        </span>
        <span class="rounded-[var(--radius-control)] border border-[var(--border-subtle)] bg-[var(--surface-primary)] px-2 py-1 text-[var(--text-primary)]">
          native
        </span>
        <span class="rounded-[var(--radius-control)] border border-[var(--border-subtle)] bg-[var(--surface-primary)] px-2 py-1 text-[var(--text-primary)]">
          dlang
        </span>
        <span class="rounded-[var(--radius-control)] border border-[var(--accent-warm-border)] bg-[var(--accent-warm-soft)] px-2 py-1 text-[var(--accent-warm)]">
          ldc2
        </span>
      </div>
    ),
  },
  {
    id: "skills",
    eyebrow: "Automate",
    title: "Agent Skills & Bootstrap",
    summary:
      "Browse portable agent skills, org templates, and bootstrap profiles ready for Cursor, Antigravity, Claude, and Codex.",
    href: "/skills",
    cta: "Browse skills",
    preview: (
      <div class="space-y-1.5 font-mono text-[11px] text-[var(--text-muted)]">
        <div class="flex items-center justify-between border-b border-[var(--border-subtle)] pb-1">
          <span class="text-[var(--text-primary)]">bootstrap-org</span>
          <span class="text-[var(--accent-warm)]">9 profiles</span>
        </div>
        <div class="flex items-center justify-between">
          <span class="text-[var(--text-primary)]">view-conformance</span>
          <span>ui-check</span>
        </div>
      </div>
    ),
  },
  {
    id: "extensions",
    eyebrow: "Extend",
    title: "Extensions Store",
    summary:
      "Search rules templates and extensions for Vibrato (inside DevHome) without leaving the browser.",
    href: "/extensions?type=rules-template",
    cta: "Open store",
    preview: (
      <div class="space-y-1.5 font-mono text-[11px] text-[var(--text-muted)]">
        <div class="flex items-center justify-between border-b border-[var(--border-subtle)] pb-1">
          <span class="text-[var(--text-primary)]">type:rules-template</span>
          <span class="text-[var(--accent)]">install link</span>
        </div>
        <div class="flex items-center justify-between">
          <span class="text-[var(--accent-warm)]">source-pinned</span>
          <span>upstream git</span>
        </div>
      </div>
    ),
  },
];

export default function Home() {
  const latestPosts = [
    ...getNewsPosts().map((p) => ({ ...p, kind: "News" as const, href: `/news/${p.slug}` })),
    ...getBlogPosts().map((p) => ({ ...p, kind: "Essay" as const, href: `/blog/${p.slug}` })),
  ]
    .sort((a, b) => String(b.date).localeCompare(String(a.date)))
    .slice(0, 4);

  const recentChanges = getChangelogEntries().slice(0, 5);

  return (
    <main data-ui-check-page="marketing">
      <Title>DevCentr — Own your whole developer machine</Title>
      <Meta
        name="description"
        content="Calm desktop orchestration, open standards, and honest toolchains from first setup to full command. Home of DevHome and its 14 standalone developer apps."
      />

      {/* Band 1: Asymmetric split hero + evolved interactive Orbital Showcase */}
      <section class="architectural-grid border-b border-[var(--border-subtle)] bg-[var(--surface-primary)]">
        <div class="mx-auto grid max-w-7xl items-center gap-12 px-4 py-12 sm:px-6 md:py-16 lg:grid-cols-[1.12fr_0.88fr] lg:gap-10 lg:px-10 lg:py-20">
          <div class="flex flex-col items-start">
            <p class="rise eyebrow inline-flex items-center gap-2 rounded-full border border-[var(--accent-warm-border)] bg-[var(--surface-elevated)] px-3 py-1 text-[var(--text-primary)]">
              <span class="size-1.5 rounded-full bg-[var(--accent-warm)]" aria-hidden="true" />
              DevHome v0.7 · Open developer ecosystem
            </p>

            <h1 class="rise rise-delay-1 mt-6 max-w-2xl font-display text-[clamp(2.6rem,6vw,4.6rem)] font-semibold leading-[0.98] tracking-[-0.035em] text-[var(--text-primary)]">
              Own your whole developer machine.
            </h1>

            <p class="rise rise-delay-2 mt-6 max-w-xl text-base leading-relaxed text-[var(--text-muted)] sm:text-[1.08rem]">
              Tools, open standards, and practical guidance so you stop fighting broken
              environments. Anchored by{" "}
              <a
                href="/devhome"
                class="font-medium text-[var(--text-primary)] underline decoration-[var(--accent)] underline-offset-4 hover:text-[var(--accent)]"
              >
                DevHome
              </a>
              —our Development Orchestration Suite that launches 14 focused standalone apps,
              including{" "}
              <a
                href="/vibrato"
                class="font-medium text-[var(--text-primary)] underline decoration-[var(--accent)] underline-offset-4 hover:text-[var(--accent)]"
              >
                Vibrato
              </a>
              .
            </p>

            <div class="rise rise-delay-3 mt-8 flex flex-wrap items-center gap-3">
              <a
                href="/devhome"
                class="inline-flex h-11 items-center justify-center rounded-[var(--radius-control)] bg-[var(--accent)] px-6 text-sm font-semibold text-[var(--accent-ink)] no-underline transition-opacity hover:opacity-90"
              >
                DevHome
              </a>
              <a
                href="/devhome#suite"
                class="inline-flex h-11 items-center justify-center rounded-[var(--radius-control)] border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-5 text-sm font-semibold text-[var(--text-primary)] no-underline transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                Explore 14 apps
              </a>
            </div>

            <div class="rise rise-delay-3 mt-6 max-w-full">
              <CopyCommand
                command="winget install DevCentr.DevHome"
                label="Copy WinGet install command for DevHome"
                note="Pending approval by Microsoft"
              />
            </div>
          </div>

          <div class="rise rise-delay-2">
            <OrbitalShowcase />
          </div>
        </div>
      </section>

      {/* Band 2: Interactive DevHome desktop UI replica */}
      <section class="border-b border-[var(--border-subtle)] bg-[var(--surface-muted)]">
        <div class="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-10">
          <div class="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div class="max-w-2xl">
              <p class="eyebrow text-[var(--accent-warm)]">Inside DevHome</p>
              <h2 class="mt-3 font-display text-3xl font-semibold tracking-[-0.03em] text-[var(--text-primary)] md:text-4xl">
                A calm command surface for everything around your code
              </h2>
            </div>
            <p class="max-w-sm text-sm leading-relaxed text-[var(--text-muted)]">
              Switch views below to see how DevHome separates machine orchestration from
              standalone companions like Vibrato.
            </p>
          </div>
          <DevHomeWorkbench />
        </div>
      </section>

      {/* Band 3: Asymmetric wabi-sabi suite directory (featured internal vs standalone ledger) */}
      <section class="border-b border-[var(--border-subtle)] bg-[var(--surface-primary)]">
        <div class="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-10">
          <div class="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div class="max-w-2xl">
              <p class="eyebrow text-[var(--accent-warm)]">The suite</p>
              <h2 class="mt-3 font-display text-3xl font-semibold tracking-[-0.03em] text-[var(--text-primary)] md:text-4xl">
                Fourteen focused apps. One shared standard.
              </h2>
            </div>
            <a
              href="/devhome#suite"
              class="shrink-0 font-mono text-xs font-medium text-[var(--accent)] no-underline hover:underline"
            >
              Filter full suite →
            </a>
          </div>

          <div class="mt-12 grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
            {/* Left: Featured companion apps with dedicated site pages (wabi-sabi anchor panel) */}
            <div class="anchor-panel border border-[var(--border-subtle)] border-t-2 border-t-[var(--accent-warm)] bg-[var(--surface-elevated)] p-6 sm:p-8">
              <p class="mb-6 text-[13px] font-medium text-[var(--text-muted)]">
                Featured companions with guides &amp; product pages
              </p>
              <div class="divide-y divide-[var(--border-subtle)]">
                <For each={FEATURED_SUITE_APPS}>
                  {(app) => (
                    <a
                      href={app.href}
                      class="group flex items-start gap-4 py-5 no-underline first:pt-0 last:pb-0"
                    >
                      <img
                        src={app.logo}
                        alt=""
                        width={44}
                        height={44}
                        class="mt-0.5 size-11 shrink-0 rounded-[9px] object-contain"
                      />
                      <div class="min-w-0 flex-1">
                        <div class="flex items-baseline justify-between gap-3">
                          <h3 class="font-display text-lg font-semibold tracking-tight text-[var(--text-primary)] group-hover:text-[var(--accent)]">
                            {app.name}
                          </h3>
                          <span class="shrink-0 font-mono text-[11px] text-[var(--accent)]">
                            {app.role} →
                          </span>
                        </div>
                        <p class="mt-1 text-sm leading-relaxed text-[var(--text-muted)]">
                          {app.summary}
                        </p>
                      </div>
                    </a>
                  )}
                </For>
              </div>
            </div>

            {/* Right: Dense architectural ledger for the 10 standalone GitHub apps */}
            <div>
              <p class="mb-4 text-[13px] font-medium text-[var(--text-muted)]">
                Standalone workspace &amp; toolchain repositories
              </p>
              <ul class="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
                <For each={STANDALONE_SUITE_APPS}>
                  {(app) => (
                    <li>
                      <a
                        href={app.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        class="group flex items-center gap-3.5 py-3.5 no-underline transition-colors hover:bg-[var(--surface-muted)] sm:px-2"
                      >
                        <img
                          src={app.logo}
                          alt=""
                          width={30}
                          height={30}
                          class="size-[30px] shrink-0 rounded-[6px] object-contain"
                        />
                        <div class="min-w-0 flex-1">
                          <span class="font-display text-[0.98rem] font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent)]">
                            {app.name}
                          </span>
                          <span class="ml-2 font-mono text-[11px] text-[var(--text-muted)]">
                            {app.role}
                          </span>
                        </div>
                        <span class="shrink-0 font-mono text-xs text-[var(--text-muted)] group-hover:text-[var(--accent)]">
                          ↗
                        </span>
                      </a>
                    </li>
                  )}
                </For>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Band 4: Ecosystem web tools with product-shaped miniature previews */}
      <section class="border-b border-[var(--border-subtle)] bg-[var(--surface-muted)]">
        <div class="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-10">
          <div class="max-w-2xl">
            <p class="eyebrow text-[var(--accent-warm)]">Web tools &amp; automation</p>
            <h2 class="mt-3 font-display text-3xl font-semibold tracking-[-0.03em] text-[var(--text-primary)] md:text-4xl">
              Try the ecosystem right in the browser
            </h2>
          </div>

          <div class="mt-10 grid gap-6 md:grid-cols-3">
            <For each={ecosystemTools}>
              {(tool) => (
                <a
                  href={tool.href}
                  class="group flex flex-col justify-between gap-6 rounded-[var(--radius-panel)] border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-6 no-underline transition-colors hover:border-[var(--accent)]"
                >
                  <div>
                    <p class="eyebrow text-[var(--accent-warm)]">{tool.eyebrow}</p>
                    <h3 class="mt-2 font-display text-xl font-semibold tracking-tight text-[var(--text-primary)] group-hover:text-[var(--accent)]">
                      {tool.title}
                    </h3>
                    <p class="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                      {tool.summary}
                    </p>
                  </div>
                  <div class="space-y-4">
                    <div class="rounded-[var(--radius-control)] border border-[var(--border-subtle)] bg-[var(--surface-muted)] p-3">
                      {tool.preview}
                    </div>
                    <span class="inline-block font-mono text-xs font-medium text-[var(--accent)] group-hover:underline">
                      {tool.cta} →
                    </span>
                  </div>
                </a>
              )}
            </For>
          </div>
        </div>
      </section>

      {/* Band 5: Engineering thesis + canonical themed-svg diagram */}
      <section class="border-b border-[var(--border-subtle)] bg-[var(--surface-primary)]">
        <div class="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-[0.88fr_1.12fr] lg:px-10">
          <div>
            <p class="eyebrow text-[var(--accent-warm)]">How toolchains should work</p>
            <h2 class="mt-3 font-display text-3xl font-semibold tracking-[-0.03em] text-[var(--text-primary)] md:text-4xl">
              Stop juggling version managers
            </h2>
            <p class="mt-4 text-base leading-relaxed text-[var(--text-muted)]">
              Every language shouldn’t force you to install a separate third-party shim just to
              switch between repos. When you run a language’s official command inside a project,
              it should resolve that project’s pin, fetch the runtime if missing, and leave your
              global default untouched.
            </p>
            <div class="mt-7 flex flex-col gap-2 text-sm">
              <a
                class="font-medium text-[var(--accent)] underline decoration-[var(--accent)]/40 underline-offset-4 hover:decoration-[var(--accent)]"
                href="https://docs.devcentr.org/general-knowledge/explanation/infrastructure/toolchain-management.html"
                target="_blank"
                rel="noopener noreferrer"
              >
                Toolchain Management Pattern ↗
              </a>
              <a
                class="font-medium text-[var(--accent)] underline decoration-[var(--accent)]/40 underline-offset-4 hover:decoration-[var(--accent)]"
                href="https://docs.freecli.org/shell-architecture/entrypoint-dispatch.html"
                target="_blank"
                rel="noopener noreferrer"
              >
                Entrypoint Dispatch ↗
              </a>
            </div>
          </div>

          <div class="rounded-[var(--radius-panel)] border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-4 sm:p-6">
            <ToolchainArchitectureDiagram />
          </div>
        </div>
      </section>

      {/* Band 6: Live writing & changelog dispatch */}
      <section class="bg-[var(--surface-muted)]">
        <div class="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-10">
          <div class="grid gap-12 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <div class="mb-6 flex items-baseline justify-between gap-4">
                <div>
                  <p class="eyebrow text-[var(--accent-warm)]">Writing &amp; news</p>
                  <h2 class="mt-2 font-display text-2xl font-semibold tracking-tight text-[var(--text-primary)] md:text-3xl">
                    Latest from the desk
                  </h2>
                </div>
                <div class="flex gap-4 font-mono text-xs">
                  <a href="/blog" class="text-[var(--accent)] no-underline hover:underline">
                    Blog →
                  </a>
                  <a href="/news" class="text-[var(--accent)] no-underline hover:underline">
                    News →
                  </a>
                </div>
              </div>
              <ul class="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
                <For each={latestPosts}>
                  {(post) => (
                    <li>
                      <a
                        href={post.href}
                        class="group flex flex-col gap-1 py-4 no-underline sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                      >
                        <div class="min-w-0">
                          <span class="font-display text-base font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent)]">
                            {post.title}
                          </span>
                          <span
                            class={`ml-2 inline-block rounded px-1.5 py-0.5 align-middle font-mono text-[10px] font-medium ${
                              post.kind === "News"
                                ? "bg-[var(--accent-warm-soft)] text-[var(--accent-warm)]"
                                : "bg-[var(--accent-soft)] text-[var(--accent)]"
                            }`}
                          >
                            {post.kind}
                          </span>
                        </div>
                        <time class="shrink-0 font-mono text-xs text-[var(--text-muted)]">
                          {post.date}
                        </time>
                      </a>
                    </li>
                  )}
                </For>
              </ul>
            </div>

            <div>
              <div class="mb-6 flex items-baseline justify-between gap-4">
                <div>
                  <p class="eyebrow text-[var(--accent-warm)]">Shipped</p>
                  <h2 class="mt-2 font-display text-2xl font-semibold tracking-tight text-[var(--text-primary)] md:text-3xl">
                    Changelog
                  </h2>
                </div>
                <a
                  href="/changelog"
                  class="font-mono text-xs text-[var(--accent)] no-underline hover:underline"
                >
                  All entries →
                </a>
              </div>
              <ul class="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
                <For each={recentChanges}>
                  {(entry) => (
                    <li class="py-3.5">
                      <div class="flex items-baseline justify-between gap-3">
                        <span class="text-sm font-medium text-[var(--text-primary)]">
                          {entry.title}
                        </span>
                        <time class="shrink-0 font-mono text-[11px] text-[var(--text-muted)]">
                          {entry.date}
                        </time>
                      </div>
                      <p class="mt-0.5 font-mono text-[11px] font-medium text-[var(--accent-warm)]">
                        {entry.sourceLabel}
                      </p>
                    </li>
                  )}
                </For>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
