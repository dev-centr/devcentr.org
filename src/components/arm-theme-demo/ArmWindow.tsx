import { For, Show, createSignal } from "solid-js";

export type ArmLook = "current" | "material";
export type ArmScheme = "light" | "dark";
type ArmView = "overview" | "harnesses" | "rules";

const NAV: Array<{ id: ArmView; label: string }> = [
  { id: "overview", label: "Overview" },
  { id: "harnesses", label: "Harnesses" },
  { id: "rules", label: "Rules" },
];

function NavIcon(props: { id: ArmView }) {
  if (props.id === "overview") {
    return (
      <svg class="arm-nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
        <rect x="4" y="4" width="7" height="7" rx="1.5" />
        <rect x="13" y="4" width="7" height="7" rx="1.5" />
        <rect x="4" y="13" width="7" height="7" rx="1.5" />
        <rect x="13" y="13" width="7" height="7" rx="1.5" />
      </svg>
    );
  }
  if (props.id === "harnesses") {
    return (
      <svg class="arm-nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
        <path d="M5 7h14M5 12h14M5 17h10" />
      </svg>
    );
  }
  return (
    <svg class="arm-nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
      <path d="M7 4h10v16H7z" />
      <path d="M10 8h4M10 12h4" />
    </svg>
  );
}

