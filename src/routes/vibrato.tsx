import { Meta, Title } from "@solidjs/meta";
import { createSignal, onCleanup, onMount } from "solid-js";

import { DownloadCta } from "~/components/download-cta";
import { SiteFooter } from "~/components/site-footer";
import { VIBRATO_DOWNLOADS, VIBRATO_PORTABLE } from "~/lib/product-downloads";

const capabilities = [
  {
    n: "01",
    title: "Ecosystem Management",
    body: "Keep shells, runtimes, and toolchains with the project instead of buried in local dotfiles. Author, version, and share them like code.",
  },
  {
    n: "02",
    title: "Visual Blueprints",
    body: "Interactive maps of your architecture, dependencies, and environments so you can see how the system connects without digging through folders.",
  },
  {
    n: "03",
    title: "AI Synergy Hub",
    body: "Feed your coding agents the real state of your stack, rules, and environments so suggestions match how your project actually runs.",
  },
  {
    n: "04",
    title: "Reproducible Workspaces",
    body: "Commit the workspace definition alongside the repo. New teammates and CI runners land in the same working setup from local dev onward.",
  },
  {
    n: "05",
    title: "DevOps",
    body: "Pipelines, infrastructure, and deployment right where they meet the rest of the lifecycle, built in as one facet of the suite.",
  },
] as const;

/** Map scroll progress of the shot into a rotateX tilt (deg). Starts tipped back, settles upright. */
function tiltFromProgress(progress: number): number {
  const p = Math.min(1, Math.max(0, progress));
  // Ease-out cubic so the last stretch settles smoothly.
  const eased = 1 - (1 - p) ** 3;
  return 18 * (1 - eased);
}

export default function Vibrato() {
  const [tilt, setTilt] = createSignal(18);
  let shotRef: HTMLElement | undefined;

  onMount(() => {
    const update = () => {
      const el = shotRef;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      // 0 when the top of the shot is below the fold; 1 when the shot center reaches mid-viewport.
      const start = vh * 0.92;
      const end = vh * 0.45;
      const progress = (start - rect.top) / (start - end);
      setTilt(tiltFromProgress(progress));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    onCleanup(() => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    });
  });

  return (
    <main>
      <Title>Vibrato — DevCentr</Title>
      <Meta
        name="description"
        content="DevCentr Vibrato is the Development Orchestration Suite for Windows, macOS, and Linux. Vibrato elevates your existing editors, repos, toolchains, environments, AI context, and ops."
      />

      <section class="border-b border-border/60">
        <div class="mx-auto max-w-6xl px-6 py-16 md:px-10 md:py-24">
          <div class="flex items-start gap-5 md:gap-7">
            <img
              src="/apps/logos/vibrato.svg"
              alt=""
              width="72"
              height="72"
              class="mt-1 size-14 shrink-0 rounded-[1.1rem] shadow-[0_12px_40px_-18px_hsl(var(--primary)/0.55)] md:size-[4.5rem]"
            />
            <div class="min-w-0">
              <p class="eyebrow text-primary">Development Orchestration Suite</p>
              <h1 class="mt-5 max-w-3xl font-display text-4xl font-semibold tracking-tight text-foreground md:text-6xl">
                DevCentr Vibrato
              </h1>
            </div>
          </div>
          <p class="mt-6 max-w-xl font-display text-xl font-medium leading-snug tracking-tight text-foreground/90 md:text-2xl">
            Stop managing tools. Orchestrate ecosystems.
          </p>
          <p class="mt-4 max-w-lg text-base leading-relaxed text-muted-foreground md:text-[1.05rem]">
            One desktop suite for Windows, macOS, and Linux. Vibrato sits above your editors to run the
            environments, toolchains, workspaces, AI context, and ops around your code.
          </p>
          <div class="mt-10">
            <DownloadCta
              label="Download Vibrato"
              owner="dev-centr"
              repo="vibrato"
              downloads={VIBRATO_DOWNLOADS}
              portables={VIBRATO_PORTABLE}
              anchor="download"
              trailing={
                <a
                  href="https://docs.devcentr.org"
                  class="inline-flex h-11 items-center justify-center rounded-md border border-border/80 bg-background/40 px-8 font-mono text-xs font-medium caps tracking-[0.16em] text-foreground backdrop-blur-sm transition-colors hover:bg-accent hover:text-accent-foreground"
                >
                  Read the docs
                </a>
              }
            />
            <p class="mt-4 font-mono text-xs text-muted-foreground">
              Windows (WinGet):{" "}
              <code class="rounded bg-foreground/[0.06] px-2 py-0.5 text-foreground">
                winget install DevCentr.Vibrato
              </code>
            </p>
          </div>
        </div>
      </section>

      <section
        class="border-b border-border/60"
        aria-label="Vibrato product screenshot"
      >
        <div
          ref={shotRef}
          class="vibrato-shot-stage mx-auto max-w-6xl px-6 py-16 md:px-10 md:py-20"
          style={{ perspective: "1400px" }}
        >
          <div
            class="vibrato-shot-plane origin-center will-change-transform"
            style={{
              transform: `rotateX(${tilt()}deg) translateZ(0)`,
              "transform-style": "preserve-3d",
              transition: "transform 80ms linear",
            }}
          >
            <img
              src="/apps/screenshots/vibrato.png"
              alt="DevCentr Vibrato home screen with capability cards and update status"
              width="1280"
              height="820"
              class="block w-full rounded-lg border border-border/70 shadow-[0_28px_80px_-36px_rgba(0,0,0,0.65)]"
              loading="eager"
              decoding="async"
            />
          </div>
          <p class="mt-6 text-center font-mono text-[11px] caps tracking-[0.18em] text-muted-foreground">
            Current Vibrato · Windows x64
          </p>
        </div>
      </section>

      <section>
        <div class="mx-auto max-w-6xl px-6 py-20 md:px-10 md:py-28">
          <p class="eyebrow">Capabilities</p>
          <h2 class="mt-3 max-w-2xl font-display text-3xl font-semibold tracking-tight md:text-4xl">
            One suite for everything around the code.
          </h2>
          <p class="mt-4 max-w-2xl text-muted-foreground">
            DevOps belongs inside the workflow alongside environment management, visual architecture, and shared
            AI context.
          </p>
          <ul class="mt-14 grid gap-10 md:grid-cols-2">
            {capabilities.map((c) => (
              <li class="border-t border-border/70 pt-6">
                <p class="font-mono text-[11px] caps tracking-[0.18em] text-primary">{c.n}</p>
                <h3 class="mt-2 font-display text-xl font-semibold tracking-tight">{c.title}</h3>
                <p class="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground md:text-base">{c.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
