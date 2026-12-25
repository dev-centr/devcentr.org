import { Meta, Title } from "@solidjs/meta";
import { For, createSignal } from "solid-js";

import { PageTrail } from "~/components/page-trail";
import { SiteFooter } from "~/components/site-footer";

const REPO = "https://github.com/dev-centr/gent-mail";
const RELEASES = `${REPO}/releases/latest`;
const FALLBACK_INDIVIDUAL =
  "mailto:support@devcentr.org?subject=GentMail%20Managed%20Subdomain%20(Individual)";
const FALLBACK_TEAM =
  "mailto:support@devcentr.org?subject=GentMail%20Managed%20Subdomain%20(Team)";

const INDIVIDUAL_URL =
  import.meta.env.VITE_GENT_MAIL_CHECKOUT_INDIVIDUAL || FALLBACK_INDIVIDUAL;
const TEAM_URL = import.meta.env.VITE_GENT_MAIL_CHECKOUT_TEAM || FALLBACK_TEAM;

type HarnessItem = {
  id: string;
  label: string;
  role: string;
  icon: string;
  monochrome?: boolean;
  rounded?: boolean;
};

const HARNESSES: HarnessItem[] = [
  {
    id: "gent-mail",
    label: "GentMail Hub",
    role: "Unified follow-up inbox",
    icon: "/apps/logos/gent-mail.svg",
    rounded: true,
  },
  {
    id: "antigravity",
    label: "Antigravity",
    role: "Google Antigravity sessions",
    icon: "/apps/harnesses/antigravity.svg",
  },
  {
    id: "cursor",
    label: "Cursor",
    role: "Cursor IDE & CLI agents",
    icon: "/apps/harnesses/cursor.svg",
    monochrome: true,
  },
  {
    id: "claude",
    label: "Claude",
    role: "Claude Code sessions",
    icon: "/apps/harnesses/claude.svg",
  },
  {
    id: "codex",
    label: "Codex",
    role: "Codex agent runs",
    icon: "/apps/harnesses/codex.svg",
    rounded: true,
  },
  {
    id: "grok",
    label: "Grok",
    role: "Grok Bot automations",
    icon: "/apps/harnesses/grok.svg",
    monochrome: true,
  },
  {
    id: "harness",
    label: "DevCentr Harness",
    role: "Multi-node graphs",
    icon: "/brand/logo.svg",
  },
  {
    id: "hermes",
    label: "Hermes",
    role: "Background research agents",
    icon: "/apps/harnesses/hermes.svg",
    monochrome: true,
  },
];

function HarnessIcon(props: {
  icon: string;
  monochrome?: boolean;
  rounded?: boolean;
  class?: string;
}) {
  return (
    <span class={`flex size-5 shrink-0 items-center justify-center ${props.class ?? ""}`}>
      {props.monochrome ? (
        <span
          aria-hidden="true"
          class="inline-block size-[18px] bg-foreground"
          style={{
            "-webkit-mask-image": `url(${props.icon})`,
            "mask-image": `url(${props.icon})`,
            "-webkit-mask-repeat": "no-repeat",
            "mask-repeat": "no-repeat",
            "-webkit-mask-position": "center",
            "mask-position": "center",
            "-webkit-mask-size": "contain",
            "mask-size": "contain",
          }}
        />
      ) : (
        <img
          src={props.icon}
          alt=""
          width="18"
          height="18"
          class={`size-[18px] object-contain ${props.rounded ? "rounded-[4px]" : ""}`}
        />
      )}
    </span>
  );
}

