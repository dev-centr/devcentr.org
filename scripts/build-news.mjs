/**
 * Build News + Blog + Changelog catalogs from:
 * - content/news/*.adoc
 * - content/blog/*.adoc
 * - Antora changelog / activity-log in sibling repos
 *
 * Emits:
 * - src/lib/news-posts.generated.json
 * - src/lib/blog-posts.generated.json
 * - src/lib/changelog-entries.generated.json
 * - public/news/rss.xml + atom.xml
 * - public/blog/rss.xml + atom.xml
 */
import { load } from "@asciidoctor/core";
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outNewsJson = join(root, "src", "lib", "news-posts.generated.json");
const outBlogJson = join(root, "src", "lib", "blog-posts.generated.json");
const outChangelogJson = join(root, "src", "lib", "changelog-entries.generated.json");
const siteUrl = "https://devcentr.org";

const changelogSources = [
  {
    id: "devcentr",
    label: "DevCentr",
    paths: [
      join(root, "devhome", "docs", "modules", "devcentr", "pages", "changelog.adoc"),
      join(root, "..", "devhome", "docs", "modules", "devcentr", "pages", "changelog.adoc"),
      join(root, "..", "..", "devhome", "docs", "modules", "devcentr", "pages", "changelog.adoc"),
      join(root, "devcentr", "docs", "modules", "devcentr", "pages", "changelog.adoc"),
    ],
    docsUrl: "https://docs.devcentr.org/platforms/devcentr/changelog/",
  },
  {
    id: "general-knowledge",
    label: "General Knowledge",
    paths: [
      join(root, "general-knowledge", "docs", "modules", "ROOT", "pages", "changelog.adoc"),
      join(root, "..", "general-knowledge", "docs", "modules", "ROOT", "pages", "changelog.adoc"),
      join(root, "..", "..", "general-knowledge", "docs", "modules", "ROOT", "pages", "changelog.adoc"),
    ],
    docsUrl: "https://docs.devcentr.org/general-knowledge/changelog/",
  },
  {
    id: "docs-portal",
    label: "Org-wide Changelog",
    paths: [
      join(root, "docs-portal", "docs", "modules", "ROOT", "pages", "changelog", "org.adoc"),
      join(root, "docs", "docs", "modules", "ROOT", "pages", "changelog", "org.adoc"),
      join(root, "..", "docs", "docs", "modules", "ROOT", "pages", "changelog", "org.adoc"),
      join(root, "..", "..", "docs", "docs", "modules", "ROOT", "pages", "changelog", "org.adoc"),
    ],
    docsUrl: "https://docs.devcentr.org/home/changelog/org/",
  },
];

