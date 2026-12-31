import { Meta, Title } from "@solidjs/meta";
import { For } from "solid-js";

import { CopyCommand } from "~/components/copy-command";
import { DownloadCta } from "~/components/download-cta";
import { PageTrail } from "~/components/page-trail";
import { SiteFooter } from "~/components/site-footer";
import { VIBRATO_DOWNLOADS, VIBRATO_PORTABLE } from "~/lib/product-downloads";

const capabilities = [
  {
    n: "01",
    title: "Rules Editor & Templates",
    body: "Author, layer, and apply agent rules across repositories, backed by Agent Rules Manager and the DevCentr extensions store.",
    href: "/extensions?type=rules-template",
    hrefLabel: "Browse rules templates",
  },
  {
    n: "02",
    title: "Chat Search (Chat Atlas)",
    body: "Search past conversations and automatic summary trees across your local AI coding tools, chat exports, and project repositories.",
  },
  {
    n: "03",
    title: "Trace Search",
    body: "Watch an interactive map of every file and symbol an AI agent searched, kept, or skipped in real time—and expand skipped branches with a click.",
  },
  {
    n: "04",
    title: "Agent Task List (Dropin)",
    body: "Track queued, active, and finished agent tasks from a calm local control plane without scattering notes across terminals.",
  },
  {
    n: "05",
    title: "AI Stack & Providers",
    body: "Configure AI clients, compose role topologies, manage providers, submit Context7 documentation, and generate AI changelogs.",
  },
  {
    n: "06",
    title: "Native DevHome Integration",
    body: "Launches straight from DevHome with frame-synced light and dark themes, UniConfig handoff, and standardized updates and diagnostics.",
    href: "/devhome",
    hrefLabel: "Explore DevHome",
  },
] as const;

const modulesPreview = [
  { name: "Rules", detail: "Layered agent rules & templates", status: "Active" },
  { name: "Chat Search", detail: "Search past chats & summaries", status: "Connected" },
  { name: "Trace Search", detail: "Live agent search trace map", status: "Ready" },
  { name: "Task list", detail: "Dropin local queue", status: "Idle" },
  { name: "Extensions", detail: "Upstream catalog pointers", status: "Synced" },
];

