import { Meta, Title } from "@solidjs/meta";

import { GithubMark } from "~/components/github-mark";
import { PageTrail } from "~/components/page-trail";
import { SiteFooter } from "~/components/site-footer";
import "~/components/arm-theme-demo/arm-demo.css";

const SCHEMA_LD = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Agent Rules Manager looks",
  url: "https://devcentr.org/demos/agent-rules-manager-material",
  description:
    "Compare the current Agent Rules Manager window with a Material redesign of the same Overview screen.",
});

export default function ArmLooksHub() {
  return (
    <>
      <Title>Agent Rules Manager looks · DevCentr</Title>
      <Meta
        name="description"
        content="Compare the current Agent Rules Manager window with a Material redesign of the same Overview screen."
      />
      <script type="application/ld+json">{SCHEMA_LD}</script>
      <main class="mx-auto w-full max-w-6xl flex-1 px-6 pb-16 pt-6 md:px-10">
        <div class="arm-demo-trail">
          <PageTrail
            crumbs={[
              { label: "DevCentr", href: "/" },
              { label: "Demos", href: "/demos" },
              { label: "Agent Rules Manager looks" },
            ]}
          />
        </div>
        <GithubMark href="https://github.com/dev-centr/agent-rules-manager" label="agent-rules-manager on GitHub" />
        <h1 class="mt-4 font-display text-4xl font-semibold tracking-tight">Agent Rules Manager looks</h1>
        <p class="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground md:text-base">
          Agent Rules Manager is the desktop window for layered agent rules. A Material theme would not only
          recolor that window. Material Design also changes type, corner shape, button style, and the left
          navigation. These previews keep the same Overview jobs so you can compare the current leather look
          with a Material redesign.
        </p>
        <ul class="mt-10 grid gap-6 md:grid-cols-3">
          <li>
            <a href="/demos/agent-rules-manager-material/current" class="block no-underline">
              <img
                src="/demos/arm-current-hero.png"
                alt="Current Agent Rules Manager window with a leather palette, Inter type, and a text sidebar."
                width={1122}
                height={585}
                class="pointer-events-none w-full rounded-md border border-border/60"
              />
              <span class="mt-3 block font-display text-xl font-semibold">Current look</span>
              <p class="mt-2 text-sm text-muted-foreground">
                Leather colors, Inter, compact title bar, and a labeled sidebar.
              </p>
            </a>
          </li>
          <li>
            <a href="/demos/agent-rules-manager-material/material" class="block no-underline">
              <img
                src="/demos/arm-material-hero.png"
                alt="Material redesign of Agent Rules Manager with Roboto type, a navigation drawer, and filled buttons."
                width={1122}
                height={585}
                class="pointer-events-none w-full rounded-md border border-border/60"
              />
              <span class="mt-3 block font-display text-xl font-semibold">Material look</span>
              <p class="mt-2 text-sm text-muted-foreground">
                Tonal surfaces, Roboto, a navigation drawer, and Material filled buttons.
              </p>
            </a>
          </li>
          <li>
            <a href="/demos/agent-rules-manager-material/compare" class="block no-underline">
              <img
                src="/demos/arm-compare-hero.png"
                alt="Current and Material Agent Rules Manager windows shown side by side."
                width={1122}
                height={585}
                class="pointer-events-none w-full rounded-md border border-border/60"
              />
              <span class="mt-3 block font-display text-xl font-semibold">Side by side</span>
              <p class="mt-2 text-sm text-muted-foreground">
                Both windows at once, with one light or dark switch for the preview.
              </p>
            </a>
          </li>
        </ul>
      </main>
      <SiteFooter />
    </>
  );
}
