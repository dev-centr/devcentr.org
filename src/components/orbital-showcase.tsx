import { For, createSignal } from "solid-js";

import { DEVHOME_APP, SUITE_APPS, type SuiteApp } from "~/lib/suite-apps";

const ORBIT_IDS = [
  "vibrato",
  "projects",
  "meditation",
  "rundock",
  "gent-mail",
  "uniconfig",
  "chat-atlas",
  "pathman",
] as const;

const ORBIT_APPS: SuiteApp[] = ORBIT_IDS.map((id) =>
  SUITE_APPS.find((app) => app.id === id),
).filter((app): app is SuiteApp => Boolean(app));

/** Center coordinates and radius inside the 420×420 SVG viewBox. */
const CX = 210;
const CY = 210;
const NODE_R = 160;

function polarPercent(index: number, total: number) {
  // Start at top-right (-65deg) for natural asymmetric framing
  const angle = (-65 * Math.PI) / 180 + (index / total) * Math.PI * 2;
  const x = CX + Math.cos(angle) * NODE_R;
  const y = CY + Math.sin(angle) * NODE_R;
  return {
    angle,
    svgX: x,
    svgY: y,
    leftPct: `${(x / 420) * 100}%`,
    topPct: `${(y / 420) * 100}%`,
  };
}

/**
 * Interactive orbital instrument inspired by DevCentr's rotating LogoMark.
 * Hovering, focusing, or clicking any orbiting app updates the docked telemetry bar.
 */
