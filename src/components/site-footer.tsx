import { LogoMark } from "~/components/logo-mark";
import { SLACK_INVITE_URL } from "~/lib/site-links";

const footLink =
  "text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline";

export function SiteFooter() {
  return (
    <footer class="mx-auto max-w-6xl px-6 pb-14 md:px-10">
      <div class="flex flex-col gap-8 border-t border-border/70 pt-8 sm:flex-row sm:items-start sm:justify-between">
        <div class="flex items-center gap-3">
          <LogoMark class="size-7 text-primary" />
          <span class="font-display text-sm font-semibold tracking-tight">DevCentr</span>
        </div>
        <div class="flex flex-wrap gap-x-10 gap-y-6 font-mono text-xs tracking-[0.04em]">
          <nav class="flex flex-col gap-2" aria-label="Product">
            <span class="text-muted-foreground/70">Product</span>
            <a href="/products" class={footLink}>
              Products
            </a>
            <a href="/products/devcentr-home" class={footLink}>
              DevCentr Home
            </a>
            <a href="/vibrato" class={footLink}>
              Vibrato
            </a>
            <a href="/assets" class={footLink}>
              Assets
            </a>
            <a href="/apps" class={footLink}>
              Apps
            </a>
            <a href="/skills" class={footLink}>
              Skills
            </a>
            <a href="/extensions" class={footLink}>
              Extensions
            </a>
            <a href="/demos" class={footLink}>
              Demos
            </a>
            <a href="/assets/standards" class={footLink}>
              Standards
            </a>
            <a href="/stack-advisor" class={footLink}>
              Stack Advisor
            </a>
          </nav>
          <nav class="flex flex-col gap-2" aria-label="Docs">
            <span class="text-muted-foreground/70">Docs</span>
            <a href="https://docs.devcentr.org" class={footLink}>
              Docs
            </a>
            <a href="/news" class={footLink}>
              News
            </a>
            <a href="/blog" class={footLink}>
              Blog
            </a>
            <a href="/changelog" class={footLink}>
              Changelog
            </a>
          </nav>
          <nav class="flex flex-col gap-2" aria-label="Help">
            <span class="text-muted-foreground/70">Help</span>
            <a href="/help" class={footLink}>
              Help
            </a>
            <a href="/status" class={footLink}>
              Status
            </a>
            <a href="https://github.com/orgs/dev-centr/discussions" class={footLink}>
              Discussions
            </a>
            <a href="https://github.com/dev-centr" class={footLink}>
              GitHub
            </a>
            <a href={SLACK_INVITE_URL} class={footLink} target="_blank" rel="noreferrer">
              Slack
            </a>
            <a href="mailto:support@devcentr.org" class={footLink}>
              support@devcentr.org
            </a>
          </nav>
          <nav class="flex flex-col gap-2" aria-label="Related projects">
            <span class="text-muted-foreground/70">Related</span>
            <a href="https://repolab.dev" class={footLink}>
              RepoLab
            </a>
            <a href="https://freecli.org" class={footLink}>
              FreeCLI
            </a>
            <a href="https://dlang-supplemental.github.io" class={footLink}>
              dlang-supplemental
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}

