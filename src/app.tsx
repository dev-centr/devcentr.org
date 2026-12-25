import { ColorModeProvider, ColorModeScript, createLocalStorageManager } from "@kobalte/core";
import { MetaProvider } from "@solidjs/meta";
import { Router } from "@solidjs/router";
import { FileRoutes } from "@solidjs/start/router";
import { Suspense } from "solid-js";

import { SiteHeader } from "~/components/site-header";
import { ThemeSystemSync } from "~/components/theme-system-sync";
import { WebMcpBridge } from "~/components/webmcp-bridge";

import "./app.css";

const storageManager = createLocalStorageManager("devcentr-theme");

export default function App() {
  return (
    <>
      <ColorModeScript
        storageType={storageManager.type}
        storageKey="devcentr-theme"
        initialColorMode="system"
      />
      <ColorModeProvider storageManager={storageManager} initialColorMode="system">
        <ThemeSystemSync />
        <WebMcpBridge />
        <Router
          root={(props) => (
            <MetaProvider>
              <div class="relative flex min-h-dvh min-w-0 flex-col bg-[var(--surface-primary)] text-[var(--text-primary)]">
                <SiteHeader />
                <Suspense
                  fallback={
                    <div class="flex flex-1 items-center justify-center text-sm text-[var(--text-muted)]">
                      Loading…
                    </div>
                  }
                >
                  {props.children}
                </Suspense>
              </div>
            </MetaProvider>
          )}
        >
          <FileRoutes />
        </Router>
      </ColorModeProvider>
    </>
  );
}
