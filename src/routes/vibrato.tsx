import { Meta, Title } from "@solidjs/meta";
import { For } from "solid-js";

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
    body: "Embedded hybrid keyword and dense vector search across local AI coding harnesses and chat transcripts via Chat Atlas IPC.",
  },
  {
    n: "03",
    title: "Agent Task List (Dropin)",
    body: "Track queued, active, and finished agent tasks from a calm local control plane without scattering notes across terminals.",
  },
  {
    n: "04",
    title: "AI Stack & Providers",
    body: "Configure AI clients, compose role topologies, manage providers, submit Context7 documentation, and generate AI changelogs.",
  },
  {
    n: "05",
    title: "Native DevHome Integration",
    body: "Launches straight from DevHome with frame-synced light and dark themes, UniConfig handoff, and standardized updates and diagnostics.",
    href: "/devhome",
    hrefLabel: "Explore DevHome",
  },
] as const;

export default function Vibrato() {
  return (
    <main>
      <Title>Vibrato — DevHome — DevCentr</Title>
      <Meta
        name="description"
        content="DevCentr Vibrato is the standalone AI and vibe-coding workspace inside DevHome — rules editor, Chat Atlas search, agent task list, extensions catalog, and AI stack configuration."
      />

      <section class="border-b border-border/60">
        <div class="mx-auto max-w-6xl px-6 pb-16 pt-6 md:px-10 md:pb-24 md:pt-8">
          <PageTrail
            crumbs={[
              { label: "DevCentr", href: "/" },
              { label: "DevHome", href: "/devhome" },
              { label: "Vibrato" },
            ]}
          />

          <div class="mt-8 flex items-start gap-5 md:gap-7">
            <img
              src="/apps/logos/vibrato.svg"
              alt=""
              width="72"
              height="72"
              class="mt-1 size-14 shrink-0 rounded-[1.1rem] shadow-[0_12px_40px_-18px_hsl(var(--primary)/0.55)] md:size-[4.5rem]"
            />
            <div class="min-w-0">
              <p class="eyebrow text-primary">Part of DevHome · AI Workspace</p>
              <h1 class="mt-4 max-w-3xl font-display text-4xl font-semibold tracking-tight text-foreground md:text-6xl">
                DevCentr Vibrato
              </h1>
            </div>
          </div>

          <p class="mt-6 max-w-xl font-display text-xl font-medium leading-snug tracking-tight text-foreground/90 md:text-2xl">
            Your AI and vibe-coding workspace.
          </p>
          <p class="mt-4 max-w-lg text-base leading-relaxed text-muted-foreground md:text-[1.05rem]">
            A standalone desktop app inside{" "}
            <a class="text-primary underline-offset-4 hover:underline" href="/devhome">
              DevHome
            </a>{" "}
            focused on agent rules, chat history search, task lists, extensions, and AI stack configuration.
          </p>

          <div class="mt-10">
            <DownloadCta
              label="Download Vibrato"
              owner="dev-centr"
              repo="vibrato"
              downloads={VIBRATO_DOWNLOADS}
              portables={VIBRATO_PORTABLE}
              anchor="download"
              trailing={
                <>
                  <a
                    href="/devhome"
                    class="inline-flex h-11 items-center justify-center rounded-md border border-border/80 bg-background/40 px-6 font-mono text-xs font-medium caps tracking-[0.16em] text-foreground backdrop-blur-sm transition-colors hover:bg-accent hover:text-accent-foreground"
                  >
                    Explore DevHome
                  </a>
                  <a
                    href="https://docs.devcentr.org"
                    class="inline-flex h-11 items-center justify-center rounded-md border border-border/80 bg-background/40 px-6 font-mono text-xs font-medium caps tracking-[0.16em] text-foreground backdrop-blur-sm transition-colors hover:bg-accent hover:text-accent-foreground"
                  >
                    Read the docs
                  </a>
                </>
              }
            />
            <p class="mt-4 font-mono text-xs text-muted-foreground">
              Windows (WinGet):{" "}
              <code class="rounded bg-foreground/[0.06] px-2 py-0.5 text-foreground">
                winget install DevCentr.Vibrato
              </code>
            </p>
          </div>
        </div>
      </section>

      <section>
        <div class="mx-auto max-w-6xl px-6 py-20 md:px-10 md:py-28">
          <p class="eyebrow">Capabilities</p>
          <h2 class="mt-3 max-w-2xl font-display text-3xl font-semibold tracking-tight md:text-4xl">
            Focused tooling for AI-assisted development.
          </h2>
          <p class="mt-4 max-w-2xl text-muted-foreground">
            Vibrato handles rules, chat history, task queues, and AI provider setup while{" "}
            <a class="text-primary underline-offset-4 hover:underline" href="/devhome">
              DevHome
            </a>{" "}
            orchestrates your machine, toolchains, storage, and sibling apps.
          </p>
          <ul class="mt-14 grid gap-10 md:grid-cols-2">
            <For each={capabilities}>
              {(c) => (
                <li class="border-t border-border/70 pt-6">
                  <p class="font-mono text-[11px] caps tracking-[0.18em] text-primary">{c.n}</p>
                  <h3 class="mt-2 font-display text-xl font-semibold tracking-tight">{c.title}</h3>
                  <p class="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground md:text-base">{c.body}</p>
                  {"href" in c && c.href ? (
                    <a
                      href={c.href}
                      class="mt-3 inline-block font-mono text-[11px] caps tracking-[0.16em] text-primary underline-offset-4 hover:underline"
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
