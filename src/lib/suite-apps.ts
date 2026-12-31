export type SuiteCategory = "ai" | "workspace" | "toolchain" | "assets";

export type SuiteApp = {
  id: string;
  name: string;
  role: string;
  category: SuiteCategory;
  summary: string;
  href: string;
  logo: string;
  external?: boolean;
  featured?: boolean;
};

export const DEVHOME_APP: SuiteApp = {
  id: "devhome",
  name: "DevHome",
  role: "Development Orchestration Suite",
  category: "workspace",
  summary:
    "Desktop launcher and orchestration hub for configuring machines, managing toolchains, tracking cross-repo dependency health, monitoring storage, and opening every DevCentr app.",
  href: "/devhome",
  logo: "/apps/logos/devhome.svg",
  featured: true,
};

export const SUITE_CATEGORIES: { id: SuiteCategory | "all"; label: string }[] = [
  { id: "all", label: "All apps" },
  { id: "ai", label: "AI & rules" },
  { id: "workspace", label: "Workspace & editors" },
  { id: "toolchain", label: "Toolchains & releases" },
  { id: "assets", label: "UI & assets" },
];

export const SUITE_APPS: SuiteApp[] = [
  {
    id: "vibrato",
    name: "Vibrato",
    role: "AI workspace",
    category: "ai",
    summary:
      "Standalone AI workspace with rules editor, past chat search, live agent search trace maps, agent task list, extensions catalog, and AI stack config.",
    href: "/vibrato",
    logo: "/apps/logos/vibrato.svg",
    featured: true,
  },
  {
    id: "gent-mail",
    name: "Gent Mail",
    role: "Agent inbox",
    category: "ai",
    summary:
      "Local follow-up inbox, loopback HTML report server, and per-harness email routing bridge with optional managed subdomains.",
    href: "/gent-mail",
    logo: "/apps/logos/gent-mail.svg",
    featured: true,
  },
  {
    id: "themed-svg-studio",
    name: "Themed SVG Studio",
    role: "Themed SVGs",
    category: "assets",
    summary:
      "Bind SVG fills and strokes to semantic light, dark, and host-controlled theme tokens without duplicating diagram assets.",
    href: "/themed-svg-studio",
    logo: "/apps/logos/themed-svg-studio.svg",
    featured: true,
  },
  {
    id: "uniconfig",
    name: "UniConfig",
    role: "Config panel",
    category: "toolchain",
    summary:
      "Schema-driven settings panel for editing INI, YAML, TOML, KDL, SDL, and JSON config files that lack a native GUI.",
    href: "/ideas/uniconfig",
    logo: "/apps/logos/uniconfig.svg",
    featured: true,
  },
  {
    id: "projects",
    name: "Projects",
    role: "Workspace browser",
    category: "workspace",
    summary:
      "Three-column repository and worktree browser with instant branch, remote, stack, and attached-tool analysis.",
    href: "https://github.com/dev-centr/projects",
    logo: "/apps/logos/projects.svg",
    external: true,
  },
  {
    id: "meditation",
    name: "Meditation",
    role: "Code editor",
    category: "workspace",
    summary:
      "Fast native Windows code and text editor with copy-on-write buffers and viewport-first syntax highlighting.",
    href: "https://github.com/dev-centr/meditation",
    logo: "/apps/logos/meditation.svg",
    external: true,
  },
  {
    id: "font-browser",
    name: "Font Browser",
    role: "Typeface lab",
    category: "assets",
    summary:
      "Multi-warehouse font previewer and installer across OS fonts, Google Fonts, Nerd Fonts, and Fontshare.",
    href: "https://github.com/dev-centr/font-browser",
    logo: "/apps/logos/font-browser.svg",
    external: true,
  },
  {
    id: "chat-atlas",
    name: "Chat Atlas",
    role: "Chat search",
    category: "ai",
    summary:
      "Fast search and automatic summary trees across your local AI coding chats, exported transcripts, and project repositories.",
    href: "https://github.com/dev-centr/chat-atlas",
    logo: "/apps/logos/chat-atlas.svg",
    external: true,
  },
  {
    id: "rundock",
    name: "Rundock",
    role: "Server dock",
    category: "workspace",
    summary:
      "One local dock for dev servers, static previews, GUI sessions, and background CLI runs.",
    href: "https://github.com/dev-centr/rundock",
    logo: "/apps/logos/rundock.svg",
    external: true,
  },
  {
    id: "pathman",
    name: "Pathman",
    role: "PATH editor",
    category: "toolchain",
    summary:
      "Inspect, reorder, and safely repair Windows PATH entries with overflow-shim protection.",
    href: "https://github.com/dev-centr/pathman",
    logo: "/apps/logos/pathman.svg",
    external: true,
  },
  {
    id: "library-toolbox",
    name: "Library Toolbox",
    role: "Package shelves",
    category: "toolchain",
    summary:
      "Desktop and CLI shelves for organizing and tracking local libraries and dependencies.",
    href: "https://github.com/dev-centr/library-toolbox",
    logo: "/apps/logos/library-toolbox.svg",
    external: true,
  },
  {
    id: "agent-rules-manager",
    name: "Agent Rules Manager",
    role: "Agent rules",
    category: "ai",
    summary:
      "Catalog, guard, compose, and sync layered agent instructions and skills across coding harnesses.",
    href: "https://github.com/dev-centr/agent-rules-manager",
    logo: "/apps/logos/agent-rules-manager.svg",
    external: true,
  },
  {
    id: "plush",
    name: "Plus Shell",
    role: "Structured shell",
    category: "toolchain",
    summary:
      "FreeCLI reference shell built in D for structured commands and predictable CLI workflows.",
    href: "https://github.com/FreeCLI/plush",
    logo: "/apps/logos/plush.svg",
    external: true,
  },
  {
    id: "pkgpublish",
    name: "PkgPublish",
    role: "Package publisher",
    category: "toolchain",
    summary:
      "Guided WinGet and Homebrew publication dashboard and scriptable --json release CLI.",
    href: "https://github.com/dev-centr/pkgpublish",
    logo: "/apps/logos/pkgpublish.svg",
    external: true,
  },
  {
    id: "repo-drive",
    name: "RepoDrive",
    role: "Virtual repo drive",
    category: "workspace",
    summary:
      "Zero-checkout virtual filesystem daemon, drive mounter, and desktop GUI for Git history, branches, worktrees, and forge repos.",
    href: "https://github.com/dev-centr/repo-drive",
    logo: "/apps/logos/repo-drive.svg",
    external: true,
  },
  {
    id: "keyward",
    name: "Keyward",
    role: "SSH agent & keys",
    category: "toolchain",
    summary:
      "Zero-delay SSH agent monitor daemon with 10-minute expiring notifications and a native GUI for keys and ~/.ssh/config hosts.",
    href: "/keyward",
    logo: "/apps/logos/keyward.svg",
  },
];

export const FEATURED_SUITE_APPS = SUITE_APPS.filter((a) => a.featured);
export const STANDALONE_SUITE_APPS = SUITE_APPS.filter((a) => !a.featured);
