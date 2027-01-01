import { Show, createSignal, type JSX } from "solid-js";

import { GithubMark } from "~/components/github-mark";
import { PageTrail } from "~/components/page-trail";
import { SiteFooter } from "~/components/site-footer";

import "./arm-demo.css";
import type { ArmScheme } from "./ArmWindow";

const REPO = "https://github.com/dev-centr/agent-rules-manager";

export function ArmDemoChrome(props: {
  heading: string;
  description: string;
  variant?: string;
  wide?: boolean;
  children: (scheme: ArmScheme) => JSX.Element;
}) {
  const [scheme, setScheme] = createSignal<ArmScheme>("light");
  const crumbs = [
    { label: "DevCentr", href: "/" },
    { label: "Demos", href: "/demos" },
    { label: "Agent Rules Manager looks", href: "/demos/agent-rules-manager-material" },
    ...(props.variant ? [{ label: props.variant }] : []),
  ];

  return (
    <>
      <main
        class={`mx-auto w-full flex-1 px-6 pb-16 pt-6 md:px-10 ${props.wide ? "max-w-[1600px]" : "max-w-6xl"}`}
        data-ui-check-page="workspace"
      >
        <div class="arm-demo-trail">
          <PageTrail crumbs={crumbs} />
        </div>
        <GithubMark href={REPO} label="agent-rules-manager on GitHub" />
        <h1 class="mt-4 font-display text-4xl font-semibold tracking-tight">{props.heading}</h1>
        <p class="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground md:text-base">{props.description}</p>
        <div class="arm-demo-harness mt-8">
          <div>
            <div class="arm-demo-harness-label">Demo controls</div>
            <p class="mt-1 text-sm text-muted-foreground">
              These knobs change the preview only. They do not restyle the installed Agent Rules Manager window.
            </p>
          </div>
          <div class="arm-demo-harness-actions">
            <button
              type="button"
              aria-label={scheme() === "dark" ? "Switch preview to light" : "Switch preview to dark"}
              aria-pressed={scheme() === "dark"}
              onClick={() => setScheme(scheme() === "dark" ? "light" : "dark")}
            >
              <Show when={scheme() === "dark"} fallback={<span aria-hidden="true">☾</span>}>
                <span aria-hidden="true">☀</span>
              </Show>
            </button>
            <a href="/demos/agent-rules-manager-material/current">Current look</a>
            <a href="/demos/agent-rules-manager-material/material">Material look</a>
            <a href="/demos/agent-rules-manager-material/compare">Side by side</a>
          </div>
        </div>
        <div class="arm-demo-stage">{props.children(scheme())}</div>
      </main>
      <SiteFooter />
    </>
  );
}
