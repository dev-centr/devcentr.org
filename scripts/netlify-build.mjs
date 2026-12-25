import { execFileSync, spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");

const SIBLINGS = [
  { repo: "dev-centr/stack-advisor", dir: "stack-advisor" },
  { repo: "dev-centr/agent-rules", dir: "agent-rules" },
  { repo: "dev-centr/general-knowledge", dir: "general-knowledge" },
  { repo: "dev-centr/devhome", dir: "devhome" },
  { repo: "dev-centr/docs", dir: "docs-portal" },
];

for (const s of SIBLINGS) {
  const candidates = [
    join(root, s.dir),
    join(root, "..", s.dir),
    join(root, "..", "..", s.dir),
  ];
  const found = candidates.find((p) => existsSync(p));
  if (found) {
    console.log(`netlify-build: using existing ${s.dir} at ${found}`);
    continue;
  }
  const dest = join(root, s.dir);
  console.log(`netlify-build: shallow-cloning https://github.com/${s.repo}.git -> ${s.dir}`);
  execFileSync(
    "git",
    ["clone", "--depth", "1", `https://github.com/${s.repo}.git`, dest],
    { stdio: "inherit" },
  );
}

const buildResult = spawnSync("pnpm", ["run", "build"], {
  cwd: root,
  stdio: "inherit",
  shell: process.platform === "win32",
});
process.exit(buildResult.status ?? 1);
