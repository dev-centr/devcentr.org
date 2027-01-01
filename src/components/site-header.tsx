import { useLocation } from "@solidjs/router";
import { For, Show, createSignal, onCleanup, onMount } from "solid-js";

import { LogoMark } from "~/components/logo-mark";
import { ModeToggle } from "~/components/mode-toggle";

type NavItem = {
  label: string;
  href: string;
  external?: boolean;
  matchPrefixes?: string[];
};

const primaryNav: NavItem[] = [
  { label: "DevHome", href: "/devhome", matchPrefixes: ["/devhome", "/vibrato"] },
  { label: "Apps", href: "/apps", matchPrefixes: ["/apps", "/assets", "/ideas", "/gent-mail", "/themed-svg-studio", "/resting-lanczos"] },
  { label: "Stack Advisor", href: "/stack-advisor", matchPrefixes: ["/stack-advisor", "/toolchain-"] },
  { label: "Skills", href: "/skills", matchPrefixes: ["/skills", "/templates", "/extensions"] },
  { label: "Blog", href: "/blog", matchPrefixes: ["/blog", "/news", "/changelog"] },
  { label: "Docs", href: "https://docs.devcentr.org", external: true },
];

const drawerGroups = [
  {
    heading: "Suite",
    links: [
      { label: "DevHome", href: "/devhome" },
      { label: "Vibrato", href: "/vibrato" },
      { label: "Gent Mail", href: "/gent-mail" },
      { label: "Apps & catalog", href: "/apps/products" },
    ],
  },
  {
    heading: "Tools",
    links: [
      { label: "Stack Advisor", href: "/stack-advisor" },
      { label: "Agent skills", href: "/skills" },
      { label: "Extensions store", href: "/extensions" },
      { label: "Standards", href: "/assets/standards" },
    ],
  },
  {
    heading: "Writing & help",
    links: [
      { label: "Documentation", href: "https://docs.devcentr.org", external: true },
      { label: "Blog", href: "/blog" },
      { label: "News", href: "/news" },
      { label: "Changelog", href: "/changelog" },
      { label: "Help", href: "/help" },
      { label: "Status", href: "/status" },
      { label: "GitHub", href: "https://github.com/dev-centr", external: true },
    ],
  },
] as const;

export function SiteHeader() {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = createSignal(false);

  const isActive = (item: NavItem) => {
    if (item.external) return false;
    const path = location.pathname;
    if (path === item.href) return true;
    return (item.matchPrefixes ?? []).some((prefix) => path.startsWith(prefix));
  };

  onMount(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && menuOpen()) setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    onCleanup(() => window.removeEventListener("keydown", onKeyDown));
  });

  return (
    <header
      class="sticky top-0 z-40 w-full border-b border-[var(--border-subtle)] backdrop-blur-md"
      style={{ "background-color": "color-mix(in srgb, var(--surface-primary) 88%, transparent)" }}
    >
      <div class="mx-auto flex h-14 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:h-16 lg:px-10">
        <a
          href="/"
          class="group flex shrink-0 items-center gap-2.5 text-[var(--text-primary)] no-underline"
          onClick={() => setMenuOpen(false)}
        >
          <LogoMark class="size-7 text-[var(--accent)] transition-transform duration-500 group-hover:rotate-12" />
          <span class="font-display text-[1.05rem] font-semibold tracking-tight">DevCentr</span>
        </a>

        <nav class="hidden items-center gap-1 lg:flex" aria-label="Primary">
          <For each={primaryNav}>
            {(item) => {
              const active = () => isActive(item);
              return (
                <a
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  aria-current={active() ? "page" : undefined}
                  class={`relative inline-flex h-10 items-center whitespace-nowrap rounded-[var(--radius-control)] px-3 text-sm font-medium no-underline transition-colors ${
                    active()
                      ? "text-[var(--text-primary)]"
                      : "text-[var(--text-muted)] hover:bg-[var(--surface-muted)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {item.label}
                  <Show when={active()}>
                    <span
                      aria-hidden="true"
                      class="absolute inset-x-3 -bottom-[12px] h-[2px] bg-[var(--accent)]"
                    />
                  </Show>
                </a>
              );
            }}
          </For>
        </nav>

        <div class="flex shrink-0 items-center gap-2">
          <ModeToggle />

          <a
            href="/devhome"
            class="hidden h-9 shrink-0 items-center justify-center whitespace-nowrap rounded-[var(--radius-button)] bg-[var(--accent)] px-4 text-sm font-semibold text-[var(--accent-ink)] no-underline transition-opacity hover:opacity-90 lg:inline-flex"
          >
            Get DevHome
          </a>

          <button
            type="button"
            aria-label={menuOpen() ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen()}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMenuOpen((v) => !v)}
            class="inline-flex size-10 shrink-0 items-center justify-center rounded-[var(--radius-button)] border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] lg:hidden"
          >
            <Show
              when={menuOpen()}
              fallback={
                <svg viewBox="0 0 24 24" class="size-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true">
                  <path d="M4 7h16M4 12h16M4 17h16" />
                </svg>
              }
            >
              <svg viewBox="0 0 24 24" class="size-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </Show>
          </button>
        </div>
      </div>

      <Show when={menuOpen()}>
        <div
          class="fixed inset-x-0 top-14 bottom-0 z-30 bg-black/40 lg:hidden"
          aria-hidden="true"
          onClick={() => setMenuOpen(false)}
        />
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          class="absolute inset-x-0 top-14 z-40 max-h-[calc(100dvh-3.5rem)] overflow-y-auto border-b border-[var(--border-strong)] bg-[var(--surface-primary)] px-4 pb-8 pt-5 lg:hidden"
        >
          <div class="mb-6 flex justify-center">
            <a
              href="/devhome"
              onClick={() => setMenuOpen(false)}
              class="inline-flex h-9 items-center gap-2 rounded-[var(--radius-button)] border border-[var(--accent)] bg-black px-3 text-sm font-semibold text-white no-underline transition-opacity hover:opacity-90"
            >
              <img src="/apps/logos/devhome.svg" alt="" class="size-5 shrink-0 rounded-[4px]" />
              Download DevHome
            </a>
          </div>
          <div class="grid gap-6 sm:grid-cols-3">
            <For each={drawerGroups}>
              {(group) => (
                <div>
                  <p class="mb-2 text-[13px] font-medium text-[var(--text-muted)]">
                    {group.heading}
                  </p>
                  <ul class="space-y-1">
                    <For each={group.links}>
                      {(link) => (
                        <li>
                          <a
                            href={link.href}
                            target={"external" in link && link.external ? "_blank" : undefined}
                            rel={"external" in link && link.external ? "noopener noreferrer" : undefined}
                            onClick={() => setMenuOpen(false)}
                            class="flex min-h-10 items-center rounded-[var(--radius-control)] px-2 text-[0.95rem] font-medium text-[var(--text-primary)] no-underline transition-colors hover:bg-[var(--surface-muted)] hover:text-[var(--accent)]"
                          >
                            {link.label}
                          </a>
                        </li>
                      )}
                    </For>
                  </ul>
                </div>
              )}
            </For>
          </div>
        </nav>
      </Show>
    </header>
  );
}
