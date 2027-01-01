import { For, Show } from "solid-js";
import { Meta, Title } from "@solidjs/meta";

import { DownloadCta } from "~/components/download-cta";
import { PageTrail } from "~/components/page-trail";
import { ProductIcon, StatusChip } from "~/components/product-icon";
import { SiteFooter } from "~/components/site-footer";
import { DEVHOME_DOWNLOADS, DEVHOME_PORTABLE } from "~/lib/product-downloads";
import { findProduct, productPath, statusLabel, type Product } from "~/lib/products";

const secondaryBtn =
  "inline-flex h-11 items-center justify-center rounded-full border border-border/80 bg-background/40 px-8 font-mono text-xs font-medium caps tracking-[0.16em] text-foreground backdrop-blur-sm transition-colors hover:bg-accent hover:text-accent-foreground";
const primaryBtn =
  "inline-flex h-11 items-center justify-center rounded-full bg-primary px-8 font-mono text-xs font-medium caps tracking-[0.16em] text-primary-foreground transition-colors hover:bg-primary/90";

function isExternal(href: string) {
  return /^https?:/.test(href);
}

/** One template for every product page: hero, what it does, screenshot, install, docs, related. */
export function ProductPage(props: { product: Product }) {
  const p = () => props.product;
  const available = () => p().status !== "upcoming";
  const related = () =>
    p()
      .related.map((s) => findProduct(s))
      .filter((x): x is Product => !!x);

  return (
    <main>
      <Title>{`${p().name} — DevCentr`}</Title>
      <Meta name="description" content={p().metaDescription} />

      <section class="border-b border-border/60">
        <div class="mx-auto max-w-6xl px-6 py-12 md:px-10 md:py-20">
          <PageTrail
            crumbs={[
              { label: "Products", href: "/products" },
              { label: p().name },
            ]}
          />
          <div class="mt-8 flex items-start gap-5 md:gap-7">
            <ProductIcon name={p().name} logo={p().logo} size="lg" />
            <div class="min-w-0">
              <div class="flex flex-wrap items-center gap-3">
                <p class="eyebrow text-primary">{p().group}</p>
                <StatusChip status={p().status} label={statusLabel[p().status] + (p().version && available() ? " · v" + p().version : "")} />
              </div>
              <h1 class="mt-4 max-w-3xl font-display text-4xl font-semibold tracking-tight text-foreground md:text-6xl">
                {p().name}
              </h1>
            </div>
          </div>
          <p class="mt-6 max-w-xl font-display text-xl font-medium leading-snug tracking-tight text-foreground/90 md:text-2xl">
            {p().tagline}
          </p>
          <p class="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground md:text-[1.05rem]">{p().summary}</p>
          <Show when={p().statusNote}>
            <p class="mt-4 max-w-xl border-l-2 border-primary/60 pl-4 text-sm text-muted-foreground">{p().statusNote}</p>
          </Show>
          <div class="mt-10 flex flex-wrap items-center gap-3">
            <Show
              when={p().install.cta === "home"}
              fallback={
                <Show
                  when={p().install.href}
                  fallback={
                    <button type="button" class={primaryBtn + " disabled:opacity-50"} disabled>
                      {p().install.label}
                    </button>
                  }
                >
                  <a href={p().install.href} class={primaryBtn} {...(isExternal(p().install.href!) ? { rel: "noopener noreferrer" } : {})}>
                    {p().install.label}
                  </a>
                </Show>
              }
            >
              <a href="#get-home" class={primaryBtn}>{p().install.label}</a>
            </Show>
            <Show when={p().docs}>
              {(d) => (
                <a href={d().href} class={secondaryBtn}>
                  {d().label}
                </a>
              )}
            </Show>
          </div>
        </div>
      </section>

      <section class="border-b border-border/60">
        <div class="mx-auto max-w-6xl px-6 py-16 md:px-10 md:py-24">
          <p class="eyebrow">What it does</p>
          <ul class="mt-10 grid gap-10 md:grid-cols-2">
            <For each={p().does}>
              {(d, i) => (
                <li class="border-t border-border/70 pt-6">
                  <p class="font-mono text-[11px] caps tracking-[0.18em] text-primary">{String(i() + 1).padStart(2, "0")}</p>
                  <h2 class="mt-2 font-display text-xl font-semibold tracking-tight">{d.title}</h2>
                  <p class="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground md:text-base">{d.body}</p>
                </li>
              )}
            </For>
          </ul>
          <p class="mt-12 font-mono text-xs text-muted-foreground">Platforms: {p().platforms}</p>
        </div>
      </section>

      <Show when={p().screenshot}>
        {(s) => (
          <section class="border-b border-border/60" aria-label={`${p().name} screenshot`}>
            <div class="mx-auto max-w-6xl px-6 py-16 md:px-10 md:py-20">
              <img
                src={s().src}
                alt={s().alt}
                width={s().width}
                height={s().height}
                class="block w-full rounded-lg border border-border/70 shadow-[0_28px_80px_-36px_rgba(0,0,0,0.65)]"
                loading="eager"
                decoding="async"
              />
              <p class="mt-6 text-center font-mono text-[11px] caps tracking-[0.18em] text-muted-foreground">{s().caption}</p>
            </div>
          </section>
        )}
      </Show>

      <section class="border-b border-border/60" id="download">
        <div class="mx-auto max-w-6xl px-6 py-16 md:px-10 md:py-24">
          <p class="eyebrow">{available() ? "Download and install" : "Availability"}</p>
          <div class="mt-8">
            <Show
              when={p().install.cta === "home"}
              fallback={
                <>
                  <Show when={!available()}>
                    <p class="max-w-xl text-muted-foreground">{p().install.note ?? "Not released yet."}</p>
                  </Show>
                  <Show when={available()}>
                    <Show when={p().install.href}>
                      <a href={p().install.href} class={primaryBtn} {...(isExternal(p().install.href!) ? { rel: "noopener noreferrer" } : {})}>
                        {p().install.label}
                      </a>
                    </Show>
                    <Show when={p().install.note}>
                      <p class="mt-4 max-w-xl text-sm text-muted-foreground">{p().install.note}</p>
                    </Show>
                  </Show>
                </>
              }
            >
              <DownloadCta
                label={p().install.label}
                owner="dev-centr"
                repo="vibrato"
                downloads={DEVHOME_DOWNLOADS}
                portables={DEVHOME_PORTABLE}
                anchor="get-home"
              />
              <Show when={p().install.note}>
                <p class="mt-4 max-w-xl text-sm text-muted-foreground">{p().install.note}</p>
              </Show>
            </Show>
            <Show when={available() && p().install.commands.length > 0}>
              <dl class="mt-8 grid gap-4 font-mono text-xs">
                <For each={p().install.commands}>
                  {(c) => (
                    <div>
                      <dt class="text-muted-foreground">{c.label}</dt>
                      <dd class="mt-1">
                        <code class="rounded bg-foreground/[0.06] px-2 py-1 text-foreground">{c.cmd}</code>
                      </dd>
                    </div>
                  )}
                </For>
              </dl>
            </Show>
            <ul class="mt-8 flex flex-wrap gap-x-8 gap-y-2 text-sm">
              <For each={p().links}>
                {(l) => (
                  <li>
                    <a class="text-primary underline-offset-4 hover:underline" href={l.href}>
                      {l.label}
                    </a>
                  </li>
                )}
              </For>
              <Show when={p().repo}>
                <li>
                  <a class="text-primary underline-offset-4 hover:underline" href={p().repo}>
                    Source on GitHub
                  </a>
                </li>
              </Show>
              <Show when={p().docs}>
                {(d) => (
                  <li>
                    <a class="text-primary underline-offset-4 hover:underline" href={d().href}>
                      {d().label}
                    </a>
                  </li>
                )}
              </Show>
            </ul>
          </div>
        </div>
      </section>

      <section>
        <div class="mx-auto max-w-6xl px-6 py-16 md:px-10 md:py-20">
          <p class="eyebrow">Related</p>
          <ul class="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <For each={related()}>
              {(r) => (
                <li>
                  <a href={productPath(r.slug)} class="flex items-center gap-4 rounded-lg border border-border/70 p-4 no-underline transition-colors hover:border-primary/60">
                    <ProductIcon name={r.name} logo={r.logo} />
                    <span class="min-w-0">
                      <span class="block font-display text-lg font-semibold tracking-tight text-foreground">{r.name}</span>
                      <span class="block truncate text-sm text-muted-foreground">{r.tagline}</span>
                    </span>
                  </a>
                </li>
              )}
            </For>
          </ul>
          <p class="mt-10 text-sm">
            <a class="text-primary underline-offset-4 hover:underline" href="/products">
              All products
            </a>
          </p>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
