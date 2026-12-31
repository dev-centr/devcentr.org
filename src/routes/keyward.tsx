import { Meta, Title } from "@solidjs/meta";
import { PageTrail } from "~/components/page-trail";
import { SiteFooter } from "~/components/site-footer";

const REPO = "https://github.com/dev-centr/keyward";
const RELEASES = `${REPO}/releases/latest`;

const SCHEMA_LD = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Keyward",
  applicationCategory: "DeveloperApplication",
  operatingSystem: "Windows, macOS, Linux",
  url: "https://devcentr.org/keyward",
  downloadUrl: RELEASES,
  description:
    "Zero-delay SSH agent monitor daemon with 10-minute auto-expiring notifications and a native desktop key and host management suite.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
});

export default function KeywardPage() {
  return (
    <div class="min-h-screen bg-background text-foreground">
      <Title>Keyward — Zero-delay SSH agent daemon &amp; key suite</Title>
      <Meta
        name="description"
        content="Replace slow synchronous ssh-add -l checks in your PowerShell profile with a detached keywardd daemon, 10-minute auto-expiring Toast alerts, and a native desktop SSH key & host manager."
      />
      <script type="application/ld+json" innerHTML={SCHEMA_LD} />

      <main class="mx-auto max-w-5xl px-6 py-12">
        <PageTrail
          items={[
            { label: "Home", href: "/" },
            { label: "Apps", href: "/#suite" },
            { label: "Keyward" },
          ]}
        />

        <section class="mt-8 flex flex-col gap-6 md:flex-row md:items-center">
          <img
            src="/apps/logos/keyward.svg"
            alt="Keyward logo"
            width="76"
            height="76"
            class="size-[76px] shrink-0 rounded-2xl"
          />
          <div>
            <p class="text-xs font-semibold uppercase tracking-widest text-sky-500">
              DevHome Suite · Native D Daemon + GUI
            </p>
            <h1 class="mt-1 text-3xl font-bold tracking-tight sm:text-4xl">
              Keyward
            </h1>
            <p class="mt-3 max-w-2xl text-base text-[var(--text-muted)]">
              Move slow <code class="rounded bg-black/10 px-1.5 py-0.5 text-sm dark:bg-white/10">ssh-add -l</code> checks
              out of your shell startup. <strong>keywardd</strong> monitors OpenSSH in the background and fires
              auto-expiring 10-minute notifications; <strong>keyward</strong> manages loaded keys, discovered disk keys,
              and <code class="rounded bg-black/10 px-1.5 py-0.5 text-sm dark:bg-white/10">~/.ssh/config</code> hosts
              over local Protobuf IPC.
            </p>
            <div class="mt-5 flex flex-wrap gap-3">
              <a
                href={RELEASES}
                class="inline-flex items-center rounded-lg bg-sky-600 px-4 py-2 text-sm font-medium text-white hover:bg-sky-500"
              >
                Download Latest Release
              </a>
              <a
                href={REPO}
                class="inline-flex items-center rounded-lg border border-[var(--border-subtle)] px-4 py-2 text-sm font-medium hover:bg-black/5 dark:hover:bg-white/5"
              >
                View on GitHub
              </a>
            </div>
          </div>
        </section>

        <section class="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <div class="rounded-xl border border-[var(--border-subtle)] p-5">
            <h2 class="text-base font-semibold">Zero-delay shell startup</h2>
            <p class="mt-2 text-sm text-[var(--text-muted)]">
              Launch <code class="text-xs">keywardd --on-shell-open</code> detached from PowerShell/pwsh with
              <code class="text-xs">UseShellExecute = $true; WindowStyle = Hidden</code>. New terminals open instantly without blocking on
              OpenSSH, inheriting stdout pipes, or printing stale banners.
            </p>
          </div>
          <div class="rounded-xl border border-[var(--border-subtle)] p-5">
            <h2 class="text-base font-semibold">10-minute expiring alerts</h2>
            <p class="mt-2 text-sm text-[var(--text-muted)]">
              Native Windows Action Center toasts carry an explicit 600s <code class="text-xs">ExpirationTime</code> and
              cooldown deduplication, so stale SSH alerts never pile up across tabs.
            </p>
          </div>
          <div class="rounded-xl border border-[var(--border-subtle)] p-5">
            <h2 class="text-base font-semibold">Local-only Protobuf IPC</h2>
            <p class="mt-2 text-sm text-[var(--text-muted)]">
              Powered by <code class="text-xs">protorpc</code> over Windows Named Pipes (rejecting remote clients) and
              POSIX Unix domain sockets. Private keys are never read, logged, or transmitted.
            </p>
          </div>
        </section>

        <section class="mt-12 rounded-xl border border-[var(--border-subtle)] p-6">
          <h2 class="text-lg font-semibold">Install</h2>
          <div class="mt-4 grid gap-4 md:grid-cols-2">
            <div>
              <p class="text-xs font-medium uppercase tracking-wider text-[var(--text-muted)]">
                Windows (WinGet)
              </p>
              <pre class="mt-1.5 overflow-x-auto rounded-lg bg-black/5 p-3 text-sm dark:bg-white/5"><code>winget install DevCentr.Keyward</code></pre>
            </div>
            <div>
              <p class="text-xs font-medium uppercase tracking-wider text-[var(--text-muted)]">
                macOS / Linux (Homebrew)
              </p>
              <pre class="mt-1.5 overflow-x-auto rounded-lg bg-black/5 p-3 text-sm dark:bg-white/5"><code>brew install dev-centr/tap/keyward</code></pre>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
