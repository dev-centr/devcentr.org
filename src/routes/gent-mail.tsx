import { Meta, Title } from "@solidjs/meta";
import { For, createSignal } from "solid-js";

import { PageTrail } from "~/components/page-trail";
import { SiteFooter } from "~/components/site-footer";

const REPO = "https://github.com/dev-centr/gent-mail";
const RELEASES = `${REPO}/releases/latest`;
const FALLBACK_INDIVIDUAL =
  "mailto:support@devcentr.org?subject=Gent%20Mail%20Managed%20Subdomain%20(Individual)";
const FALLBACK_TEAM =
  "mailto:support@devcentr.org?subject=Gent%20Mail%20Managed%20Subdomain%20(Team)";

const INDIVIDUAL_URL =
  import.meta.env.VITE_GENT_MAIL_CHECKOUT_INDIVIDUAL || FALLBACK_INDIVIDUAL;
const TEAM_URL = import.meta.env.VITE_GENT_MAIL_CHECKOUT_TEAM || FALLBACK_TEAM;

const HARNESSES = [
  { id: "gent-mail", label: "Gent Mail Hub", role: "Unified follow-up inbox" },
  { id: "antigravity", label: "Antigravity", role: "Google Antigravity sessions" },
  { id: "cursor", label: "Cursor", role: "Cursor IDE & CLI agents" },
  { id: "claude", label: "Claude", role: "Claude Code sessions" },
  { id: "codex", label: "Codex", role: "Codex agent runs" },
  { id: "grok", label: "Grok", role: "Grok Bot automations" },
  { id: "harness", label: "DevCentr Harness", role: "Multi-node graphs" },
  { id: "hermes", label: "Hermes", role: "Background research agents" },
];

const SCHEMA_LD = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Gent Mail",
  applicationCategory: "DeveloperApplication",
  operatingSystem: "Windows, macOS, Linux",
  url: "https://devcentr.org/gent-mail",
  downloadUrl: RELEASES,
  description:
    "Local agent follow-up inbox, standalone HTML report server, and per-harness email bridge with optional DevCentr-managed subdomains.",
  offers: [
    {
      "@type": "Offer",
      name: "Local + Own Domain",
      price: "0",
      priceCurrency: "USD",
    },
    {
      "@type": "Offer",
      name: "Managed Subdomain (Individual)",
      price: "5",
      priceCurrency: "USD",
    },
    {
      "@type": "Offer",
      name: "Managed Subdomain (Team)",
      price: "15",
      priceCurrency: "USD",
    },
  ],
});

