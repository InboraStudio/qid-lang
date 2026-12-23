// Checks and runs every program in programs/: no mistakes, no errors while it runs, and it draws something. `--shots DIR` also writes pictures.
import { readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { run, png, load } from "./qid.mjs";
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "../programs");
const shots = process.argv.includes("--shots") ? process.argv[process.argv.indexOf("--shots") + 1] : null;
const only = process.argv[2] && !process.argv[2].startsWith("--") ? process.argv[2] : "";
let bad = 0, n = 0;
for (const dir of await readdir(root)) {
  const names = (await readdir(path.join(root, dir))).filter((f) => f.endsWith(".qid")).sort();
  const files = Object.fromEntries(await Promise.all(names.map(async (f) => [f, await readFile(path.join(root, dir, f), "utf8")])));
  for (const f of names) {
    if (!/^(app|shell) /m.test(files[f]) || !`${dir}/${f}`.includes(only)) continue;
    n++;
    const said = [];
    const p = await run({ source: files[f], name: f, files, width: 960, height: 540, onProblem: (q) => said.push(`${q.file}:${q.line}:${q.col}: ${q.message}`), onPrint: (l) => said.push(l) });
    let t = 1000; const go = (ms) => { for (const e = t + ms; t < e; ) { t += 1000 / 60; p.step(t); } };
    if (p.ok) {
      go(700);
      if (/use "lab.qid"/.test(files[f])) { p.move(60, p.height - 38); p.button(1, true); go(30); p.button(1, false); go(9000); }
      const px = p.pixels(); let kinds = new Set(); for (let i = 0; i < px.length; i += 4 * 97) kinds.add(px[i] << 16 | px[i + 1] << 8 | px[i + 2]);
      if (kinds.size < 5) said.push(`nothing much on the screen (${kinds.size} colours)`);
      if (shots) await writeFile(path.join(shots, `${dir}-${f}.png`), png(px, p.width, p.height));
    }
    if (said.length) { bad++; console.log(`✗ ${dir}/${f}`); [...new Set(said)].slice(0, 5).forEach((s) => console.log("   ", s)); }
  }
}
const { LAB_CODE } = await load("src/content/lab-code.ts");
for (const [id, l] of Object.entries(LAB_CODE)) {
  if (!`labs/${id}`.includes(only)) continue;
  n++;
  const w = `<window title="t"></window>`;
  const code = l.code;
  const src = l.as === "body" ? `app T { fn run(${l.given}) {\n${code}\n}\n${w} }`
    : l.as === "inside" ? `app T { ${(l.given || "").split(", ").map((g) => `state ${g} = nil;`).join(" ")}\n${code}\n${w} }`
    : /^app /.test(code) ? code.replace(/\}$/, `${w} }`) : `app T { ${w} }\n${code}`;
  const p = await run({ source: src, checkOnly: true });
  if (p.problems.length) { bad++; console.log(`✗ labs/${id}`); p.problems.slice(0, 4).forEach((q) => console.log(`    line ${q.line}: ${q.message}`)); }
}
// The code in the pages. "qid part" is a piece of something, and before.qid is in the first version of the language.
const { readdir: ls } = await import("node:fs/promises");
const pages = path.join(root, "../content");
for (const dir of await ls(pages)) for (const f of await ls(path.join(pages, dir))) {
  const text = await readFile(path.join(pages, dir, f), "utf8");
  for (const [, how, code] of text.matchAll(/^```qid ?(.*)\n([\s\S]*?)^```/gm)) {
    if (/^part|^before/.test(how) || !`content/${dir}/${f}`.includes(only)) continue;
    n++;
    const whole = /^(app|shell) /m.test(code), said = [];
    const p = await run({ source: whole ? code : `app T { <window title="t"></window> }\n${code}`, width: 820, height: 460, checkOnly: !how.startsWith("live"), onProblem: (q) => said.push(`line ${q.line}: ${q.message}`) });
    if (p.ok && how.startsWith("live")) {
      for (let t = 1016; t < 2500; t += 16) p.step(t);
      if (shots) await writeFile(path.join(shots, `doc-${f}-${how.slice(5)}.png`), png(p.pixels(), p.width, p.height));
    }
    if (said.length) { bad++; console.log(`✗ content/${dir}/${f} ${how}`); [...new Set(said)].slice(0, 4).forEach((x) => console.log("   ", x)); }
  }
}
// And each algorithm gets real work, with the answer it has to give.
const G = '{ A: ["B", "C"], B: ["D", "E"], C: ["F"], D: [], E: ["G"], F: ["G"], G: [] }';
const TREE = "{ value: 4, left: { value: 2, left: { value: 1 }, right: { value: 3 } }, right: { value: 6 } }";
const WORK = {
  binary: ["run([1, 3, 5, 7, 9], 7)", "3"], linear: ["run([4, 2, 8], 8)", "2"], bubble: ["run([5, 2, 9, 1])", "[1, 2, 5, 9]"],
  selection: ["run([5, 2, 9, 1])", "[1, 2, 5, 9]", "return a"], insertion: ["run([5, 2, 9, 1])", "[1, 2, 5, 9]", "return a"], merge: ["merge-sort([5, 2, 9, 1, 7])", "[1, 2, 5, 7, 9]"],
  quick: ["run([5, 2, 9, 1, 4], 0, 4).list", "[2, 1, 4, 5, 9]"], pointers: ["run([1, 3, 4, 8], 11)", "[1, 3]"], bst: [`run(${TREE}, 3).value`, "3"],
  heap: ["heap-push([2, 4, 6], 1)", "[1, 2, 6, 4]"], dp: ["run(10)", "55"], window: ["run([1, 5, 2, 7, 1], 2)", "9", "return best"],
  power: ["run(3, 13)", "1594323"], sieve: ["run()", "[2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37]"], queens: ["place([nil, nil, nil, nil], 0)", "[1, 3, 0, 2]"],
  rpn: ['run([3, 4, "+", 2, "*"], [], (o, a, b) => o == "+" ? a + b : a * b)', "14"],
  bfs: [`run("A", ${G}, u => { log.push(u) })`, "ABCDEFG", "", "log.join(\"\")"], dfs: [`run("A", ${G}, u => { log.push(u) })`, "ACFGBED", "", "log.join(\"\")"],
  inorder: [`in-order(${TREE}, u => { log.push(u) })`, "12346", "", "log.join(\"\")"], preorder: [`pre-order(${TREE}, u => { log.push(u) })`, "42136", "", "log.join(\"\")"], postorder: [`post-order(${TREE}, u => { log.push(u) })`, "13264", "", "log.join(\"\")"],
  dijkstra: ['run("A", { A: [{ to: "B", km: 4 }, { to: "C", km: 1 }], B: [], C: [{ to: "B", km: 2 }] }).B', "3", "return far"],
  astar: ["run(0, 5, n => [n - 1, n + 1], n => 5 - n)", "5"], flood: ["run([[1, 1, 0], [0, 1, 0], [1, 0, 0]], 0, 0, 7)", "[[7, 7, 0], [0, 7, 0], [1, 0, 0]]", "return grid"],
  maze: ['solve(0, 0)', '[["path", "wall"], ["path", "goal"]]', "", "maze", 'state maze = [["free", "wall"], ["free", "goal"]]; state path = nil'],
  stack: ["[push(3), enq(8), pop(), deq()].slice(2)", "[3, 1]", "", "", "state stack = [1]; state queue = [1]"],
  hash: ['put("ab", 5)', "[]|195", "", '"{buckets[1]}|{97 + 98}"', "state buckets = [[], [], [], [], []]"],
  linked: ["push-head(1)", "[1, 2, 9]", "", "[head.value, head.next.value, add-tail(head, 9).next.next.value]", "state head = { value: 2 }"],
};
for (const [id, [call, want, after = "", show = "", states = ""]] of Object.entries(WORK)) {
  if (!`work/${id}`.includes(only)) continue;
  n++;
  const l = LAB_CODE[id], out = [];
  const src = `app T { state log = []; ${states}\n on start { ${show ? `${call}; print(${show})` : `print(${call})`} }\n ${l.as === "body" ? `fn run(${l.given}) {\n${l.code}\n${after}\n}` : l.as === "inside" ? l.code : ""}\n<window title="t"></window> }\n${l.as === "top" ? l.code : ""}`;
  const p = await run({ source: src, onPrint: (x) => out.push(x), onProblem: (q) => out.push(`line ${q.line}: ${q.message}`) });
  p.step(1016);
  const got = out.join(" / ").replaceAll('"', "").replace(/^>? ?/, "");
  if (got !== want.replaceAll('"', "")) { bad++; console.log(`✗ work/${id}: ${got}, not ${want}`); }
}
for (const id of Object.keys(LAB_CODE)) if (!WORK[id] && id !== "flow") { bad++; console.log(`✗ ${id} has no work to do`); }
console.log(`${n - bad} of ${n} programs are fine`);
process.exit(bad ? 1 : 0);