function decodeHtmlEntities(s) {
  return String(s)
    .replace(/&#x([0-9a-fA-F]+);/g, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&apos;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");
}

function escapeXml(s) {
  return String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

function stripTags(html) {
  return String(html)
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function slugify(input) {
  return String(input)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 80);
}

function firstExisting(paths) {
  return paths.find((p) => existsSync(p));
}

function cleanInlineMarkup(line) {
  return line
    .replace(/xref:[^\[]+\[([^\]]+)\]/g, "$1")
    .replace(/link:[^\[]+\[([^\]]+)\]/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/`([^`]+)`/g, "$1");
}

function parseChangelogTimeline(text, source) {
  const entries = [];
  const lines = String(text ?? "").split(/\r?\n/);
  const reDated = /^==\s+(\d{4}-\d{2}-\d{2})\s+(?:---|--|—|–|-|:)\s+(.+)\s*$/;
  const reBareDate = /^==\s+(\d{4}-\d{2}-\d{2})\s*$/;
  const headings = [];

  for (let i = 0; i < lines.length; i++) {
    const m1 = lines[i].match(reDated);
    if (m1) {
      headings.push({ lineIdx: i, date: m1[1], title: m1[2].trim(), bare: false });
      continue;
    }
    const m2 = lines[i].match(reBareDate);
    if (m2) {
      headings.push({ lineIdx: i, date: m2[1], title: "", bare: true });
    }
  }

  const collectBullets = (startIdx, endIdx) =>
    lines
      .slice(startIdx, endIdx)
      .map((l) => l.trim())
      .filter((l) => l.startsWith("* "))
      .map((l) => cleanInlineMarkup(l.replace(/^\*\s+/, "")));

  for (let i = 0; i < headings.length; i++) {
    const h = headings[i];
    const end = i + 1 < headings.length ? headings[i + 1].lineIdx : lines.length;
    if (h.bare) {
      const subs = [];
      for (let j = h.lineIdx + 1; j < end; j++) {
        const sm = lines[j].match(/^===\s+(.+?)\s*$/);
        if (sm) subs.push({ lineIdx: j, title: cleanInlineMarkup(sm[1]) });
      }
      if (subs.length) {
        for (let k = 0; k < subs.length; k++) {
          const s = subs[k];
          const subEnd = k + 1 < subs.length ? subs[k + 1].lineIdx : end;
          const bullets = collectBullets(s.lineIdx + 1, subEnd);
          entries.push({
            id: `${source.id}-${h.date}-${slugify(s.title)}`,
            date: h.date,
            title: s.title,
            bullets,
            sourceId: source.id,
            sourceLabel: source.label,
            docsUrl: source.docsUrl,
            kind: "changelog",
          });
        }
        continue;
      }
    }
    const bullets = collectBullets(h.lineIdx + 1, end);
    const title = h.title || bullets[0] || `Updates (${h.date})`;
    entries.push({
      id: `${source.id}-${h.date}-${slugify(title)}`,
      date: h.date,
      title,
      bullets,
      sourceId: source.id,
      sourceLabel: source.label,
      docsUrl: source.docsUrl,
      kind: "changelog",
    });
  }
  return entries;
}

function parseActivityLog(text, source) {
  const entries = [];
  const yearBlocks = text.split(/^==\s+(\d{4})\s*$/m).slice(1);
  for (let i = 0; i < yearBlocks.length; i += 2) {
    const year = yearBlocks[i];
    const body = yearBlocks[i + 1] || "";
    const months = [...body.matchAll(/^===\s+([A-Za-z]+)\s*$/gm)];
    for (let j = 0; j < months.length; j++) {
      const month = months[j][1];
      const start = months[j].index + months[j][0].length;
      const end = j + 1 < months.length ? months[j + 1].index : body.length;
      const section = body.slice(start, end).trim();
      const bullets = section
        .split("\n")
        .map((l) => l.trim())
        .filter((l) => l.startsWith("* "))
        .map((l) => cleanInlineMarkup(l.replace(/^\*\s+/, "")));
      if (!bullets.length) continue;
      const monthNum =
        {
          January: "01",
          February: "02",
          March: "03",
          April: "04",
          May: "05",
          June: "06",
          July: "07",
          August: "08",
          September: "09",
          October: "10",
          November: "11",
          December: "12",
        }[month] || "01";
      const date = `${year}-${monthNum}-01`;
      entries.push({
        id: `activity-${source.id}-${year}-${monthNum}`,
        date,
        title: `${month} ${year}`,
        bullets,
        sourceId: source.id,
        sourceLabel: source.label,
        docsUrl: source.docsUrl,
        kind: "activity-log",
      });
    }
  }
  return entries;
}

async function loadAuthoredPosts(contentDir, channelTag) {
  if (!existsSync(contentDir)) return [];
  const files = readdirSync(contentDir)
    .filter((f) => f.endsWith(".adoc") && f !== "README.adoc")
    .sort()
    .reverse();

  const posts = [];
  for (const file of files) {
    const slug = file.replace(/\.adoc$/i, "");
    const source = readFileSync(join(contentDir, file), "utf8");
    const doc = await load(source, {
      safe: "safe",
      attributes: { showtitle: false },
    });
    const keywords = String(doc.getAttribute("keywords") || "")
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);
    const other = channelTag === "news" ? "blog" : "news";
    const tags = [...new Set([...keywords.filter((k) => k !== other), channelTag])];
    const rawTitle = doc.getTitle() || slug;
    const plainTitle = decodeHtmlEntities(rawTitle.replace(/<[^>]+>/g, ""));
    posts.push({
      slug,
      title: plainTitle,
      ...(/<[^>]+>/.test(rawTitle) ? { titleHtml: rawTitle } : {}),
      description: decodeHtmlEntities(doc.getAttribute("description") || ""),
      date: doc.getAttribute("revdate") || "",
      tags,
      html: await doc.convert(),
      source: "authored",
      channel: channelTag,
    });
  }
  return posts;
}

function loadChangelogEntries() {
  const entries = [];
  for (const source of changelogSources) {
    const path = firstExisting(source.paths);
    if (!path) {
      console.log(`changelog skip (missing): ${source.id}`);
      continue;
    }
    const text = readFileSync(path, "utf8");
    const parsed =
      source.kind === "activity-log" ? parseActivityLog(text, source) : parseChangelogTimeline(text, source);
    console.log(`changelog ingest ${source.id}: ${parsed.length} entr(y/ies) from ${path}`);
    entries.push(...parsed);
  }
  return entries;
}

function writeFeeds(posts, { channelPath, title, subtitle, feedDir }) {
  mkdirSync(feedDir, { recursive: true });
  const updated = posts[0]?.date || new Date().toISOString().slice(0, 10);
  const itemsRss = posts
    .map((p) => {
      const link = `${siteUrl}/${channelPath}/${p.slug}`;
      const desc = escapeXml(p.description || stripTags(p.html).slice(0, 280));
      return `  <item>
    <title>${escapeXml(p.title)}</title>
    <link>${link}</link>
    <guid isPermaLink="true">${link}</guid>
    <pubDate>${new Date(p.date + "T12:00:00Z").toUTCString()}</pubDate>
    <description>${desc}</description>
    <category>${channelPath}</category>
  </item>`;
    })
    .join("\n");

  const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
<channel>
  <title>${escapeXml(title)}</title>
  <link>${siteUrl}/${channelPath}</link>
  <description>${escapeXml(subtitle)}</description>
  <language>en-us</language>
  <lastBuildDate>${new Date(updated + "T12:00:00Z").toUTCString()}</lastBuildDate>
${itemsRss}
</channel>
</rss>
`;

  const entriesAtom = posts
    .map((p) => {
      const link = `${siteUrl}/${channelPath}/${p.slug}`;
      const summary = escapeXml(p.description || stripTags(p.html).slice(0, 280));
      return `  <entry>
    <title>${escapeXml(p.title)}</title>
    <link href="${link}" rel="alternate"/>
    <id>${link}</id>
    <updated>${p.date}T12:00:00Z</updated>
    <summary>${summary}</summary>
    <category term="${channelPath}"/>
  </entry>`;
    })
    .join("\n");

  const atom = `<?xml version="1.0" encoding="UTF-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
  <title>${escapeXml(title)}</title>
  <link href="${siteUrl}/${channelPath}" rel="alternate"/>
  <link href="${siteUrl}/${channelPath}/atom.xml" rel="self"/>
  <id>${siteUrl}/${channelPath}</id>
  <updated>${updated}T12:00:00Z</updated>
  <subtitle>${escapeXml(subtitle)}</subtitle>
${entriesAtom}
</feed>
`;

  writeFileSync(join(feedDir, "rss.xml"), rss, "utf8");
  writeFileSync(join(feedDir, "atom.xml"), atom, "utf8");
}

function dedupeSort(posts) {
  const bySlug = new Map();
  for (const p of posts) {
    if (!bySlug.has(p.slug)) bySlug.set(p.slug, p);
  }
  return [...bySlug.values()].sort(
    (a, b) => String(b.date).localeCompare(String(a.date)) || String(b.slug).localeCompare(String(a.slug)),
  );
}

const newsPosts = dedupeSort(await loadAuthoredPosts(join(root, "content", "news"), "news"));
const blogPosts = dedupeSort(await loadAuthoredPosts(join(root, "content", "blog"), "blog"));

const changelogRaw = loadChangelogEntries();
const changelogById = new Map();
for (const e of changelogRaw) {
  if (!changelogById.has(e.id)) changelogById.set(e.id, e);
}
const changelogEntries = [...changelogById.values()].sort(
  (a, b) =>
    String(b.date).localeCompare(String(a.date)) ||
    String(a.sourceLabel).localeCompare(String(b.sourceLabel)) ||
    String(a.title).localeCompare(String(b.title)),
);

mkdirSync(dirname(outNewsJson), { recursive: true });
writeFileSync(outNewsJson, `${JSON.stringify({ posts: newsPosts }, null, 2)}\n`, "utf8");
writeFileSync(outBlogJson, `${JSON.stringify({ posts: blogPosts }, null, 2)}\n`, "utf8");
writeFileSync(outChangelogJson, `${JSON.stringify({ entries: changelogEntries }, null, 2)}\n`, "utf8");
writeFeeds(newsPosts, {
  channelPath: "news",
  title: "DevCentr News",
  subtitle: "Shipped work, partnerships, and openings from Dev-Centr.",
  feedDir: join(root, "public", "news"),
});
writeFeeds(blogPosts, {
  channelPath: "blog",
  title: "DevCentr Blog",
  subtitle: "Craft, investigations, and orientations from Dev-Centr.",
  feedDir: join(root, "public", "blog"),
});
console.log(`Wrote ${newsPosts.length} news post(s) -> ${outNewsJson}`);
console.log(`Wrote ${blogPosts.length} blog post(s) -> ${outBlogJson}`);
console.log(`Wrote ${changelogEntries.length} changelog entr(y/ies) -> ${outChangelogJson}`);