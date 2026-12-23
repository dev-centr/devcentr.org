/**
 * Per-route static HTML for product pages: title, description, canonical, Schema.org JSON-LD and a
 * no-JS body, so crawlers see the product without running the app.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { SITE_ORIGIN } from "./site-routes.mjs";

const rootDir = join(dirname(fileURLToPath(import.meta.url)), "..");

export function loadProducts() {
  return JSON.parse(readFileSync(join(rootDir, "src", "data", "products.json"), "utf8")).products;
}

export function productRoute(slug) {
  return slug === "vibrato" ? "/vibrato" : `/products/${slug}`;
}

const esc = (s) =>
  String(s).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");

/** JSON for a script tag: keep "<" from closing the element. */
const ld = (obj) => JSON.stringify(obj).replaceAll("<", "\\u003c");

const org = { "@type": "Organization", name: "DevCentr", url: SITE_ORIGIN + "/" };

function absolute(href) {
  return /^https?:/.test(href) ? href : SITE_ORIGIN + href;
}

function productGraph(p) {
  const url = SITE_ORIGIN + productRoute(p.slug);
  const isLib = p.kind === "library";
  const node = {
    "@context": "https://schema.org",
    "@type": isLib ? "SoftwareSourceCode" : "SoftwareApplication",
    name: p.name,
    description: p.summary,
    url,
    publisher: org,
  };
  if (isLib) {
    node.programmingLanguage = "D";
    if (p.repo) node.codeRepository = p.repo;
  } else {
    node.applicationCategory = "DeveloperApplication";
    node.operatingSystem = p.platforms;
    if (p.status === "released" && p.install.href && p.install.href !== "/stack-advisor") node.downloadUrl = absolute(p.install.href);
  }
  if (p.version && p.status !== "upcoming") node.softwareVersion = p.version;
  if (p.logo) node.image = SITE_ORIGIN + p.logo;
  const crumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Products", item: SITE_ORIGIN + "/products" },
      { "@type": "ListItem", position: 2, name: p.name, item: url },
    ],
  };
  return [node, crumbs];
}

function productBody(p) {
  const items = p.does.map((d) => `<li><strong>${esc(d.title)}.</strong> ${esc(d.body)}</li>`).join("");
  const status = p.status === "released" ? "Released" : p.status === "preview" ? "Preview" : "Upcoming";
  return `<main><nav aria-label="Breadcrumb"><a href="/products">Products</a></nav><h1>${esc(p.name)}</h1><p>${esc(status)}${p.version && p.status !== "upcoming" ? " v" + esc(p.version) : ""}. ${esc(p.tagline)}</p><p>${esc(p.summary)}</p>${p.statusNote ? `<p>${esc(p.statusNote)}</p>` : ""}<h2>What it does</h2><ul>${items}</ul><p>Platforms: ${esc(p.platforms)}</p>${p.install.href ? `<p><a href="${esc(p.install.href)}">${esc(p.install.label)}</a></p>` : ""}${p.docs ? `<p><a href="${esc(p.docs.href)}">${esc(p.docs.label)}</a></p>` : ""}</main>`;
}

function indexBody(products) {
  const items = products.map((p) => `<li><a href="${productRoute(p.slug)}">${esc(p.name)}</a>: ${esc(p.tagline)}</li>`).join("");
  return `<main><h1>Products</h1><p>Everything DevCentr builds, with its release status.</p><ul>${items}</ul></main>`;
}

function page(shell, { title, description, route, graph, body }) {
  let html = shell
    .replace(/<title[\s\S]*?<\/title>/i, "")
    .replace(/<meta\s+name=["']description["'][^>]*>/i, "")
    .replace(/<noscript id="crawl-fallback">[\s\S]*?<\/noscript>/i, "");
  const head =
    `<title>${esc(title)}</title><meta name="description" content="${esc(description)}" />` +
    `<link rel="canonical" href="${SITE_ORIGIN}${route}" />` +
    graph.map((g) => `<script type="application/ld+json">${ld(g)}</script>`).join("");
  html = html.replace(/<head([^>]*)>/i, `<head$1>${head}`);
  const block = `<noscript id="crawl-fallback">${body}</noscript>`;
  html = /<div id="app"><\/div>/.test(html)
    ? html.replace('<div id="app"></div>', `<div id="app"></div>${block}`)
    : html.replace(/<\/body>/i, `${block}</body>`);
  return html;
}

function write(pub, route, html) {
  const dir = join(pub, ...route.split("/").filter(Boolean));
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "index.html"), html);
}

/** @param {string} pub built public dir @param {string} shell the SPA shell html */
export function writeProductPages(pub, shell) {
  const products = loadProducts();
  for (const p of products) {
    const route = productRoute(p.slug);
    write(pub, route, page(shell, {
      title: `${p.name} — DevCentr`,
      description: p.metaDescription,
      route,
      graph: productGraph(p),
      body: productBody(p),
    }));
  }
  const list = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "DevCentr products",
    url: SITE_ORIGIN + "/products",
    mainEntity: {
      "@type": "ItemList",
      itemListElement: products.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: p.name, url: SITE_ORIGIN + productRoute(p.slug) })),
    },
  };
  write(pub, "/products", page(shell, {
    title: "Products — DevCentr",
    description: "The DevCentr apps, Windows utilities, command-line tools and D libraries, with what each one does, whether it is released, and where to get it.",
    route: "/products",
    graph: [list],
    body: indexBody(products),
  }));
}