export function ArmWindow(props: { look: ArmLook; scheme: ArmScheme }) {
  const [view, setView] = createSignal<ArmView>("overview");
  const [notice, setNotice] = createSignal("");
  const [navMode, setNavMode] = createSignal<"drawer" | "rail">("drawer");

  const act = (label: string) => setNotice(`${label} stays a preview in this demo.`);
  const drawerOpen = () => props.look === "material" && navMode() === "drawer";

  return (
    <div
      class="arm-window"
      data-look={props.look}
      data-scheme={props.scheme}
      data-nav={props.look === "material" ? navMode() : undefined}
    >
      <header class="arm-caption">
        <div class="arm-brand">
          <img src="/brand/agent-rules-manager-glyph.svg" alt="" />
          <strong>Agent Rules Manager</strong>
        </div>
        <div class="arm-caption-actions">
          <button type="button" class="arm-btn" onClick={() => act("Bootstrap an Agent")}>
            Bootstrap an Agent
          </button>
          <div class="arm-win-controls" aria-hidden="true">
            <span>—</span>
            <span>□</span>
            <span>×</span>
          </div>
        </div>
      </header>

      <div class="arm-body">
        <aside class="arm-rail">
          <Show when={props.look === "material"}>
            <button
              type="button"
              class="arm-nav-toggle"
              aria-expanded={drawerOpen()}
              aria-label={drawerOpen() ? "Collapse navigation" : "Expand navigation"}
              onClick={() => setNavMode(navMode() === "drawer" ? "rail" : "drawer")}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                <path d="M5 7h14M5 12h14M5 17h14" />
              </svg>
              <span class="arm-nav-toggle-label">Menu</span>
            </button>
          </Show>
          <nav class="arm-nav" aria-label="Main navigation">
            <For each={NAV}>
              {(item) => (
                <button
                  type="button"
                  aria-current={view() === item.id ? "page" : undefined}
                  onClick={() => setView(item.id)}
                >
                  <NavIcon id={item.id} />
                  <span class="arm-nav-label">{item.label}</span>
                  <Show when={item.id === "overview"}>
                    <span class="arm-chip arm-chip-warn">2</span>
                  </Show>
                </button>
              )}
            </For>
          </nav>
          <div class="arm-engine">
            <div class="arm-engine-row">
              <span>Engine</span>
              <span class="arm-chip arm-chip-ok">Live</span>
            </div>
            <div class="arm-mono" style={{ "margin-top": "6px" }}>
              seq 184
            </div>
          </div>
        </aside>

        <main class="arm-main">
          <Show when={notice()}>
            <div class="arm-notice" role="status">
              {notice()}
            </div>
          </Show>

          <Show when={view() === "overview"}>
            <h1>Overview</h1>
            <p class="arm-lede">
              Catalog, guard, compose, and sync layered agent rules, skills, and AgentWorkspace state.
            </p>
            <div class="arm-toolbar">
              <button type="button" class="arm-btn" onClick={() => act("Refresh")}>
                Refresh
              </button>
              <button type="button" class="arm-btn" onClick={() => act("Fetch Remotes")}>
                Fetch Remotes
              </button>
              <button type="button" class="arm-btn arm-btn-primary" onClick={() => act("Sync All Harnesses")}>
                Sync All Harnesses
              </button>
              <button type="button" class="arm-btn" onClick={() => act("Compose Rules")}>
                Compose Rules
              </button>
            </div>
            <div class="arm-metrics">
              <article class="arm-card">
                <div class="arm-kicker">Engine & Profile</div>
                <div class="arm-metric-value">
                  default
                  <span class="arm-chip arm-chip-ok">Live</span>
                </div>
                <p>localhost · watching</p>
              </article>
              <article class="arm-card">
                <div class="arm-kicker">Rules Repos</div>
                <div class="arm-metric-value">
                  4 tracked
                  <span class="arm-chip arm-chip-warn">1 pending</span>
                </div>
                <p>Remote fetch and pre-pull guard</p>
              </article>
              <article class="arm-card">
                <div class="arm-kicker">Harnesses & Skills</div>
                <div class="arm-metric-value">
                  5 harnesses
                  <span class="arm-chip arm-chip-warn">1 drifted</span>
                </div>
                <p>38 skills across discovery roots</p>
              </article>
              <article class="arm-card">
                <div class="arm-kicker">AgentWorkspace Scratch</div>
                <div class="arm-metric-value">
                  12.4 MB
                  <span class="arm-chip arm-chip-ok">Junction OK</span>
                </div>
                <p>86 files</p>
              </article>
            </div>
            <div class="arm-split">
              <article class="arm-card">
                <h2>Tracked Rules Repos</h2>
                <p>Inspect incoming diffs before pulling.</p>
                <ul class="arm-list">
                  <li>
                    <span>dev-centr/agent-rules</span>
                    <span class="arm-chip arm-chip-ok">Clean</span>
                  </li>
                  <li>
                    <span>AMDphreak/agent-rules</span>
                    <span class="arm-chip arm-chip-warn">Behind 1</span>
                  </li>
                </ul>
              </article>
              <article class="arm-card">
                <h2>Harness drift</h2>
                <p>Discovery installs compared with the catalog.</p>
                <ul class="arm-list">
                  <li>
                    <span>cursor</span>
                    <span class="arm-chip arm-chip-ok">In sync</span>
                  </li>
                  <li>
                    <span>claude</span>
                    <span class="arm-chip arm-chip-warn">Behind</span>
                  </li>
                </ul>
              </article>
            </div>
          </Show>

          <Show when={view() === "harnesses"}>
            <h1>Harnesses</h1>
            <p class="arm-lede">Each harness has its own discovery install. Sync repairs junctions and stamps.</p>
            <div class="arm-split">
              <article class="arm-card">
                <h2>cursor</h2>
                <p>skills-set/2027.01.01.1</p>
                <ul class="arm-list">
                  <li>
                    <span>Discovery</span>
                    <span class="arm-chip arm-chip-ok">Linked</span>
                  </li>
                </ul>
              </article>
              <article class="arm-card">
                <h2>claude</h2>
                <p>Catalog skill missing from discovery.</p>
                <button type="button" class="arm-btn arm-btn-primary" onClick={() => act("Sync claude")}>
                  Sync harness
                </button>
              </article>
            </div>
          </Show>

          <Show when={view() === "rules"}>
            <h1>Rules & Layers</h1>
            <p class="arm-lede">Organization, product, machine, profile, harness, and project layers compose into one file.</p>
            <article class="arm-card">
              <h2>Layer stack</h2>
              <ul class="arm-list">
                <li>
                  <span>dev-centr/agent-rules</span>
                  <span class="arm-mono">shared</span>
                </li>
                <li>
                  <span>personal overlay</span>
                  <span class="arm-mono">user</span>
                </li>
                <li>
                  <span>machine harness stamp</span>
                  <span class="arm-mono">local</span>
                </li>
              </ul>
            </article>
          </Show>
        </main>
      </div>

      <footer class="arm-footer">
        <span>default · repos 4 · harnesses 5 · skills 38</span>
        <span>100%</span>
      </footer>
    </div>
  );
}