export default function Vibrato() {
  return (
    <main data-ui-check-page="marketing">
      <Title>Vibrato — DevHome — DevCentr</Title>
      <Meta
        name="description"
        content="Vibrato is the standalone AI workspace inside DevHome — rules editor, past chat search, live agent search traces, agent task list, extensions catalog, and AI stack configuration."
      />

      <section class="architectural-grid border-b border-[var(--border-subtle)] bg-[var(--surface-primary)]">
        <div class="mx-auto max-w-7xl px-4 pb-16 pt-6 sm:px-6 md:pb-24 md:pt-8 lg:px-10">
          <PageTrail
            crumbs={[
              { label: "DevCentr", href: "/" },
              { label: "DevHome", href: "/devhome" },
              { label: "Vibrato" },
            ]}
          />

          <div class="mt-8 grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
            <div>
              <div class="flex items-start gap-4 sm:gap-5">
                <img
                  src="/apps/logos/vibrato.svg"
                  alt=""
                  width="64"
                  height="64"
                  class="mt-1 size-14 shrink-0 rounded-[var(--radius-panel)] object-contain sm:size-16"
                />
                <div class="min-w-0">
                  <p class="eyebrow text-[var(--accent-warm)]">Part of DevHome · AI Workspace</p>
                  <h1 class="mt-2 font-display text-4xl font-semibold tracking-[-0.035em] text-[var(--text-primary)] sm:text-6xl">
                    Vibrato
                  </h1>
                </div>
              </div>

              <p class="mt-6 max-w-xl font-display text-xl font-medium leading-snug tracking-tight text-[var(--text-primary)] sm:text-2xl">
                Your AI and vibe-coding workspace.
              </p>
              <p class="mt-3 max-w-lg text-base leading-relaxed text-[var(--text-muted)]">
                A standalone desktop app inside{" "}
                <a
                  class="font-medium text-[var(--accent)] underline underline-offset-4"
                  href="/devhome"
                >
                  DevHome
                </a>{" "}
                focused on agent rules, chat history search, live agent search traces, task lists,
                extensions, and AI stack configuration.
              </p>

              <div class="mt-8">
                <DownloadCta
                  label="Download Vibrato"
                  owner="dev-centr"
                  repo="vibrato"
                  downloads={VIBRATO_DOWNLOADS}
                  portables={VIBRATO_PORTABLE}
                  anchor="download"
                  trailing={
                    <a
                      href="/devhome"
                      class="inline-flex h-11 items-center justify-center rounded-[var(--radius-control)] border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-5 text-sm font-medium text-[var(--text-primary)] no-underline transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                    >
                      Explore DevHome
                    </a>
                  }
                />
                <div class="mt-5">
                  <CopyCommand
                    command="winget install DevCentr.Vibrato"
                    label="Copy WinGet command for Vibrato"
                    note="Pending approval by Microsoft"
                  />
                </div>
              </div>
            </div>

            {/* Product-shaped miniature replica of Vibrato v0.4.2 modules */}
            <div class="overflow-hidden rounded-[var(--radius-panel)] border border-[var(--border-subtle)] bg-[var(--surface-elevated)]">
              <div class="flex items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--surface-muted)] px-4 py-2.5">
                <div class="flex items-center gap-2">
                  <img
                    src="/apps/logos/vibrato.svg"
                    alt=""
                    width={18}
                    height={18}
                    class="size-[18px] rounded-[4px] object-contain"
                  />
                  <span class="font-display text-xs font-semibold text-[var(--text-primary)]">
                    Vibrato
                  </span>
                  <span class="rounded bg-[var(--accent-warm-soft)] px-1.5 py-0.5 font-mono text-[10px] font-medium text-[var(--accent-warm)]">
                    v0.4.2
                  </span>
                </div>
                <span class="font-mono text-[11px] text-[var(--accent)]">Launched from DevHome</span>
              </div>
              <div class="divide-y divide-[var(--border-subtle)] p-2">
                <For each={modulesPreview}>
                  {(mod) => (
                    <div class="flex items-center justify-between gap-4 px-3 py-3.5">
                      <div>
                        <p class="font-display text-sm font-semibold text-[var(--text-primary)]">
                          {mod.name}
                        </p>
                        <p class="text-xs text-[var(--text-muted)]">{mod.detail}</p>
                      </div>
                      <span
                        class={`shrink-0 font-mono text-[11px] font-medium ${
                          mod.status === "Synced"
                            ? "text-[var(--accent-warm)]"
                            : mod.status === "Idle"
                              ? "text-[var(--text-muted)]"
                              : "text-[var(--accent)]"
                        }`}
                      >
                        {mod.status}
                      </span>
                    </div>
                  )}
                </For>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="bg-[var(--surface-muted)]">
        <div class="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-10">
          <p class="eyebrow text-[var(--accent-warm)]">Capabilities</p>
          <h2 class="mt-3 max-w-2xl font-display text-3xl font-semibold tracking-[-0.03em] text-[var(--text-primary)] md:text-4xl">
            Focused tooling for AI-assisted development
          </h2>
          <p class="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--text-muted)] md:text-base">
            Vibrato handles rules, chat history, task queues, and AI provider setup while{" "}
            <a class="font-medium text-[var(--accent)] underline underline-offset-4" href="/devhome">
              DevHome
            </a>{" "}
            orchestrates your machine, toolchains, storage, and sibling apps.
          </p>
          <ul class="mt-12 grid gap-x-10 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
            <For each={capabilities}>
              {(c) => (
                <li class="border-t border-[var(--border-subtle)] pt-5">
                  <p class="font-mono text-xs font-medium text-[var(--accent-warm)]">{c.n}</p>
                  <h3 class="mt-2 font-display text-xl font-semibold tracking-tight text-[var(--text-primary)]">
                    {c.title}
                  </h3>
                  <p class="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">{c.body}</p>
                  {"href" in c && c.href ? (
                    <a
                      href={c.href}
                      class="mt-3 inline-block font-mono text-xs font-medium text-[var(--accent)] no-underline hover:underline"
                    >
                      {c.hrefLabel} →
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
