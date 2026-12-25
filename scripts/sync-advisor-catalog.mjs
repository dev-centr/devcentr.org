import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const kdlCandidates = [
  join(root, "stack-advisor", "catalog", "advisor.kdl"),
  join(root, "..", "stack-advisor", "catalog", "advisor.kdl"),
  join(root, "..", "..", "stack-advisor", "catalog", "advisor.kdl"),
  join(root, "toolchain-advisor", "catalog", "advisor.kdl"),
  join(root, "..", "toolchain-advisor", "catalog", "advisor.kdl"),
];

const kdlSrc = kdlCandidates.find((p) => existsSync(p));
const destDir = join(root, "public", "catalog");
const destJson = join(destDir, "advisor.json");
const destKdl = join(destDir, "advisor.kdl");

if (!kdlSrc) {
  console.warn("sync-advisor-catalog: no stack-advisor KDL found");
  process.exit(0);
}

mkdirSync(destDir, { recursive: true });
copyFileSync(kdlSrc, destKdl);

const repoRoot = dirname(dirname(kdlSrc));
const compileScript = join(repoRoot, "scripts", "compile-kdl.mjs");

const compile = spawnSync(process.execPath, [compileScript, kdlSrc, destJson], {
  stdio: "inherit",
});

if (compile.status !== 0) {
  const committed = join(dirname(kdlSrc), "advisor.json");
  if (existsSync(committed)) {
    copyFileSync(committed, destJson);
    console.warn("sync-advisor-catalog: compile failed; using committed advisor.json");
  } else {
    process.exit(compile.status ?? 1);
  }
} else {
  console.log(`sync-advisor-catalog: ${kdlSrc} -> ${destJson}`);
}
