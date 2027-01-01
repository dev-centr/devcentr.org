import { Meta, Title } from "@solidjs/meta";

import { Button } from "~/components/ui/button";
import { PageTrail } from "~/components/page-trail";
import { SiteFooter } from "~/components/site-footer";
import { categoryLabel } from "~/lib/apps-catalog";

const REPO_URL = "https://github.com/dev-centr/harness";
const DOCS_URL = "https://github.com/dev-centr/harness/blob/main/docs/skill-router.adoc";

const SCHEMA_LD = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Harness",
  applicationCategory: "DeveloperApplication",
  operatingSystem: "Windows, macOS, Linux",
  url: "https://devcentr.org/harness",
  codeRepository: REPO_URL,
  description:
    "Local actor-model multi-agent workspace runtime built in D with tgc, persistent task graphs, two-tier cached-synonym & incremental vector skill routing, .consumers.kdl duplicate protection, turn status protocol, and a browser desk UI.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
});

const HIGHLIGHTS = [
  {
    eyebrow: "Actor-Model Runtime",
    title: "Actor-Model Task Graphs & Desk UI",
    body: "Persistent file-backed conversation and task graphs with spawn, steer, interrupt, cancel, wait, and approval primitives — plus a browser Desk UI for watching live agent trees.",
  },
  {
    eyebrow: "Skill Router",
    title: "Two-Tier Skill Router & Consumer-Aware Dedup",
    body: "Cached synonym fast-path with per-skill incremental 512-dim vector fallback, user > native > shared_agents precedence, ~/.agents/skills/.consumers.kdl signing, and check-install duplicate refusal.",
  },
  {
    eyebrow: "Protocol & Stack",
    title: "Turn Status Protocol & Native Interfaces",
    body: "Canonical model-returned turn statuses (including quota_limited and verification_failed), shipped in D with tgc across CLI, Skill, ACP, ProtoRPC, and MCP surfaces.",
  },
];

export default function HarnessIntroPage() {
  return (
    <div class="min-h-screen bg-background text-foreground">
      <Title>Harness · DevCentr</Title>
      <Meta
        name="description"
        content="Local actor-model multi-agent workspace runtime built in D with persistent task graphs, two-tier skill routing, .consumers.kdl duplicate protection, and a browser Desk UI."
      />
      <script type="application/ld+json">{SCHEMA_LD}</script>

      <main class="mx-auto max-w-5xl px-6 pb-16 pt-6 md:px-10 md:pb-24 md:pt-10">
        <PageTrail
          crumbs={[
            { label: "Assets", href: "/assets" },
            { label: "Apps", href: "/apps" },
            { label: categoryLabel.products, href: "/apps/products" },
            { label: "Harness" },
          ]}
        />

        <div class="mt-6">
          <p class="eyebrow text-primary">AI · Multi-agent runtime</p>
          <h1 class="mt-1 font-display text-4xl font-semibold tracking-tight text-foreground md:text-5xl">
            Harness
          </h1>
        </div>

        <p class="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
          A local actor-model workspace runtime for multi-agent coding workflows — combining persistent on-disk task
          graphs, model routing, a two-tier skill selector with shared-consumer duplicate protection, canonical turn
          statuses, and a lightweight browser Desk UI.
        </p>

        <div class="mt-7 flex flex-wrap gap-3">
          <Button
            as="a"
            href={REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            size="lg"
            class="rounded-full"
          >
            GitHub repo ↗
          </Button>
          <Button
            as="a"
            href={DOCS_URL}
            target="_blank"
            rel="noopener noreferrer"
            variant="outline"
            size="lg"
            class="rounded-full"
          >
            Skill Router Docs ↗
          </Button>
        </div>

        <section
          class="mt-14 grid gap-4 md:grid-cols-3"
          aria-label="Harness highlights"
        >
          {HIGHLIGHTS.map((item) => (
            <article class="rounded-xl border border-border bg-card p-6 shadow-sm">
              <p class="eyebrow text-muted-foreground">{item.eyebrow}</p>
              <h2 class="mt-2 font-display text-lg font-semibold tracking-tight text-card-foreground">
                {item.title}
              </h2>
              <p class="mt-2 text-sm leading-relaxed text-muted-foreground">
                {item.body}
              </p>
            </article>
          ))}
        </section>

        <SiteFooter class="mt-16" />
      </main>
    </div>
  );
}