export default function GentMailPage() {
  const [slugMode, setSlugMode] = createSignal<"opaque" | "vanity">("opaque");
  const slug = () => (slugMode() === "opaque" ? "f223kdlk4rjj" : "alex");

  return (
    <div class="min-h-screen bg-background text-foreground">
      <Title>Gent Mail — Follow-up inbox &amp; managed agent email</Title>
      <Meta
        name="description"
        content="Short follow-ups in your inbox, detailed plans in standalone HTML reports, and optional managed <harness>@<slug>.users.devcentr.org subdomains with zero DNS setup."
      />
      <script type="application/ld+json">{SCHEMA_LD}</script>

      <main class="mx-auto w-full max-w-6xl px-6 pb-20 pt-4 md:px-10">
        <PageTrail
          crumbs={[
            { label: "Home", href: "/" },
            { label: "Apps", href: "/apps" },
            { label: "Gent Mail" },
          ]}
        />

        <section class="mt-8 grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div>
            <div class="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground">
              <span>MIT local app</span>
              <span aria-hidden="true">·</span>
              <span>Optional managed subdomain</span>
            </div>
            <h1 class="mt-4 font-display text-4xl font-semibold tracking-tight md:text-5xl">
              Short follow-ups in your inbox. Deep details in HTML reports.
            </h1>
            <p class="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
              Gent Mail keeps every AI harness organized with tweet-like follow-up summaries,
              chat deeplinks, automatic invalidation when a later turn resolves an item, and
              self-contained HTML reports served beside the inbox. Replies route back into
              the chat through <code>agent-bus</code>.
            </p>
            <div class="mt-7 flex flex-wrap gap-3">
              <a
                href={RELEASES}
                class="inline-flex items-center justify-center rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground no-underline transition hover:opacity-90"
              >
                Download Gent Mail (Free)
              </a>
              <a
                href="#pricing"
                class="inline-flex items-center justify-center rounded-lg border border-border bg-card px-5 py-2.5 text-sm font-semibold text-foreground no-underline transition hover:bg-muted"
              >
                Skip DNS setup — Pricing
              </a>
              <a
                href={REPO}
                class="inline-flex items-center justify-center rounded-lg border border-border px-5 py-2.5 text-sm font-medium text-muted-foreground no-underline transition hover:bg-muted hover:text-foreground"
              >
                Source on GitHub
              </a>
            </div>
          </div>

          <div class="rounded-2xl border border-border bg-card p-6 shadow-sm">
            <div class="flex items-center justify-between gap-4">
              <div class="flex items-center gap-3">
                <img
                  src="/apps/logos/gent-mail.svg"
                  alt="Gent Mail logo"
                  class="size-11 rounded-xl"
                />
                <div>
                  <div class="text-sm font-semibold">Live Address Preview</div>
                  <div class="text-xs text-muted-foreground">
                    Per-user subdomain routing
                  </div>
                </div>
              </div>
              <div class="inline-flex rounded-lg border border-border bg-background p-0.5 text-xs">
                <button
                  type="button"
                  onClick={() => setSlugMode("opaque")}
                  class={`rounded-md px-2.5 py-1 font-medium transition ${
                    slugMode() === "opaque"
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  Private slug
                </button>
                <button
                  type="button"
                  onClick={() => setSlugMode("vanity")}
                  class={`rounded-md px-2.5 py-1 font-medium transition ${
                    slugMode() === "vanity"
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  Vanity
                </button>
              </div>
            </div>

            <div class="mt-4 space-y-2">
              <For each={HARNESSES}>
                {(h) => (
                  <div class="flex items-center justify-between gap-2 rounded-lg border border-border bg-background px-3 py-2 text-xs">
                    <span class="font-medium text-foreground">{h.label}</span>
                    <code class="truncate text-muted-foreground">
                      {h.id}@{slug()}.users.devcentr.org
                    </code>
                  </div>
                )}
              </For>
            </div>
          </div>
        </section>

        <section class="mt-16 rounded-2xl border border-border bg-card p-6 md:p-8">
          <div class="max-w-3xl">
            <p class="eyebrow text-primary">Why Gent Mail</p>
            <h2 class="mt-2 font-display text-2xl font-semibold tracking-tight md:text-3xl">
              Stop losing agent follow-ups across tabs, terminals, and overnight runs
            </h2>
            <p class="mt-2.5 text-sm leading-relaxed text-muted-foreground md:text-base">
              When you run multiple AI harnesses at once, open questions get buried fast.
              Gent Mail turns waiting chats into one calm follow-up queue you can scan in
              seconds, answer from your inbox, and get running without touching DNS unless
              you want to.
            </p>
          </div>

          <div class="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <div>
              <h3 class="text-sm font-semibold">Only what still needs you</h3>
              <p class="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                Short, scannable summaries with direct chat deeplinks. As soon as a later
                turn resolves an item, Gent Mail clears it automatically so your inbox
                never fills with stale threads.
              </p>
            </div>
            <div>
              <h3 class="text-sm font-semibold">Clean HTML reports, not email walls</h3>
              <p class="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                Plans, diffs, and tables open as standalone light or dark HTML reports
                right beside the inbox instead of cramped markdown dumps in a mail thread.
              </p>
            </div>
            <div>
              <h3 class="text-sm font-semibold">Reply from email, land in the chat</h3>
              <p class="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                Answer from Gent Mail or your regular mail client and route replies
                straight back to the right agent session through <code>agent-bus</code>,
                with a dedicated address for every harness you run.
              </p>
            </div>
            <div>
              <h3 class="text-sm font-semibold">Live in minutes, zero DNS hassle</h3>
              <p class="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                Use the free MIT app and setup wizard on your own domain anytime, or grab
                a managed subdomain and let us handle MX, SPF, DKIM, and DMARC from day
                one.
              </p>
            </div>
          </div>

          <div class="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5">
            <p class="text-sm text-muted-foreground">
              Free forever on your own domain, or skip DNS setup for{" "}
              <span class="font-semibold text-foreground">$5/mo</span>.
            </p>
            <div class="flex flex-wrap gap-3">
              <a
                href="#pricing"
                class="inline-flex items-center justify-center rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground no-underline transition hover:opacity-90"
              >
                See managed plans
              </a>
              <a
                href={RELEASES}
                class="inline-flex items-center justify-center rounded-lg border border-border bg-background px-4 py-2 text-sm font-semibold text-foreground no-underline transition hover:bg-muted"
              >
                Download free
              </a>
            </div>
          </div>
        </section>

        <section id="pricing" class="mt-16 scroll-mt-10">
          <div class="max-w-2xl">
            <h2 class="font-display text-3xl font-semibold tracking-tight">Pricing</h2>
            <p class="mt-2 text-base text-muted-foreground">
              The desktop app, CLI, and HTML report server are free and MIT-licensed.
              Pay only if you want us to host your subdomain on <code>devcentr.org</code>{" "}
              so you never have to touch Cloudflare, MX, SPF, DKIM, or DMARC.
            </p>
          </div>

          <div class="mt-8 grid gap-6 md:grid-cols-3">
            <article class="flex flex-col rounded-2xl border border-border bg-card p-6">
              <div class="text-sm font-semibold">Local + Own Domain</div>
              <div class="mt-3 flex items-baseline gap-1">
                <span class="font-display text-4xl font-semibold">$0</span>
                <span class="text-sm text-muted-foreground">MIT</span>
              </div>
              <p class="mt-2 text-sm text-muted-foreground">
                Bring your own domain and configure Cloudflare or any DNS provider using
                the built-in wizard.
              </p>
              <ul class="mt-5 flex-1 space-y-2 text-sm text-muted-foreground">
                <li>Desktop 3-panel app &amp; FreeCLI tool</li>
                <li>Loopback HTML report server</li>
                <li>Cloudflare/DNS setup wizard</li>
                <li>Replies routed through agent-bus</li>
              </ul>
              <a
                href={RELEASES}
                class="mt-6 inline-flex items-center justify-center rounded-lg border border-border bg-background px-4 py-2 text-sm font-semibold text-foreground no-underline hover:bg-muted"
              >
                Download free
              </a>
            </article>

            <article class="flex flex-col rounded-2xl border-2 border-primary bg-card p-6 shadow-sm">
              <div class="flex items-center justify-between gap-2">
                <span class="text-sm font-semibold">Managed Subdomain</span>
                <span class="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary">
                  Popular
                </span>
              </div>
              <div class="mt-3 flex items-baseline gap-1">
                <span class="font-display text-4xl font-semibold">$5</span>
                <span class="text-sm text-muted-foreground">/mo · or $48/yr</span>
              </div>
              <p class="mt-2 text-sm text-muted-foreground">
                Skip Cloudflare and DNS management. Get an instant{" "}
                <code>&lt;harness&gt;@&lt;slug&gt;.users.devcentr.org</code> subdomain.
              </p>
              <ul class="mt-5 flex-1 space-y-2 text-sm text-muted-foreground">
                <li>Managed MX, SPF, DKIM &amp; DMARC</li>
                <li>Outbound follow-up sending</li>
                <li>Inbound reply bridge to agent-bus</li>
                <li>Private opaque slug (no catch-all)</li>
              </ul>
              <a
                href={INDIVIDUAL_URL}
                class="mt-6 inline-flex items-center justify-center rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground no-underline hover:opacity-90"
              >
                Get Managed Subdomain
              </a>
            </article>

            <article class="flex flex-col rounded-2xl border border-border bg-card p-6">
              <div class="text-sm font-semibold">Team Subdomain</div>
              <div class="mt-3 flex items-baseline gap-1">
                <span class="font-display text-4xl font-semibold">$15</span>
                <span class="text-sm text-muted-foreground">/mo</span>
              </div>
              <p class="mt-2 text-sm text-muted-foreground">
                Shared vanity handle for small teams routing agent mail across multiple
                inboxes and CI runners.
              </p>
              <ul class="mt-5 flex-1 space-y-2 text-sm text-muted-foreground">
                <li>Vanity <code>&lt;team&gt;.users.devcentr.org</code></li>
                <li>Multiple verified destinations</li>
                <li>Higher daily sending quota</li>
                <li>Relay delivery &amp; audit logs</li>
              </ul>
              <a
                href={TEAM_URL}
                class="mt-6 inline-flex items-center justify-center rounded-lg border border-border bg-background px-4 py-2 text-sm font-semibold text-foreground no-underline hover:bg-muted"
              >
                Start Team Plan
              </a>
            </article>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
