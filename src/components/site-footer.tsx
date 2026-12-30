import { For } from "solid-js";

import { LogoMark } from "~/components/logo-mark";
import { SLACK_INVITE_URL } from "~/lib/site-links";

const footerLinkClass =
  "inline-block py-1 text-[0.95rem] leading-snug text-[var(--text-primary)] no-underline transition-colors hover:text-[var(--accent)] hover:underline focus-visible:text-[var(--accent)] focus-visible:underline";

const columns = [
  {
    heading: "Suite",
    links: [
      { label: "DevHome", href: "/devhome" },
      { label: "Vibrato", href: "/vibrato" },
      { label: "Gent Mail", href: "/gent-mail" },
      { label: "Themed SVG Studio", href: "/themed-svg-studio" },
      { label: "All products", href: "/apps/products" },
    ],
  },
  {
    heading: "Tools",
    links: [
      { label: "Stack Advisor", href: "/stack-advisor" },
      { label: "Agent skills", href: "/skills" },
      { label: "Extensions store", href: "/extensions" },
      { label: "Standards", href: "/assets/standards" },
      { label: "Demos", href: "/demos" },
    ],
  },
  {
    heading: "Resources",
    links: [
      { label: "Documentation", href: "https://docs.devcentr.org", external: true },
      { label: "Git-GUD", href: "https://git-gud.devcentr.org", external: true },
      { label: "News", href: "/news" },
      { label: "Blog", href: "/blog" },
      { label: "Changelog", href: "/changelog" },
      { label: "Help", href: "/help" },
      { label: "Status", href: "/status" },
      { label: "Discussions", href: "https://github.com/orgs/dev-centr/discussions", external: true },
      { label: "GitHub", href: "https://github.com/dev-centr", external: true },
      { label: "Slack", href: SLACK_INVITE_URL, external: true },
    ],
  },
  {
    heading: "Related",
    links: [
      { label: "RepoLab", href: "https://repolab.dev", external: true },
      { label: "FreeCLI", href: "https://freecli.org", external: true },
      { label: "dlang-supplemental", href: "https://dlang-supplemental.github.io", external: true },
    ],
  },
] as const;

export function SiteFooter() {
  return (
    <footer class="border-t border-[var(--border-subtle)] bg-[var(--surface-muted)]">
      <div class="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-10 lg:py-16">
        <div class="grid gap-12 lg:grid-cols-[1.15fr_2fr]">
          <div class="flex flex-col items-start gap-4">
            <a href="/" class="flex items-center gap-2.5 text-[var(--text-primary)] no-underline">
              <LogoMark class="size-7 text-[var(--accent)]" />
              <span class="font-display text-lg font-semibold tracking-tight">DevCentr</span>
            </a>
            <p class="max-w-xs text-sm leading-relaxed text-[var(--text-muted)]">
              Calm desktop orchestration, open standards, and honest toolchains from first setup to
              full command.
            </p>
            <code class="rounded-[var(--radius-control)] border border-[var(--border-subtle)] bg-[var(--surface-elevated)] px-3 py-1.5 font-mono text-xs text-[var(--text-primary)]">
              winget install DevCentr.DevHome
            </code>
          </div>

          <div class="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-4">
            <For each={columns}>
              {(col) => (
                <nav aria-label={col.heading}>
                  <h2 class="mb-3 font-sans text-[13px] font-medium text-[var(--text-muted)]">
                    {col.heading}
                  </h2>
                  <ul class="space-y-1">
                    <For each={col.links}>
                      {(link) => (
                        <li>
                          <a
                            href={link.href}
                            target={"external" in link && link.external ? "_blank" : undefined}
                            rel={"external" in link && link.external ? "noopener noreferrer" : undefined}
                            class={footerLinkClass}
                          >
                            {link.label}
                          </a>
                        </li>
                      )}
                    </For>
                  </ul>
                </nav>
              )}
            </For>
          </div>
        </div>

        <div class="mt-12 flex flex-col gap-3 border-t border-[var(--border-subtle)] pt-6 text-xs text-[var(--text-muted)] sm:flex-row sm:items-center sm:justify-between">
          <p>DevCentr · Open developer tooling &amp; standards</p>
          <a
            href="mailto:support@devcentr.org"
            class="text-[var(--text-muted)] no-underline hover:text-[var(--accent)] hover:underline"
          >
            support@devcentr.org
          </a>
        </div>
      </div>
    </footer>
  );
}