const SCHEMA_LD = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "GentMail",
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
      <Title>GentMail — Follow-up inbox &amp; managed agent email</Title>
      <Meta
        name="description"
        content="Short follow-ups in your inbox, detailed plans in standalone HTML reports, and optional managed <harness>@<slug>.users.devcentr.org subdomains with zero DNS setup."
      />
      <script type="application/ld+json">{SCHEMA_LD}</script>

      <main
        data-ui-check-page="marketing"
        class="mx-auto w-full max-w-7xl px-4 pb-20 pt-4 sm:px-6 lg:px-10"
      >
        <PageTrail
          crumbs={[
            { label: "Home", href: "/" },
            { label: "Apps", href: "/apps" },
            { label: "GentMail" },
          ]}
        />

        <section class="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:items-center">
          <div class="min-w-0">
            <div class="flex items-start gap-4 sm:gap-5">
              <img
                src="/apps/logos/gent-mail.svg"
                alt=""
                width="64"
                height="64"
                class="mt-1 size-14 shrink-0 rounded-[var(--radius-panel)] object-contain sm:size-16"
              />
              <div class="min-w-0">
                <p class="eyebrow text-primary">MIT local app · Optional managed subdomain</p>
                <h1 class="mt-2 font-display text-4xl font-semibold tracking-[-0.035em] text-foreground sm:text-6xl">
                  GentMail
                </h1>
              </div>
            </div>

            <p class="mt-6 max-w-xl font-display text-xl font-medium leading-snug tracking-tight text-foreground sm:text-2xl">
              The follow-up inbox for every AI coding harness you run.
            </p>
            <p class="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground">
              GentMail keeps every AI harness organized with tweet-like follow-up summaries,
              chat deeplinks, automatic invalidation when a later turn resolves an item, and
              self-contained HTML reports served beside the inbox. Replies route back into
              the chat through <code>agent-bus</code>.
            </p>
            <div class="mt-7 flex flex-wrap gap-3">
              <a
                href={RELEASES}
                class="inline-flex h-11 items-center justify-center rounded-[var(--radius-control)] bg-primary px-5 text-sm font-semibold text-primary-foreground no-underline transition hover:opacity-90"
              >
                Download GentMail (Free)
              </a>
              <a
                href="#pricing"
                class="inline-flex h-11 items-center justify-center rounded-[var(--radius-control)] border border-border bg-card px-5 text-sm font-semibold text-foreground no-underline transition hover:bg-muted"
              >
                Skip DNS setup — Pricing
              </a>
              <a
                href={REPO}
                class="inline-flex h-11 items-center justify-center rounded-[var(--radius-control)] border border-border px-5 text-sm font-medium text-muted-foreground no-underline transition hover:bg-muted hover:text-foreground"
              >
                Source on GitHub
              </a>
            </div>
          </div>

          <div
            data-live-address-preview
            class="w-full min-w-0 rounded-[var(--radius-panel)] border border-border bg-card p-6 shadow-sm"
          >
            <div class="flex flex-wrap items-center justify-between gap-3">
              <div class="min-w-0">
                <div class="text-sm font-semibold text-foreground">Live Address Preview</div>
                <div class="text-xs text-muted-foreground">
                  Per-user subdomain routing
                </div>
              </div>
              <div
                role="group"
                aria-label="Subdomain format"
                class="inline-flex shrink-0 items-center gap-0.5 rounded-[calc(var(--radius-control)+4px)] border border-border bg-background p-[3px] text-xs"
              >
                <button
                  type="button"
                  aria-pressed={slugMode() === "opaque"}
                  onClick={() => setSlugMode("opaque")}
                  class={`rounded-[var(--radius-control)] px-2.5 py-1 font-medium whitespace-nowrap transition-colors ${
                    slugMode() === "opaque"
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  Private slug
                </button>
                <button
                  type="button"
                  aria-pressed={slugMode() === "vanity"}
                  onClick={() => setSlugMode("vanity")}
                  class={`rounded-[var(--radius-control)] px-2.5 py-1 font-medium whitespace-nowrap transition-colors ${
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
                  <div class="flex min-w-0 items-center justify-between gap-3 rounded-[var(--radius-control)] border border-border bg-background px-3 py-2 text-xs">
                    <span class="flex shrink-0 items-center gap-2.5">
                      <HarnessIcon
                        icon={h.icon}
                        monochrome={h.monochrome}
                        rounded={h.rounded}
                      />
                      <span class="font-medium text-foreground">{h.label}</span>
                    </span>
                    <code class="min-w-0 truncate text-right font-mono text-muted-foreground">
                      {h.id}@{slug()}.users.devcentr.org
                    </code>
                  </div>
                )}
              </For>
            </div>
          </div>
        </section>

        <section class="mt-20 grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-center">
          <div class="min-w-0">
            <p class="eyebrow text-primary">Follow-up inbox</p>
            <h2 class="mt-2 font-display text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
              Short follow-ups in your inbox.
            </h2>
            <p class="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">
              Keep every waiting chat scannable as a tweet-length summary with a direct
              deeplink back to the session. When a later turn resolves or cancels a
              question, GentMail invalidates it automatically so your queue stays focused on
              what still needs you.
            </p>
            <ul class="mt-5 space-y-2.5 text-sm text-muted-foreground">
              <li class="flex items-start gap-2.5">
                <span aria-hidden="true" class="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" />
                <span>Filter open items by harness across Antigravity, Cursor, Claude, and more.</span>
              </li>
              <li class="flex items-start gap-2.5">
                <span aria-hidden="true" class="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" />
                <span>Reply right from email and route messages back through <code>agent-bus</code>.</span>
              </li>
              <li class="flex items-start gap-2.5">
                <span aria-hidden="true" class="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" />
                <span>Auto-resolve finished follow-ups and trash mirrored emails automatically.</span>
              </li>
            </ul>
          </div>

          <div class="overflow-hidden rounded-[var(--radius-panel)] border border-border bg-card shadow-sm">
            <div class="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-muted/70 px-4 py-2.5">
              <div class="flex min-w-0 items-center gap-2">
                <img
                  src="/apps/logos/gent-mail.svg"
                  alt=""
                  width="16"
                  height="16"
                  class="size-4 shrink-0 rounded-[3px] object-contain"
                />
                <span class="truncate font-display text-xs font-semibold text-foreground">
                  GentMail — Inbox
                </span>
                <span class="rounded-full border border-border bg-background px-2 py-0.5 font-mono text-[10px] text-muted-foreground">
                  UI preview
                </span>
              </div>
              <div class="flex items-center gap-1.5 font-mono text-[10px]">
                <span class="rounded-full bg-primary/10 px-2 py-0.5 font-medium text-primary">
                  Needs follow-up · 2
                </span>
                <span class="rounded-full bg-background px-2 py-0.5 text-muted-foreground">
                  Resolved · 1
                </span>
              </div>
            </div>

            <div class="divide-y divide-border">
              <article class="bg-primary/[0.04] p-4 sm:p-5">
                <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div class="flex items-center gap-2">
                    <HarnessIcon icon="/apps/harnesses/antigravity.svg" />
                    <span class="font-semibold text-foreground">Antigravity</span>
                    <span class="text-muted-foreground">· 2m ago</span>
                  </div>
                  <span class="rounded-full bg-primary/10 px-2 py-0.5 font-mono text-[10px] font-medium text-primary">
                    Needs follow-up
                  </span>
                </div>
                <h3 class="mt-2 font-display text-sm font-semibold text-foreground sm:text-base">
                  Approve v0.2.0 API breaking change before release
                </h3>
                <p class="mt-1 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                  Auth middleware switched to opaque session tokens. Confirm migration note
                  before tagging v0.2.0.
                </p>
                <div class="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 font-mono text-[11px]">
                  <span class="font-medium text-primary">Open chat ↗</span>
                  <span class="text-foreground">Open HTML report</span>
                  <span class="text-muted-foreground">Reply via agent-bus</span>
                </div>
              </article>

              <article class="p-4 sm:p-5">
                <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div class="flex items-center gap-2">
                    <HarnessIcon icon="/apps/harnesses/claude.svg" />
                    <span class="font-semibold text-foreground">Claude</span>
                    <span class="text-muted-foreground">· 41m ago</span>
                  </div>
                  <span class="rounded-full bg-primary/10 px-2 py-0.5 font-mono text-[10px] font-medium text-primary">
                    Needs follow-up
                  </span>
                </div>
                <h3 class="mt-2 font-display text-sm font-semibold text-foreground sm:text-base">
                  Choose retry backoff ceiling for webhook worker
                </h3>
                <p class="mt-1 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                  Unit tests pass at 30s; confirm if a 5m cap is preferred for rate-limited
                  endpoints.
                </p>
              </article>

              <article class="bg-muted/30 p-4 opacity-80 sm:p-5">
                <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div class="flex items-center gap-2">
                    <HarnessIcon icon="/apps/harnesses/cursor.svg" monochrome />
                    <span class="font-medium text-foreground">Cursor</span>
                    <span class="text-muted-foreground">· Resolved 12m ago</span>
                  </div>
                  <span class="rounded-full bg-muted px-2 py-0.5 font-mono text-[10px] text-muted-foreground">
                    Auto-resolved
                  </span>
                </div>
                <h3 class="mt-2 font-display text-sm font-medium text-muted-foreground line-through sm:text-base">
                  Confirm SQLite WAL checkpoint interval
                </h3>
                <p class="mt-1 text-xs leading-relaxed text-muted-foreground">
                  Superseded by turn #14 · mirrored email trashed automatically.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section class="mt-20 grid gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-center">
          <div class="order-2 overflow-hidden rounded-[var(--radius-panel)] border border-border bg-card shadow-sm lg:order-1">
            <div class="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-muted/70 px-4 py-2.5">
              <code class="min-w-0 truncate font-mono text-[11px] text-muted-foreground">
                127.0.0.1:47821/reports/v020-auth-audit.html
              </code>
              <div class="flex shrink-0 items-center gap-1.5 font-mono text-[10px]">
                <span class="rounded-full bg-background px-2 py-0.5 text-muted-foreground">
                  Standalone HTML5
                </span>
                <span class="rounded-full border border-border bg-background px-2 py-0.5 text-muted-foreground">
                  UI preview
                </span>
              </div>
            </div>

            <div class="space-y-4 p-5">
              <div class="min-w-0">
                <div class="flex items-center gap-2 text-xs text-muted-foreground">
                  <HarnessIcon icon="/apps/harnesses/antigravity.svg" />
                  <span class="font-mono text-[11px] uppercase tracking-[0.12em]">
                    Antigravity · Session #481
                  </span>
                </div>
                <h3 class="mt-2 font-display text-lg font-semibold tracking-tight text-foreground sm:text-xl">
                  v0.2.0 Auth Middleware Migration Audit
                </h3>
              </div>

              <div class="grid grid-cols-3 divide-x divide-border rounded-[var(--radius-control)] border border-border bg-background text-center">
                <div class="px-3 py-2.5">
                  <div class="font-display text-lg font-semibold text-foreground">14</div>
                  <div class="font-mono text-[10px] text-muted-foreground">Files changed</div>
                </div>
                <div class="px-3 py-2.5">
                  <div class="font-display text-lg font-semibold text-primary">42/42</div>
                  <div class="font-mono text-[10px] text-muted-foreground">Tests passing</div>
                </div>
                <div class="px-3 py-2.5">
                  <div class="font-display text-lg font-semibold text-foreground">1</div>
                  <div class="font-mono text-[10px] text-muted-foreground">Decision open</div>
                </div>
              </div>

              <div class="overflow-x-auto">
                <table class="w-full border-collapse text-left text-xs">
                  <thead>
                    <tr class="border-b border-border font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                      <th class="py-2 pr-3 font-medium">Surface</th>
                      <th class="py-2 pr-3 font-medium">Status</th>
                      <th class="py-2 font-medium">Notes</th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-border">
                    <tr>
                      <td class="py-2.5 pr-3 font-medium text-foreground">Session token store</td>
                      <td class="py-2.5 pr-3 font-mono font-medium text-primary">Ready</td>
                      <td class="py-2.5 text-muted-foreground">SQLite WAL + 30d TTL</td>
                    </tr>
                    <tr>
                      <td class="py-2.5 pr-3 font-medium text-foreground">Legacy cookie fallback</td>
                      <td class="py-2.5 pr-3 font-mono text-muted-foreground">Review</td>
                      <td class="py-2.5 text-muted-foreground">Remove in v0.3 or keep shim?</td>
                    </tr>
                    <tr>
                      <td class="py-2.5 pr-3 font-medium text-foreground">CI smoke suite</td>
                      <td class="py-2.5 pr-3 font-mono font-medium text-primary">Passing</td>
                      <td class="py-2.5 text-muted-foreground">Windows, macOS, Linux</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div class="flex flex-wrap gap-x-5 gap-y-1.5 border-t border-border pt-3 text-xs text-muted-foreground">
                <span class="inline-flex items-center gap-1.5 text-foreground">
                  <span aria-hidden="true" class="font-mono text-primary">✓</span>
                  Migration guide drafted
                </span>
                <span class="inline-flex items-center gap-1.5">
                  <span aria-hidden="true" class="font-mono text-muted-foreground">○</span>
                  Confirm fallback window
                </span>
              </div>
            </div>
          </div>

          <div class="order-1 min-w-0 lg:order-2">
            <p class="eyebrow text-primary">Standalone reports</p>
            <h2 class="mt-2 font-display text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
              Deep details in HTML reports.
            </h2>
            <p class="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">
              Benchmarks, architecture diffs, audit tables, and rollout checklists belong in
              a clean, readable page—not stuffed into a cramped email thread. GentMail serves
              self-contained light and dark HTML5 reports right beside your inbox.
            </p>
            <ul class="mt-5 space-y-2.5 text-sm text-muted-foreground">
              <li class="flex items-start gap-2.5">
                <span aria-hidden="true" class="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" />
                <span>Served locally from <code>127.0.0.1:47821/reports/&lt;id&gt;.html</code> with zero external CDN dependencies.</span>
              </li>
              <li class="flex items-start gap-2.5">
                <span aria-hidden="true" class="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" />
                <span>Structured metrics, comparison tables, diffs, and interactive checklists.</span>
              </li>
              <li class="flex items-start gap-2.5">
                <span aria-hidden="true" class="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" />
                <span>Linked directly from each short follow-up card so context is one click away.</span>
              </li>
            </ul>
          </div>
        </section>

        <section class="mt-20 rounded-[var(--radius-panel)] border border-border bg-card p-6 md:p-8">
          <div class="max-w-3xl">
            <p class="eyebrow text-primary">Why GentMail</p>
            <h2 class="mt-2 font-display text-2xl font-semibold tracking-tight md:text-3xl">
              Stop losing agent follow-ups across tabs, terminals, and overnight runs
            </h2>
            <p class="mt-2.5 text-sm leading-relaxed text-muted-foreground md:text-base">
              When you run multiple AI harnesses at once, open questions get buried fast.
              GentMail turns waiting chats into one calm follow-up queue you can scan in
              seconds, answer from your inbox, and get running without touching DNS unless
              you want to.
            </p>
          </div>

          <div class="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <div>
              <h3 class="text-sm font-semibold">Only what still needs you</h3>
              <p class="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                Short, scannable summaries with direct chat deeplinks. As soon as a later
                turn resolves an item, GentMail clears it automatically so your inbox never
                fills with stale threads.
              </p>
            </div>
            <div>
              <h3 class="text-sm font-semibold">Clean HTML reports, not email walls</h3>
              <p class="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                Plans, diffs, and tables open as standalone light or dark HTML reports right
                beside the inbox instead of cramped markdown dumps in a mail thread.
              </p>
            </div>
            <div>
              <h3 class="text-sm font-semibold">Reply from email, land in the chat</h3>
              <p class="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                Answer from GentMail or your regular mail client and route replies straight
                back to the right agent session through <code>agent-bus</code>, with a
                dedicated address for every harness you run.
              </p>
            </div>
            <div>
              <h3 class="text-sm font-semibold">Live in minutes, zero DNS hassle</h3>
              <p class="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                Use the free MIT app and setup wizard on your own domain anytime, or grab a
                managed subdomain and let us handle MX, SPF, DKIM, and DMARC from day one.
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
                class="inline-flex h-10 items-center justify-center rounded-[var(--radius-control)] bg-primary px-4 text-sm font-semibold text-primary-foreground no-underline transition hover:opacity-90"
              >
                See managed plans
              </a>
              <a
                href={RELEASES}
                class="inline-flex h-10 items-center justify-center rounded-[var(--radius-control)] border border-border bg-background px-4 text-sm font-semibold text-foreground no-underline transition hover:bg-muted"
              >
                Download free
              </a>
            </div>
          </div>
        </section>

        <section id="pricing" class="mt-20 scroll-mt-10">
          <div class="max-w-2xl">
            <h2 class="font-display text-3xl font-semibold tracking-tight">Pricing</h2>
            <p class="mt-2 text-base text-muted-foreground">
              The desktop app, CLI, and HTML report server are free and MIT-licensed. Pay
              only if you want us to host your subdomain on <code>devcentr.org</code> so you
              never have to touch Cloudflare, MX, SPF, DKIM, or DMARC.
            </p>
          </div>

          <div class="mt-8 grid gap-6 md:grid-cols-3">
            <article class="flex flex-col rounded-[var(--radius-panel)] border border-border bg-card p-6">
              <div class="text-sm font-semibold">Local + Own Domain</div>
              <div class="mt-3 flex items-baseline gap-1">
                <span class="font-display text-4xl font-semibold">$0</span>
                <span class="text-sm text-muted-foreground">MIT</span>
              </div>
              <p class="mt-2 text-sm text-muted-foreground">
                Bring your own domain and configure Cloudflare or any DNS provider using the
                built-in wizard.
              </p>
              <ul class="mt-5 flex-1 space-y-2 text-sm text-muted-foreground">
                <li>Desktop 3-panel app &amp; FreeCLI tool</li>
                <li>Loopback HTML report server</li>
                <li>Cloudflare/DNS setup wizard</li>
                <li>Replies routed through agent-bus</li>
              </ul>
              <a
                href={RELEASES}
                class="mt-6 inline-flex h-10 items-center justify-center rounded-[var(--radius-control)] border border-border bg-background px-4 text-sm font-semibold text-foreground no-underline hover:bg-muted"
              >
                Download free
              </a>
            </article>

            <article class="flex flex-col rounded-[var(--radius-panel)] border-2 border-primary bg-card p-6 shadow-sm">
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
                class="mt-6 inline-flex h-10 items-center justify-center rounded-[var(--radius-control)] bg-primary px-4 text-sm font-semibold text-primary-foreground no-underline hover:opacity-90"
              >
                Get Managed Subdomain
              </a>
            </article>

            <article class="flex flex-col rounded-[var(--radius-panel)] border border-border bg-card p-6">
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
                class="mt-6 inline-flex h-10 items-center justify-center rounded-[var(--radius-control)] border border-border bg-background px-4 text-sm font-semibold text-foreground no-underline hover:bg-muted"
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
