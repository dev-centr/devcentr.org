import { For, Show } from "solid-js";
import { Meta, Title } from "@solidjs/meta";

import { PageTrail } from "~/components/page-trail";
import { ProductIcon, StatusChip } from "~/components/product-icon";
import { SiteFooter } from "~/components/site-footer";
import { productGroups, productPath, statusLabel } from "~/lib/products";

export default function ProductsIndex() {
  return (
    <main>
      <Title>Products — DevCentr</Title>
      <Meta
        name="description"
        content="The DevCentr apps, Windows utilities, command-line tools and D libraries, with what each one does, whether it is released, and where to get it."
      />
      <div class="mx-auto max-w-6xl px-6 pb-20 pt-6 md:px-10 md:pb-28">
        <PageTrail crumbs={[{ label: "Home", href: "/" }, { label: "Products" }]} />
        <h1 class="mt-4 font-display text-4xl font-semibold tracking-tight md:text-5xl">Products</h1>
        <p class="mt-4 max-w-2xl text-muted-foreground">
          Everything DevCentr builds, with its release status. Start with DevCentr Home, then open the apps you need from there.
        </p>
        <For each={productGroups()}>
          {(g) => (
            <section class="mt-14" aria-labelledby={`group-${g.name.replaceAll(" ", "-").toLowerCase()}`}>
              <h2 id={`group-${g.name.replaceAll(" ", "-").toLowerCase()}`} class="eyebrow">
                {g.name}
              </h2>
              <ul class="mt-4 divide-y divide-border/70 border-y border-border/70">
                <For each={g.items}>
                  {(p) => (
                    <li>
                      <a
                        href={productPath(p.slug)}
                        class="group flex flex-col gap-3 py-6 no-underline sm:flex-row sm:items-center sm:justify-between sm:gap-10"
                      >
                        <div class="flex min-w-0 items-start gap-4">
                          <ProductIcon name={p.name} logo={p.logo} />
                          <div>
                            <div class="flex flex-wrap items-center gap-3">
                              <span class="font-display text-xl font-semibold tracking-tight text-foreground group-hover:text-primary md:text-2xl">
                                {p.name}
                              </span>
                              <StatusChip status={p.status} label={statusLabel[p.status]} />
                            </div>
                            <p class="mt-2 max-w-xl text-sm text-muted-foreground md:text-base">{p.tagline}</p>
                            <Show when={p.status === "upcoming" && p.statusNote}>
                              <p class="mt-1 text-xs text-muted-foreground">{p.statusNote}</p>
                            </Show>
                          </div>
                        </div>
                        <span class="shrink-0 font-mono text-[11px] caps tracking-[0.16em] text-muted-foreground">View →</span>
                      </a>
                    </li>
                  )}
                </For>
              </ul>
            </section>
          )}
        </For>
      </div>
      <SiteFooter />
    </main>
  );
}
