import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "@solidjs/start/config";
import { existsSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { getPrerenderRoutes } from "./scripts/site-routes.mjs";

const rootDir = dirname(fileURLToPath(import.meta.url));
const advisorCandidates = [
  resolve(rootDir, "stack-advisor/lib/src/index.ts"),
  resolve(rootDir, "../stack-advisor/lib/src/index.ts"),
  resolve(rootDir, "../../stack-advisor/lib/src/index.ts"),
  resolve(rootDir, "toolchain-advisor/lib/src/index.ts"),
  resolve(rootDir, "../toolchain-advisor/lib/src/index.ts"),
];
const advisorCore = advisorCandidates.find((p) => existsSync(p)) ?? advisorCandidates[1];
const browserCandidates = [
  resolve(rootDir, "stack-advisor/web/src/Browser.tsx"),
  resolve(rootDir, "../stack-advisor/web/src/Browser.tsx"),
  resolve(rootDir, "../../stack-advisor/web/src/Browser.tsx"),
  resolve(rootDir, "toolchain-advisor/web/src/Browser.tsx"),
  resolve(rootDir, "../toolchain-advisor/web/src/Browser.tsx"),
];
const browserUi =
  browserCandidates.find((p) => existsSync(p)) ?? browserCandidates[1];
const browserCssCandidates = [
  resolve(rootDir, "stack-advisor/web/src/browser.css"),
  resolve(rootDir, "../stack-advisor/web/src/browser.css"),
  resolve(rootDir, "../../stack-advisor/web/src/browser.css"),
  resolve(rootDir, "toolchain-advisor/web/src/browser.css"),
  resolve(rootDir, "../toolchain-advisor/web/src/browser.css"),
];
const browserCss =
  browserCssCandidates.find((p) => existsSync(p)) ?? browserCssCandidates[1];

const normRoot = rootDir.replace(/\\/g, "/").toLowerCase();
const solidHostAnchor = resolve(rootDir, "src/app.tsx");

export default defineConfig({
  ssr: false,
  server: {
    preset: "static",
    static: true,
  },
  router: {
    prerender: {
      routes: getPrerenderRoutes(),
    },
  },
  vite: {
    plugins: [
      {
        name: "dedupe-external-solid",
        enforce: "pre",
        async resolveId(source, importer, options) {
          if (
            (source === "solid-js" || source.startsWith("solid-js/")) &&
            importer
          ) {
            const normImporter = importer.replace(/\\/g, "/").toLowerCase();
            if (
              !normImporter.startsWith(normRoot + "/") ||
              normImporter.includes("/stack-advisor/")
            ) {
              return this.resolve(source, solidHostAnchor, {
                ...options,
                skipSelf: true,
              });
            }
          }
          return null;
        },
      },
      tailwindcss(),
    ],
    resolve: {
      dedupe: ["solid-js", "solid-js/web", "solid-js/store"],
      alias: [
        {
          find: "@devcentr/stack-advisor/styles.css",
          replacement: browserCss,
        },
        {
          find: "@devcentr/stack-advisor-core",
          replacement: advisorCore,
        },
        {
          find: /^@devcentr\/stack-advisor$/,
          replacement: browserUi,
        },
      ],
    },
  },
});
