/*
 * Runs .qid programs from the command line with the same engine the website uses.
 *   node scripts/qid.mjs check FILE...
 *   node scripts/qid.mjs shot FILE OUT.png [light] [click:X,Y | wait:MS | key:NAME | type:TEXT]...
 */
import { readFile, writeFile } from "node:fs/promises";
import { deflateSync } from "node:zlib";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import ts from "typescript";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
export async function load(rel) {
  const out = ts.transpileModule(await readFile(path.join(root, rel), "utf8"), { compilerOptions: { module: "ESNext", target: "ES2022" } }).outputText;
  return import("data:text/javascript;base64," + Buffer.from(out).toString("base64"));
}
const { QidProgram, keyOf } = await load("src/lib/qid-engine.ts");
export const disk = async (p) => { const b = await readFile(path.join(root, "public/qid", p)); return b.buffer.slice(b.byteOffset, b.byteOffset + b.length); };
export const run = (o) => QidProgram.start({ now: 1000, seed: 7, ...o }, disk);

export function png(px, w, h) {
  const crcT = Array.from({ length: 256 }, (_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c >>> 0; });
  const chunk = (t, d) => { const b = Buffer.concat([Buffer.from(t), d]); let c = ~0; for (const v of b) c = crcT[(c ^ v) & 255] ^ (c >>> 8); const o = Buffer.alloc(d.length + 12); o.writeUInt32BE(d.length); b.copy(o, 4); o.writeUInt32BE(~c >>> 0, d.length + 8); return o; };
  const head = Buffer.alloc(13); head.writeUInt32BE(w); head.writeUInt32BE(h, 4); head[8] = 8; head[9] = 6;
  const raw = Buffer.alloc((w * 4 + 1) * h); for (let y = 0; y < h; y++) Buffer.from(px.buffer, px.byteOffset + y * w * 4, w * 4).copy(raw, y * (w * 4 + 1) + 1);
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk("IHDR", head), chunk("IDAT", deflateSync(raw)), chunk("IEND", Buffer.alloc(0))]);
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [cmd, file, ...rest] = process.argv.slice(2);
  const show = (p) => console.log(`${p.file}:${p.line}:${p.col}: ${p.message}`);
  if (cmd === "check") {
    let bad = 0;
    for (const f of [file, ...rest]) { const p = await run({ source: await readFile(f, "utf8"), name: f, checkOnly: true, onProblem: show }); bad |= !p.ok; }
    process.exit(bad ? 1 : 0);
  }
  const out = rest.shift(), light = rest[0] === "light" && rest.shift();
  const p = await run({ source: await readFile(file, "utf8"), name: file, dark: !light, onProblem: show, onPrint: (l) => console.log(">", l), onAsked: (l) => console.log("asked", l) });
  if (!p.ok) process.exit(1);
  let t = 1000; const go = (ms) => { for (const e = t + ms; t < e; ) { t += 1000 / 60; p.step(t); } };
  go(600);
  for (const s of rest) {
    const [k, v] = [s.slice(0, s.indexOf(":")), s.slice(s.indexOf(":") + 1)];
    if (k === "click") { const [x, y] = v.split(",").map(Number); p.move(x, y); go(20); p.button(1, true); go(20); p.button(1, false); go(300); }
    if (k === "wait") go(Number(v));
    if (k === "key") { const q = keyOf({ key: v }); if (q) p.key(...q); go(50); }
    if (k === "type") for (const c of v) { p.key(c.charCodeAt(0), 0); go(17); }
  }
  await writeFile(out, png(p.pixels(), p.width, p.height));
  console.log(`${p.width}x${p.height}`, p.crashed ? "CRASHED" : "ok");
}