export function OrbitalShowcase() {
  const [activeId, setActiveId] = createSignal<string>(DEVHOME_APP.id);

  const now = Date.now();
  const orbitDelay = `-${now % 56_000}ms`;
  const orbitRevDelay = `-${now % 40_000}ms`;
  const hubDelay = `-${now % 4_500}ms`;

  const activeApp = () =>
    activeId() === DEVHOME_APP.id
      ? DEVHOME_APP
      : (ORBIT_APPS.find((a) => a.id === activeId()) ?? DEVHOME_APP);

  const activeIndex = () => ORBIT_APPS.findIndex((a) => a.id === activeId());
  const activePos = () => {
    const idx = activeIndex();
    return idx >= 0 ? polarPercent(idx, ORBIT_APPS.length) : null;
  };

  return (
    <div class="flex flex-col items-center gap-4">
      <div
        class="relative aspect-square w-full max-w-[390px] select-none sm:max-w-[420px]"
        role="group"
        aria-label="Interactive DevCentr suite orbit"
      >
        {/* Evolved orbital SVG inspired by DevCentr's LogoMark / logo-motion.svg */}
        <svg
          viewBox="0 0 420 420"
          class="pointer-events-none h-full w-full text-[var(--accent)]"
          aria-hidden="true"
        >
          {/* Outer degree tick circle */}
          <circle
            cx={CX}
            cy={CY}
            r="194"
            fill="none"
            stroke="var(--border-subtle)"
            stroke-width="1"
            stroke-dasharray="2 10"
          />

          {/* Primary counter-rotating orbital rings */}
          <g
            class="orbit-spin"
            style={{
              "transform-box": "fill-box",
              "transform-origin": "center",
              "animation-delay": orbitDelay,
            }}
          >
            <circle
              cx={CX}
              cy={CY}
              r={NODE_R}
              fill="none"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-dasharray="26 18"
              opacity="0.34"
            />
            <circle cx={CX} cy={CY - NODE_R} r="3.5" fill="currentColor" opacity="0.8" />
          </g>

          <g
            class="orbit-spin-rev"
            style={{
              "transform-box": "fill-box",
              "transform-origin": "center",
              "animation-delay": orbitRevDelay,
            }}
          >
            <circle
              cx={CX}
              cy={CY}
              r="112"
              fill="none"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-dasharray="42 28"
              stroke-linecap="round"
              opacity="0.48"
            />
            <circle cx={CX + 112} cy={CY} r="4" fill="var(--accent-warm)" opacity="0.85" />
            <circle cx={CX - 112} cy={CY} r="3" fill="currentColor" opacity="0.5" />
          </g>

          <circle
            cx={CX}
            cy={CY}
            r="72"
            fill="none"
            stroke="currentColor"
            stroke-width="1"
            opacity="0.35"
          />

          {/* Live vector sightline to the currently selected orbiting app */}
          {(() => {
            const pos = activePos();
            if (!pos) return null;
            return (
              <line
                x1={CX}
                y1={CY}
                x2={pos.svgX}
                y2={pos.svgY}
                stroke="var(--accent-warm)"
                stroke-width="1.5"
                stroke-dasharray="4 4"
                opacity="0.85"
              />
            );
          })()}

          {/* Soft concentric backdrop wash for the core */}
          <circle cx={CX} cy={CY} r="54" fill="var(--surface-elevated)" opacity="0.9" />
          <circle cx={CX} cy={CY} r="54" fill="none" stroke="var(--border-subtle)" stroke-width="1" />

          {/* Subtle rotated pulsing diamond echoing LogoMark */}
          <g transform={`translate(${CX} ${CY}) rotate(45)`}>
            <rect
              x="-42"
              y="-42"
              width="84"
              height="84"
              rx="10"
              fill="var(--accent-warm-soft)"
              stroke="var(--accent-warm)"
              stroke-width="1.5"
              opacity="0.82"
              class="hub-pulse"
              style={{
                "transform-box": "fill-box",
                "transform-origin": "center",
                "animation-delay": hubDelay,
              }}
            />
          </g>
        </svg>

        {/* Interactive Core Button (DevHome) */}
        <button
          type="button"
          onClick={() => setActiveId(DEVHOME_APP.id)}
          onMouseEnter={() => setActiveId(DEVHOME_APP.id)}
          onFocus={() => setActiveId(DEVHOME_APP.id)}
          aria-pressed={activeId() === DEVHOME_APP.id}
          aria-label="Inspect DevHome (flagship hub)"
          class={`absolute left-1/2 top-1/2 flex size-[82px] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center gap-1 rounded-[var(--radius-panel)] border transition-all ${
            activeId() === DEVHOME_APP.id
              ? "border-[var(--accent-warm)] bg-[var(--surface-elevated)] ring-2 ring-[var(--accent-warm-soft)]"
              : "border-[var(--border-subtle)] bg-[var(--surface-elevated)] hover:border-[var(--accent-warm)]"
          }`}
        >
          <img
            src={DEVHOME_APP.logo}
            alt=""
            width={40}
            height={40}
            class="size-10 rounded-[8px] object-contain"
          />
          <span class="font-mono text-[10px] font-medium tracking-wider text-[var(--text-primary)]">
            DevHome
          </span>
        </button>

        {/* Orbiting Sub-App Nodes */}
        <For each={ORBIT_APPS}>
          {(app, idx) => {
            const pos = polarPercent(idx(), ORBIT_APPS.length);
            const selected = () => activeId() === app.id;
            return (
              <button
                type="button"
                onClick={() => setActiveId(app.id)}
                onMouseEnter={() => setActiveId(app.id)}
                onFocus={() => setActiveId(app.id)}
                aria-pressed={selected()}
                aria-label={`Inspect ${app.name}: ${app.role}`}
                style={{ left: pos.leftPct, top: pos.topPct }}
                class={`absolute flex size-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[var(--radius-panel)] border bg-[var(--surface-elevated)] transition-transform duration-150 sm:size-[52px] ${
                  selected()
                    ? "z-20 scale-110 border-[var(--accent)] ring-2 ring-[var(--accent-soft)]"
                    : "z-10 border-[var(--border-subtle)] hover:scale-105 hover:border-[var(--border-strong)]"
                }`}
              >
                <img
                  src={app.logo}
                  alt=""
                  width={32}
                  height={32}
                  class="size-8 rounded-[6px] object-contain"
                />
              </button>
            );
          }}
        </For>
      </div>

      {/* Docked Telemetry Readout — fixed height so hovering nodes never shifts page layout */}
      <div
        class="w-full max-w-[420px] rounded-[var(--radius-panel)] border border-[var(--border-subtle)] bg-[var(--surface-elevated)] px-4 py-3.5"
        role="status"
        aria-live="polite"
      >
        <div class="flex items-start gap-3.5">
          <img
            src={activeApp().logo}
            alt=""
            width={40}
            height={40}
            class="mt-0.5 size-10 shrink-0 rounded-[8px] object-contain"
          />
          <div class="min-w-0 flex-1">
            <div class="flex items-baseline justify-between gap-2">
              <p class="truncate font-display text-base font-semibold tracking-tight text-[var(--text-primary)]">
                {activeApp().name}
              </p>
              <a
                href={activeApp().href}
                target={activeApp().external ? "_blank" : undefined}
                rel={activeApp().external ? "noopener noreferrer" : undefined}
                class="shrink-0 font-mono text-xs font-medium text-[var(--accent)] no-underline hover:underline"
              >
                {activeApp().external ? "GitHub ↗" : "Open →"}
              </a>
            </div>
            <p class="mt-1 inline-block rounded-[var(--radius-control)] bg-[var(--accent-warm-soft)] px-2 py-0.5 font-mono text-[11px] font-medium text-[var(--accent-warm)]">
              {activeApp().role}
            </p>
            <p class="mt-1 line-clamp-2 min-h-[2.4rem] text-xs leading-relaxed text-[var(--text-muted)]">
              {activeApp().summary}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
