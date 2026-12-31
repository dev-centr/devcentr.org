import { Show, createSignal } from "solid-js";

export function CopyCommand(props: {
  command: string;
  label?: string;
  note?: string;
  class?: string;
}) {
  const [copied, setCopied] = createSignal(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(props.command);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      /* ignore clipboard refusal */
    }
  };

  return (
    <div class={`inline-flex max-w-full flex-wrap items-center gap-x-3 gap-y-2 ${props.class ?? ""}`}>
      <div class="inline-flex max-w-full items-center gap-2 rounded-[var(--radius-control)] border border-[var(--border-subtle)] bg-[var(--surface-elevated)] px-3 py-2">
        <span class="select-none font-mono text-xs text-[var(--accent-warm)]" aria-hidden="true">
          $
        </span>
        <code class="min-w-0 truncate font-mono text-xs text-[var(--text-primary)] sm:text-[13px]">
          {props.command}
        </code>
        <button
          type="button"
          onClick={() => void copy()}
          aria-label={props.label ?? `Copy command ${props.command}`}
          class="ml-1 inline-flex min-h-7 shrink-0 items-center rounded-[var(--radius-control)] border border-[var(--border-subtle)] bg-[var(--surface-muted)] px-2.5 font-mono text-[11px] font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
        >
          {copied() ? "Copied" : "Copy"}
        </button>
        <span class="sr-only" role="status" aria-live="polite">
          {copied() ? "Command copied to clipboard" : ""}
        </span>
      </div>
      <Show when={props.note}>
        {(note) => (
          <span class="inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
            <span
              class="size-1.5 shrink-0 rounded-full border border-[var(--border-strong)] bg-[var(--surface-muted)]"
              aria-hidden="true"
            />
            {note()}
          </span>
        )}
      </Show>
    </div>
  );
}
