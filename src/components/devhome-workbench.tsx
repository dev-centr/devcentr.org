import { For, createSignal } from "solid-js";

import { SUITE_APPS } from "~/lib/suite-apps";

type TabId = "home" | "tools" | "environments" | "storage" | "vibrato";

const TABS: { id: TabId; label: string; hint: string }[] = [
  { id: "home", label: "Home", hint: "Launcher" },
  { id: "tools", label: "Tools", hint: "CLIs & daemons" },
  { id: "environments", label: "Environments", hint: "Advisor & WSL" },
  { id: "storage", label: "Storage", hint: "Drives & cache" },
  { id: "vibrato", label: "Vibrato", hint: "AI workspace" },
];

const HOME_TILES = SUITE_APPS.filter((a) =>
  ["vibrato", "projects", "meditation", "uniconfig", "rundock", "gent-mail", "chat-atlas", "pathman"].includes(
    a.id,
  ),
);

const TOOL_ROWS = [
  { name: "ldc2", role: "D compiler", version: "1.40.0", status: "Installed" },
  { name: "pnpm", role: "Node package manager", version: "11.22.0", status: "Installed" },
  { name: "git", role: "Version control", version: "2.56", status: "Installed" },
  { name: "rundock", role: "Local server dock", version: "0.1.18", status: "Running" },
  { name: "helpersd", role: "DevHome probe daemon", version: "0.7.0", status: "Healthy" },
  { name: "equivalence", role: "Rule-driven CLI catalog", version: "0.5", status: "Synced" },
];

const CACHE_ROWS = [
  { target: "Z:\\code\\**\\.dub", kind: "D build caches", size: "6.4 GB", percent: 58 },
  { target: "Z:\\code\\**\\node_modules", kind: "JS dependencies", size: "3.1 GB", percent: 28 },
  { target: "Z:\\code\\**\\target", kind: "Rust / Cargo outputs", size: "1.5 GB", percent: 14 },
];

const VIBRATO_MODULES = [
  { name: "Rules Editor", desc: "Compose layered agent instructions across workspaces and sync skills." },
  { name: "Chat Search", desc: "Hybrid FTS5 + dense vector search powered by Chat Atlas IPC." },
  { name: "Task List", desc: "Track queued, active, and blocked agent work via dropin." },
  { name: "AI Stack & Providers", desc: "Configure clients, role topologies, Context7 docs, and changelogs." },
];

/**
 * Product-shaped CSS/HTML replica of the DevHome desktop shell.
 * All panels stay on one fixed outer height so switching tabs never jumps the page.
 */
