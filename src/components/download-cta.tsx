import { For, Show, createSignal, onMount, type JSX } from "solid-js";

import {
  DISTROS,
  desktopDefault,
  detectKind,
  detectedLabel,
  type DetectedKind,
  type DistroId,
} from "~/lib/detect-platform";
import {
  fetchLatestRelease,
  pickInstaller,
  pickPortable,
  type LatestRelease,
} from "~/lib/github-release";

type Props = {
  /** Shown on the primary control, e.g. "Download DevCentr". */
  label: string;
  class?: string;
  /** Anchor for in-page Download links. Omit on secondary copies. */
  anchor?: string;
  /**
   * Canonical installer URLs (setup EXE) keyed by platform.
   * Used when GitHub API fails; ignored when the latest release has no installer.
   */
  downloads?: Partial<Record<DistroId, string>>;
  /** Canonical portable-archive URLs. Zip is never the primary button. */
  portables?: Partial<Record<DistroId, string>>;
  owner?: string;
  repo?: string;
  /** Sits on the same row as the primary control. Platform controls stay below that row. */
  trailing?: JSX.Element;
};

export function DownloadCta(props: Props) {
  const [kind, setKind] = createSignal<DetectedKind | null>(null);
  const [chosen, setChosen] = createSignal<DistroId | null>(null);
  const [release, setRelease] = createSignal<LatestRelease | null | undefined>(undefined);
  const [error, setError] = createSignal<string | null>(null);
  const [disabledHint, setDisabledHint] = createSignal<string | null>(null);

  onMount(() => {
    void (async () => {
      try {
        const detected = await detectKind();
        setKind(detected);
        setChosen((c) => c ?? desktopDefault(detected));
      } catch {
        setKind("unknown");
      }
      if (!props.owner || !props.repo) {
        setRelease(null);
        return;
      }
      try {
        setRelease(await fetchLatestRelease(props.owner, props.repo));
      } catch (e) {
        setError(e instanceof Error ? e.message : "Could not load releases");
        setRelease(null);
      }
    })();
  });

  const selected = () => chosen();
  const installerHref = () => {
    const id = selected();
    if (!id) return undefined;
    const rel = release();
    const fromRelease = pickInstaller(rel ?? null, id);
    if (fromRelease) return fromRelease.browser_download_url;
    if (rel === undefined) return undefined;
    if (rel === null) return props.downloads?.[id];
    return undefined;
  };
  const portableHref = () => {
    const id = selected();
    if (!id) return undefined;
    const rel = release();
    const fromRelease = pickPortable(rel ?? null, id);
    if (fromRelease) return fromRelease.browser_download_url;
    if (rel === undefined) return undefined;
    return props.portables?.[id];
  };
  const detectedLine = () => {
    const k = kind();
    if (!k) return "Detecting…";
    return `${detectedLabel(k)} detected`;
  };
  const ready = () => kind() !== null && release() !== undefined;
  const installerAvailable = (id: DistroId) => {
    const rel = release();
    if (rel === undefined) return false;
    if (pickInstaller(rel, id)) return true;
    return rel === null && !!props.downloads?.[id];
  };
  const missingRelease = () => ready() && release() === null && !props.downloads?.[selected() ?? "windows-x64"];
  const missingInstaller = () => ready() && selected() != null && !installerHref() && !!portableHref();
  const missingAsset = () => ready() && selected() != null && !installerHref() && !portableHref();

  const unavailableReason = () => {
    if (!ready()) return "Checking the latest release and detecting your platform…";
    if (missingRelease()) return "No release has been published yet.";
    if (missingInstaller()) return "No installer is in this release yet — use the portable zip link below.";
    return "No installer build is available for the selected platform yet.";
  };

  const btnClass =
    "inline-flex h-11 items-center justify-center rounded-full bg-primary px-8 font-mono text-xs font-medium caps tracking-[0.16em] text-primary-foreground transition-colors hover:bg-primary/90 aria-disabled:cursor-not-allowed aria-disabled:opacity-60";

  return (
    <div id={props.anchor} class={`flex flex-col items-start gap-2 ${props.class ?? ""}`}>
      <div class="flex flex-wrap items-center gap-3">
        <Show
          when={installerHref()}
          fallback={
            <button
              type="button"
              class={btnClass}
              aria-disabled="true"
              title={unavailableReason()}
              onClick={() => setDisabledHint(unavailableReason())}
            >
              {props.label}
            </button>
          }
        >
          {(url) => (
            <a class={btnClass} href={url()} rel="noopener noreferrer">
              {props.label}
            </a>
          )}
        </Show>
        {props.trailing}
      </div>

      <Show when={disabledHint()}>
        {(msg) => (
          <p role="status" class="text-xs leading-snug text-muted-foreground">
            {msg()}
          </p>
        )}
      </Show>

      <p class="text-[11px] leading-snug text-muted-foreground">{detectedLine()}</p>

      <label class="flex flex-col gap-1.5 text-[11px] text-muted-foreground">
        <span>Another platform</span>
        <div class="relative inline-flex w-fit items-center">
          <select
            class="min-h-11 min-w-[12.5rem] appearance-none rounded-[var(--radius-control)] border border-[var(--border-strong)] bg-[var(--surface-elevated)] py-2 pl-3 pr-9 font-sans text-base font-medium leading-normal text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] disabled:cursor-not-allowed disabled:opacity-60 xl:min-h-9 xl:py-1.5 xl:text-sm"
            value={selected() ?? ""}
            disabled={!ready()}
            onChange={(e) => {
              const v = e.currentTarget.value;
              setChosen((DISTROS.some((d) => d.id === v) ? v : null) as DistroId | null);
            }}
          >
            <Show when={!desktopDefault(kind() ?? "unknown")}>
              <option value="">Choose a platform</option>
            </Show>
            <For each={DISTROS}>
              {(d) => (
                <option value={d.id}>
                  {d.label}
                  {ready() && !installerAvailable(d.id) ? " — none yet" : ""}
                </option>
              )}
            </For>
          </select>
          <svg
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            stroke-width="1.75"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
            class="pointer-events-none absolute right-2.5 top-1/2 size-4 -translate-y-1/2 text-[var(--text-muted)]"
          >
            <path d="M4 6l4 4 4-4" />
          </svg>
        </div>
      </label>

      <Show when={portableHref()}>
        {(url) => (
          <p class="text-[11px] leading-snug text-muted-foreground">
            <a class="underline-offset-4 hover:underline" href={url()} rel="noopener noreferrer">
              Portable zip
            </a>
            {" — no installer"}
          </p>
        )}
      </Show>

      <Show when={missingInstaller()}>
        <p class="text-[11px] text-muted-foreground">Installer not in this release yet.</p>
      </Show>
      <Show when={missingRelease()}>
        <p class="text-[11px] text-muted-foreground">No release yet.</p>
      </Show>
      <Show when={missingAsset()}>
        <p class="text-[11px] text-muted-foreground">No build for that platform yet.</p>
      </Show>
      <Show when={error()}>
        {(msg) => <p class="text-[11px] text-muted-foreground">{msg()}</p>}
      </Show>
    </div>
  );
}
