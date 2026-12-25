import { For, Show, createSignal } from "solid-js";

import type { CatalogItem } from "~/lib/apps-catalog";
import { PageTrail } from "~/components/page-trail";
import { SiteFooter } from "~/components/site-footer";

export type CatalogTrailCrumb = { label: string; href?: string };

export function CatalogPage(props: {
  title: string;
  eyebrow: string;
  intro: string;
  items: CatalogItem[];
  trail?: CatalogTrailCrumb[];
}) {
  const [query, setQuery] = createSignal("");

  const crumbs = () =>
    props.trail ?? [
      { label: "Assets", href: "/assets" },
      { label: "Apps", href: "/apps" },
      { label: props.eyebrow },
    ];

  const filtered = () => {
    const q = query().trim().toLowerCase();
    if (!q) return props.items;
    return props.items.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        (item.tags ?? "").toLowerCase().includes(q),
    );
  };

  return (
    <>
      <main
        data-ui-check-page="directory"
        class="mx-auto w-full max-w-7xl flex-1 px-4 pb-20 pt-6 sm:px-6 md:pb-28 lg:px-10"
      >
        <PageTrail crumbs={crumbs()} />

        <div class="mt-6 flex flex-col gap-6 border-b border-[var(--border-subtle)] pb-10 md:flex-row md:items-end md:justify-between">
          <div class="max-w-2xl">
            <h1 class="font-display text-4xl font-semibold tracking-[-0.035em] text-[var(--text-primary)] md:text-5xl">
              {props.title}
            </h1>
            <p class="mt-3 text-base leading-relaxed text-[var(--text-muted)]">{props.intro}</p>
          </div>
          <label class="flex w-full flex-col gap-1.5 text-sm md:w-72">
            <span class="font-mono text-[11px] text-[var(--text-muted)]">
              Filter ({filtered().length})
            </span>
            <input
              type="search"
              value={query()}
              onInput={(e) => setQuery(e.currentTarget.value)}
              placeholder={`Search ${props.title.toLowerCase()}…`}
              class="h-11 rounded-[var(--radius-control)] border border-[var(--border-subtle)] bg-[var(--surface-elevated)] px-3 text-base text-[var(--text-primary)] placeholder:text-[var(--text-muted)] xl:h-10 xl:text-sm"
            />
          </label>
        </div>

        <Show
          when={filtered().length > 0}
          fallback={
            <p class="py-12 text-sm text-[var(--text-muted)]">
              No entries match “{query()}”. Clear the filter to browse all {props.items.length} items.
            </p>
          }
        >
          <ul class="divide-y divide-[var(--border-subtle)] border-b border-[var(--border-subtle)]">
            <For each={filtered()}>
              {(item) => (
                <li>
                  <a
                    href={item.href}
                    class="group flex flex-col gap-3 py-6 no-underline transition-colors hover:bg-[var(--surface-muted)] sm:flex-row sm:items-center sm:justify-between sm:gap-10 sm:px-3"
                    {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  >
                    <div class="flex min-w-0 items-start gap-4">
                      <Show when={item.logo}>
                        <img
                          src={item.logo}
                          alt=""
                          width={44}
                          height={44}
                          class="mt-0.5 size-11 shrink-0 rounded-[9px] object-contain"
                        />
                      </Show>
                      <div class="min-w-0">
                        <span class="font-display text-lg font-semibold tracking-tight text-[var(--text-primary)] group-hover:text-[var(--accent)] md:text-xl">
                          {item.name}
                        </span>
                        <Show when={item.tags}>
                          <span class="ml-2 font-mono text-[11px] text-[var(--text-muted)]">
                            {item.tags}
                          </span>
                        </Show>
                        <p class="mt-1.5 max-w-2xl text-sm leading-relaxed text-[var(--text-muted)]">
                          {item.summary}
                        </p>
                      </div>
                    </div>
                    <span class="shrink-0 font-mono text-xs font-medium text-[var(--accent)]">
                      {item.ideaSlug ? "Overview →" : item.external ? "Open ↗" : "View →"}
                    </span>
                  </a>
                </li>
              )}
            </For>
          </ul>
        </Show>
      </main>
      <SiteFooter />
    </>
  );
}