export function DevHomeWorkbench() {
  const [tab, setTab] = createSignal<TabId>("home");

  return (
    <div class="overflow-hidden rounded-[var(--radius-panel)] border border-[var(--border-subtle)] bg-[var(--surface-elevated)]">
      {/* Window title bar */}
      <div class="flex items-center justify-between gap-4 border-b border-[var(--border-subtle)] bg-[var(--surface-muted)] px-4 py-2.5">
        <div class="flex items-center gap-2.5">
          <img
            src="/apps/logos/devhome.svg"
            alt=""
            width={18}
            height={18}
            class="size-[18px] rounded-[4px] object-contain"
          />
          <span class="font-display text-xs font-semibold tracking-tight text-[var(--text-primary)]">
            DevHome
          </span>
          <span class="font-mono text-[11px] text-[var(--text-muted)]">v0.7.0</span>
        </div>
        <div class="hidden items-center gap-3 font-mono text-[11px] text-[var(--text-muted)] sm:flex">
          <span>CODE_ROOT: Z:\code</span>
          <span aria-hidden="true">·</span>
          <span class="text-[var(--accent)]">Theme synced</span>
        </div>
      </div>

      {/* Main split body */}
      <div class="grid md:grid-cols-[200px_1fr]">
        {/* Navigation rail */}
        <div
          role="tablist"
          aria-label="DevHome areas"
          class="flex gap-1 overflow-x-auto border-b border-[var(--border-subtle)] bg-[var(--surface-primary)] p-2 md:flex-col md:overflow-visible md:border-b-0 md:border-r md:p-3"
        >
          <For each={TABS}>
            {(item) => {
              const active = () => tab() === item.id;
              return (
                <button
                  type="button"
                  role="tab"
                  aria-selected={active()}
                  onClick={() => setTab(item.id)}
                  class={`flex shrink-0 items-center justify-between gap-2 rounded-[var(--radius-control)] px-3 py-2 text-left text-sm transition-colors md:w-full ${
                    active()
                      ? "bg-[var(--accent-soft)] font-semibold text-[var(--accent)]"
                      : "font-medium text-[var(--text-muted)] hover:bg-[var(--surface-muted)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  <span>{item.label}</span>
                  <span class="hidden font-mono text-[10px] opacity-75 md:inline">{item.hint}</span>
                </button>
              );
            }}
          </For>
        </div>

        {/* All panes share one grid cell so the shell keeps the tallest tab height. */}
        <div class="grid">
          <For each={TABS}>
            {(item) => {
              const active = () => tab() === item.id;
              return (
                <div
                  role="tabpanel"
                  aria-hidden={!active()}
                  class={`col-start-1 row-start-1 flex flex-col justify-between p-5 sm:p-6 ${
                    active() ? "" : "invisible pointer-events-none"
                  }`}
                >
                  <div>
                    <div class="mb-5 flex flex-wrap items-baseline justify-between gap-2">
                      <h3 class="font-display text-xl font-semibold tracking-tight text-[var(--text-primary)]">
                        {item.label}
                      </h3>
                      <span class="font-mono text-[11px] text-[var(--text-muted)]">
                        Interactive preview · {item.hint}
                      </span>
                    </div>

                    {item.id === "home" ? (
                      <div class="grid grid-cols-2 gap-3 lg:grid-cols-4">
                        <For each={HOME_TILES}>
                          {(app) => (
                            <a
                              href={app.href}
                              target={app.external ? "_blank" : undefined}
                              rel={app.external ? "noopener noreferrer" : undefined}
                              tabindex={active() ? undefined : -1}
                              class="group flex flex-col gap-2.5 rounded-[var(--radius-control)] border border-[var(--border-subtle)] bg-[var(--surface-primary)] p-3.5 no-underline transition-colors hover:border-[var(--accent)]"
                            >
                              <img
                                src={app.logo}
                                alt=""
                                width={34}
                                height={34}
                                class="size-[34px] rounded-[7px] object-contain"
                              />
                              <div class="min-w-0">
                                <p class="truncate font-display text-sm font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent)]">
                                  {app.name}
                                </p>
                                <p class="truncate text-[11px] text-[var(--text-muted)]">{app.role}</p>
                              </div>
                            </a>
                          )}
                        </For>
                      </div>
                    ) : null}

                    {item.id === "tools" ? (
                      <div class="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
                        <For each={TOOL_ROWS}>
                          {(row) => (
                            <div class="grid grid-cols-[1fr_auto] items-center gap-4 py-2.5 sm:grid-cols-[140px_1fr_90px_80px]">
                              <span class="font-mono text-xs font-medium text-[var(--text-primary)]">
                                {row.name}
                              </span>
                              <span class="hidden text-xs text-[var(--text-muted)] sm:inline">
                                {row.role}
                              </span>
                              <span class="hidden font-mono text-xs text-[var(--text-muted)] sm:inline">
                                {row.version}
                              </span>
                              <span class="text-right font-mono text-xs font-medium text-[var(--accent)]">
                                {row.status}
                              </span>
                            </div>
                          )}
                        </For>
                      </div>
                    ) : null}

                    {item.id === "environments" ? (
                      <div class="space-y-4">
                        <div class="grid gap-3 sm:grid-cols-2">
                          <div class="rounded-[var(--radius-control)] border border-[var(--border-subtle)] bg-[var(--surface-primary)] p-4">
                            <p class="font-mono text-[11px] text-[var(--text-muted)]">Stack Advisor path</p>
                            <p class="mt-2 font-display text-sm font-semibold text-[var(--text-primary)]">
                              Windows x64 → Native → D → LDC
                            </p>
                            <p class="mt-1 text-xs text-[var(--text-muted)]">
                              Backed by the exact same KDL definitions published online.
                            </p>
                          </div>
                          <div class="rounded-[var(--radius-control)] border border-[var(--border-subtle)] bg-[var(--surface-primary)] p-4">
                            <p class="font-mono text-[11px] text-[var(--text-muted)]">WSL &amp; ecosystems</p>
                            <p class="mt-2 font-display text-sm font-semibold text-[var(--text-primary)]">
                              Ubuntu 24.04 · Flutter SDK
                            </p>
                            <p class="mt-1 text-xs text-[var(--text-muted)]">
                              Inspect active distros, toolchain pins, and cross-build targets.
                            </p>
                          </div>
                        </div>
                        <p class="text-xs leading-relaxed text-[var(--text-muted)]">
                          Want to explore compatibility rules before installing anything? Open the
                          interactive{" "}
                          <a
                            href="/stack-advisor"
                            tabindex={active() ? undefined : -1}
                            class="font-medium text-[var(--accent)] underline underline-offset-2"
                          >
                            Stack Advisor
                          </a>{" "}
                          right in your browser.
                        </p>
                      </div>
                    ) : null}

                    {item.id === "storage" ? (
                      <div class="space-y-4">
                        <div>
                          <div class="mb-1.5 flex items-baseline justify-between text-xs">
                            <span class="font-mono font-medium text-[var(--text-primary)]">
                              Z:\code (ReFS · Code)
                            </span>
                            <span class="font-mono text-[var(--text-muted)]">11.0 GB reclaimable caches</span>
                          </div>
                          <div class="h-2.5 w-full overflow-hidden rounded-full bg-[var(--surface-muted)]">
                            <div class="h-full w-[62%] rounded-full bg-[var(--accent)]" />
                          </div>
                        </div>
                        <div class="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
                          <For each={CACHE_ROWS}>
                            {(row) => (
                              <div class="flex items-center justify-between gap-4 py-3 text-xs">
                                <div class="min-w-0">
                                  <p class="truncate font-mono text-[var(--text-primary)]">{row.target}</p>
                                  <p class="text-[var(--text-muted)]">{row.kind}</p>
                                </div>
                                <span class="shrink-0 font-mono font-medium text-[var(--text-primary)]">
                                  {row.size}
                                </span>
                              </div>
                            )}
                          </For>
                        </div>
                      </div>
                    ) : null}

                    {item.id === "vibrato" ? (
                      <div class="grid gap-3 sm:grid-cols-2">
                        <For each={VIBRATO_MODULES}>
                          {(mod) => (
                            <div class="rounded-[var(--radius-control)] border border-[var(--border-subtle)] bg-[var(--surface-primary)] p-4">
                              <p class="font-display text-sm font-semibold text-[var(--text-primary)]">
                                {mod.name}
                              </p>
                              <p class="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
                                {mod.desc}
                              </p>
                            </div>
                          )}
                        </For>
                      </div>
                    ) : null}
                  </div>

                  <div class="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-3.5 text-xs">
                    <span class="text-[var(--text-muted)]">
                      One window coordinates discovery, themes, and launch overlays.
                    </span>
                    <a
                      href={item.id === "vibrato" ? "/vibrato" : "/devhome"}
                      tabindex={active() ? undefined : -1}
                      class="font-mono font-medium text-[var(--accent)] no-underline hover:underline"
                    >
                      {item.id === "vibrato" ? "Explore Vibrato →" : "Download DevHome →"}
                    </a>
                  </div>
                </div>
              );
            }}
          </For>
        </div>
      </div>
    </div>
  );
}
