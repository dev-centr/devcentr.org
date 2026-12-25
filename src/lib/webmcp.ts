/**
 * Mandatory WebMCP (document.modelContext) entry-point & navigation bridge for devcentr.org.
 * Feature-detected so browsers without document.modelContext no-op cleanly.
 */

export interface WebMcpToolDefinition {
  name: string;
  description: string;
  inputSchema: Record<string, unknown>;
  execute: (args: Record<string, unknown>) => Promise<string> | string;
}

interface ModelContextLike {
  registerTool: (tool: WebMcpToolDefinition) => void;
}

export const DEVCENTR_ENTRYPOINTS = {
  home: "/",
  devhome: "/devhome",
  vibrato: "/vibrato",
  news: "/news",
  blog: "/blog",
  changelog: "/changelog",
  skills: "/skills",
  advisor: "/stack-advisor",
  docs: "https://docs.devcentr.org",
  github: "https://github.com/dev-centr",
} as const;

export type DevCentrDestination = keyof typeof DEVCENTR_ENTRYPOINTS;

let registered = false;

export function registerDevCentrWebMcp(doc: Document = document): boolean {
  if (registered) return true;
  const mc = (doc as Document & { modelContext?: ModelContextLike }).modelContext;
  if (!mc || typeof mc.registerTool !== "function") return false;

  mc.registerTool({
    name: "get_site_entrypoints",
    description:
      "Return canonical DevCentr entry-point URLs (home, devhome, vibrato, news, blog, changelog, skills catalog, stack advisor, docs hub, and GitHub org).",
    inputSchema: { type: "object", properties: {} },
    execute: () =>
      JSON.stringify({
        site: "devcentr.org",
        currentPath: typeof window !== "undefined" ? window.location.pathname : "/",
        entrypoints: DEVCENTR_ENTRYPOINTS,
      }),
  });

  mc.registerTool({
    name: "navigate_site",
    description: "Navigate the browser to a canonical DevCentr destination without scraping navigation menus.",
    inputSchema: {
      type: "object",
      properties: {
        destination: {
          type: "string",
          enum: Object.keys(DEVCENTR_ENTRYPOINTS),
        },
      },
      required: ["destination"],
    },
    execute: (args) => {
      const dest = String(args?.destination ?? "") as DevCentrDestination;
      const target = DEVCENTR_ENTRYPOINTS[dest];
      if (!target) {
        return JSON.stringify({ ok: false, error: `Unknown destination: ${dest}` });
      }
      if (typeof window !== "undefined") {
        window.location.assign(target);
      }
      return JSON.stringify({ ok: true, navigatedTo: target });
    },
  });

  registered = true;
  return true;
}
