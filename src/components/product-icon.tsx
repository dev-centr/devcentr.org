import { Show } from "solid-js";

/** Product icon on a light tile so dark marks stay readable. Falls back to the first letter. */
export function ProductIcon(props: { name: string; logo?: string; size?: "md" | "lg" }) {
  const box = () =>
    props.size === "lg"
      ? "size-16 rounded-[1.1rem] md:size-[4.5rem]"
      : "size-12 rounded-xl";
  return (
    <Show
      when={props.logo}
      fallback={
        <span
          aria-hidden="true"
          class={`inline-flex shrink-0 items-center justify-center bg-primary/15 font-display text-xl font-semibold text-primary ${box()}`}
        >
          {props.name.charAt(0)}
        </span>
      }
    >
      <span class={`inline-flex shrink-0 items-center justify-center bg-white/90 p-2 shadow-sm ring-1 ring-border/60 ${box()}`}>
        <img src={props.logo} alt="" class="size-full object-contain" loading="eager" />
      </span>
    </Show>
  );
}

export function StatusChip(props: { status: "released" | "preview" | "upcoming"; label: string }) {
  const tone = () =>
    props.status === "released"
      ? "border-primary/50 text-primary"
      : props.status === "preview"
        ? "border-border text-foreground"
        : "border-dashed border-border text-muted-foreground";
  return (
    <span class={`inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[10px] caps tracking-[0.16em] ${tone()}`}>
      {props.label}
    </span>
  );
}
