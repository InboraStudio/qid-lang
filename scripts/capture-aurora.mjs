// Renders fresh screenshots of the real Aurora 1.4.0 theme from Quin OS using the site's engine.wasm.
// Usage: node scripts/capture-aurora.mjs [path-to-aurora-dir]
import { copyFile, mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { png, run } from "./qid.mjs";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const auroraDir = process.argv[2] || "/home/red/Downloads/Quin OS 64 Bit/packages/themes/aurora";
const outDir = path.join(root, "public/images/aurora");

await mkdir(outDir, { recursive: true });

// Real Quin OS desktop capture shipped inside the Aurora theme package.
await copyFile(path.join(auroraDir, "preview.png"), path.join(outDir, "preview.png"));
console.log("copied preview.png");

const files = {};
for (const f of await readdir(auroraDir)) {
  if (f.endsWith(".qid")) files[f] = await readFile(path.join(auroraDir, f), "utf8");
}

async function capture(name, source, width = 1280, height = 720, steps = 45) {
  const problems = [];
  const p = await run({
    source,
    name: `${name}.qid`,
    files,
    width,
    height,
    onProblem: (q) => problems.push(`${q.file}:${q.line}: ${q.message}`),
  });
  if (!p.ok) {
    throw new Error(`${name} failed to start:\n${problems.join("\n")}`);
  }
  let t = 1000;
  for (let i = 0; i < steps; i++) {
    t += 16;
    p.step(t);
  }
  const dest = path.join(outDir, `${name}.png`);
  await writeFile(dest, png(p.pixels(), p.width, p.height));
  console.log(`captured ${name}.png (${width}x${height})`);
}

const shell = files["shell.qid"];
const withState = (patch) => shell.replace(patch[0], patch[1]);
const settingsOnly = shell
  .replace(/\/\/ The bar\.[\s\S]*?<\/surface>/, "")
  .replace("state settings = false", "state settings = true")
  .replace("<Widgets ", "// <Widgets ");

await capture("desktop", shell);
await capture("overview", withState(["state overview = false", "state overview = true"]));
await capture("sidebar", withState(["state sidebar = false", "state sidebar = true"]));
await capture("settings", settingsOnly, 940, 640, 45);
await capture("power", withState(["state leaving = false", "state leaving = true"]));
await capture("files", files["files.qid"], 1040, 620, 45);
