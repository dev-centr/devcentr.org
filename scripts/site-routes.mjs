/**
 * Canonical indexable routes for prerender + sitemap.
 */
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

export const SITE_ORIGIN = "https://devcentr.org";

const rootDir = join(dirname(fileURLToPath(import.meta.url)), "..");

const STATIC_ROUTES = [
  "/",
  "/stack-advisor",
  "/toolchain-browser",
  "/toolchain-advisor",
  "/themed-svg-studio",
  "/skills",
  "/templates",
  "/extensions",
  "/demos",
  "/demos/rules-templates",
  "/demos/agent-rules-manager-material",
  "/demos/agent-rules-manager-material/current",
  "/demos/agent-rules-manager-material/material",
  "/demos/agent-rules-manager-material/compare",
  "/news",
  "/blog",
  "/changelog",
  "/help",
  "/support",
  "/status",
  "/health",
  "/assets",
  "/assets/standards",
  "/devhome",
  "/vibrato",
  "/gent-mail",
  "/graphwiki",
  "/harness",
  "/products",
  "/orchestrator",
  "/apps",
  "/apps/products",
  "/apps/services",
  "/apps/standards",
  "/ideas/equivalence-engine",
  "/ideas/uniconfig",
];

function collectSlugs(generatedRel, contentRel) {
  const generated = join(rootDir, ...generatedRel);
  if (existsSync(generated)) {
    try {
      const data = JSON.parse(readFileSync(generated, "utf8"));
      if (Array.isArray(data.posts)) {
        return data.posts.map((p) => p.slug).filter(Boolean);
      }
    } catch {
      /* fall through */
    }
  }
  const dir = join(rootDir, ...contentRel);
  if (!existsSync(dir)) return [];
  return readdirSync(dir)
    .filter((f) => f.endsWith(".adoc") && f !== "README.adoc")
    .map((f) => f.replace(/\.adoc$/i, ""));
}

function collectIdeaSlugs() {
  const catalog = join(rootDir, "src", "lib", "apps-catalog.ts");
  if (!existsSync(catalog)) return [];
  const text = readFileSync(catalog, "utf8");
  return [...text.matchAll(/slug:\s*"([^"]+)"/g)].map((m) => m[1]);
}


function collectProductSlugs() {
  const file = join(rootDir, "src", "data", "products.json");
  if (!existsSync(file)) return [];
  try {
    const data = JSON.parse(readFileSync(file, "utf8"));
    const list = Array.isArray(data) ? data : (data.products ?? []);
    return list.map((p) => p.slug).filter(Boolean);
  } catch {
    return [];
  }
}
/** @returns {string[]} */
export function getPrerenderRoutes() {
  const newsRoutes = collectSlugs(["src", "lib", "news-posts.generated.json"], ["content", "news"]).map(
    (slug) => `/news/${slug}`,
  );
  const blogRoutes = collectSlugs(["src", "lib", "blog-posts.generated.json"], ["content", "blog"]).map(
    (slug) => `/blog/${slug}`,
  );
  const ideaRoutes = collectIdeaSlugs().map((slug) => `/ideas/${slug}`);
  const productRoutes = collectProductSlugs().map((slug) => `/products/${slug}`);
  return [...new Set([...STATIC_ROUTES, ...newsRoutes, ...blogRoutes, ...ideaRoutes, ...productRoutes])];
}

export const HTML_FALLBACK = {
  title: "DevCentr — Developer ecosystem and support",
  description:
    "Tools, open standards, and practical guidance for developers who want to own their whole setup from day one to production. Home of DevHome.",
  heading: "DevCentr",
  purpose:
    "Developer ecosystem and support. From first setup to full command. Home of DevHome, our Development Orchestration Suite.",
};