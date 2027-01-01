import { Meta, Title } from "@solidjs/meta";

import { Button } from "~/components/ui/button";
import { PageTrail } from "~/components/page-trail";
import { SiteFooter } from "~/components/site-footer";
import { categoryLabel } from "~/lib/apps-catalog";

const SITE_URL = "https://graphwiki.dev";
const DEMO_URL = "https://demo.graphwiki.dev";
const PRICING_URL = "https://graphwiki.dev/?tab=pricing";
const REPO_URL = "https://github.com/dev-centr/graphwiki";

const SCHEMA_LD = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "GraphWiki",
  applicationCategory: "DeveloperApplication",
  operatingSystem: "Cross-platform",
  url: SITE_URL,
  codeRepository: REPO_URL,
  description:
    "Brand-neutral, graph-powered federated wiki engine with two complete web interfaces (Modern Fluent and Classic Vector 2022), Cloudflare D1/Turso/SQLite adapters, multi-provider plain-text backups, and graduated licensing free up to 30 people.",
  offers: [
    {
      "@type": "Offer",
      name: "Free (1–30 people)",
      price: "0",
      priceCurrency: "USD",
    },
  ],
});

const HIGHLIGHTS = [
  {
    eyebrow: "Engine & Interfaces",
    title: "Graph-powered model, two complete UIs",
    body: "Store entities and relationships once without repeating yourself. Choose Modern Fluent or Classic Vector 2022 on top of the exact same decoupled engine.",
  },
  {
    eyebrow: "Portability & Backups",
    title: "Multi-database and plain-text backups",
    body: "Runs on Cloudflare D1, Turso/libSQL, or Node 24 node:sqlite by default — with an optional connected second-model GraphStore (Kuzu, FalkorDB, Neo4j, SurrealDB) when you cross 100k+ nodes or 5+ hop queries. Export schema, relationships, and history to Git, EC2, or cloud drives.",
  },
  {
    eyebrow: "Federation & Licensing",
    title: "Durable cross-wiki links, fair pricing",
    body: "Link across independent wikis with permissionless UUID maps that resist renames. Free forever for individuals and teams up to 30 people, with smooth graduated formulas afterward.",
  },
];

export default function GraphWikiIntroPage() {
  return (
    <div class="min-h-screen bg-background text-foreground">
      <Title>GraphWiki · DevCentr</Title>
      <Meta
        name="description"
        content="Brand-neutral graph-powered federated wiki engine by DevCentr — free up to 30 people, with Modern Fluent and Classic Vector 2022 interfaces."
      />
      <script type="application/ld+json">{SCHEMA_LD}</script>

      <main class="mx-auto max-w-5xl px-6 pb-16 pt-6 md:px-10 md:pb-24 md:pt-10">
        <PageTrail
          crumbs={[
            { label: "Assets", href: "/assets" },
            { label: "Apps", href: "/apps" },
            { label: categoryLabel.products, href: "/apps/products" },
            { label: "GraphWiki" },
          ]}
        />

        <div class="mt-6 flex items-center gap-4">
          <img
            src="/apps/logos/graphwiki.svg"
            alt="GraphWiki mark"
            width="48"
            height="48"
            class="size-12 shrink-0"
          />
          <div>
            <p class="eyebrow text-primary">Knowledge graph · Federated wiki</p>
            <h1 class="mt-1 font-display text-4xl font-semibold tracking-tight text-foreground md:text-5xl">
              GraphWiki
            </h1>
          </div>
        </div>

        <p class="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
          A brand-neutral, graph-powered wiki engine with switchable relationship views, two complete web interfaces
          (Modern Fluent and Classic Vector 2022), and durable Federation v1.1 cross-wiki links. Explore the full
          product site, live demos, and interactive pricing calculator on{" "}
          <a
            href={SITE_URL}
            target="_blank"
            rel="noopener noreferrer"
            class="text-primary underline underline-offset-4 hover:opacity-80"
          >
            graphwiki.dev
          </a>
          .
        </p>

        <div class="mt-7 flex flex-wrap gap-3">
          <Button
            as="a"
            href={SITE_URL}
            target="_blank"
            rel="noopener noreferrer"
            size="lg"
            class="rounded-full"
          >
            Open graphwiki.dev ↗
          </Button>
          <Button
            as="a"
            href={DEMO_URL}
            target="_blank"
            rel="noopener noreferrer"
            variant="outline"
            size="lg"
            class="rounded-full"
          >
            Live Demo (Ocean Wiki) ↗
          </Button>
          <Button
            as="a"
            href={PRICING_URL}
            target="_blank"
            rel="noopener noreferrer"
            variant="outline"
            size="lg"
            class="rounded-full"
          >
            Pricing &amp; Enterprise ↗
          </Button>
          <Button
            as="a"
            href={REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            variant="ghost"
            size="lg"
            class="rounded-full text-muted-foreground"
          >
            GitHub repo ↗
          </Button>
        </div>

        <section
          class="mt-14 grid gap-4 md:grid-cols-3"
          aria-label="GraphWiki highlights"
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
