// Puts programs/ and content/ into TypeScript files, so that the pages can use them. Runs before dev and build.
import { readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
async function walk(dir, end, at = "") {
  const out = {};
  for (const e of (await readdir(path.join(root, dir, at), { withFileTypes: true })).sort((a, b) => a.name < b.name ? -1 : 1)) {
    const p = at ? `${at}/${e.name}` : e.name;
    if (e.isDirectory()) Object.assign(out, await walk(dir, end, p));
    else if (e.name.endsWith(end)) out[p] = await readFile(path.join(root, dir, p), "utf8");
  }
  return out;
}
const put = (file, name, data, from) => writeFile(path.join(root, "src/content", file), `// Made by scripts/programs.mjs from ${from}. Change it there.\nexport const ${name}: Record<string, string> = ${JSON.stringify(data, null, 1)};\n`);
await put("programs.gen.ts", "FILES", await walk("programs", ".qid"), "programs/");
const docs = await walk("content", ".md");
await put("docs.gen.ts", "DOCS", docs, "content/");

// What the menus and the search need, without the text of every page.
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const index = Object.entries(docs).map(([file, text]) => {
  const [, head, body] = text.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/) ?? (() => { throw new Error(`${file} has no head`); })();
  const m = Object.fromEntries(head.split("\n").map((l) => [l.slice(0, l.indexOf(":")), l.slice(l.indexOf(":") + 1).trim()]));
  const [section, name] = file.slice(0, -3).split("/");
  const headings = [], names = [];
  let fence = "", at = "";
  for (const l of body.split("\n")) {
    if (l.startsWith("```")) fence = fence ? "" : l.slice(3) || "text";
    else if (fence === "list") { const [n, w] = l.split(" | "); if (w) names.push([n, w.slice(0, 90), at]); }
    else if (!fence && l.startsWith("## ")) headings.push([(at = slug(l.slice(3))), l.slice(3).replaceAll("`", "")]);
  }
  return { section, slug: name, href: name === "index" ? `/${section}` : `/${section}/${name}`, title: m.title, summary: m.summary, level: m.level ?? "", minutes: Number(m.minutes ?? 0), order: Number(m.order ?? 99), label: m.label ?? m.title, demo: m.demo ?? "", headings, names };
}).sort((a, b) => a.section === b.section ? a.order - b.order : a.section < b.section ? -1 : 1);
await writeFile(path.join(root, "src/content/docs-index.gen.ts"), `// Made by scripts/programs.mjs from content/. Change it there.\nexport interface DocMeta { section: string; slug: string; href: string; title: string; summary: string; level: string; minutes: number; order: number; label: string; demo: string; headings: [string, string][]; names: [string, string, string][] }\nexport const DOC_INDEX: DocMeta[] = ${JSON.stringify(index, null, 1)};\n`);

// The same pages for language models, as plain text.
import { buildKnowledgePacks } from "./knowledge.mjs";
const SITE = "https://qid-lang.vercel.app";
const names = { learn: "Lessons", quinland: "Quinland", reference: "Reference" };
const order = ["learn", "quinland", "reference"];
const programs = await walk("programs", ".qid");
await buildKnowledgePacks({ root, docs, index, programs });
const about = "# QID (.qid)\n\n> The language for programs and desktops on Quin OS. A .qid file describes windows (`app`) or the panels of the Quinland desktop (`shell`), what they show, and what happens when they are used. `qid run file.qid` starts it.\n";
await writeFile(path.join(root, "public/llms.txt"), about + order.map((s) => `\n## ${names[s]}\n` + index.filter((d) => d.section === s).map((d) => `- [${d.title}](${SITE}${d.href}): ${d.summary}`).join("\n") + "\n").join("") + `\n## AI Knowledge Packs (.md downloads)\n- [Complete Knowledge Pack](${SITE}/qid-complete-knowledge.md): 100% of .qid syntax, tags, logical tags, design properties, control flow, switch/case patterns, loops, reference, lessons, Quinland, and working programs in one .md file.\n- [Compact AI Cheat Sheet](${SITE}/qid-ai-cheatsheet.md): low-token quick reference + base examples + anti-hallucination rules for system prompts.\n- [Knowledge Panel](${SITE}/knowledge): custom builder, preview, and one-click downloads.\n\n## Try it\n- [Playground](${SITE}/playground): write .qid and see it run in the browser.\n- [Algorithm lab](${SITE}/logic-lab): data structures and algorithms, step by step.\n\n## Everything in one file\n- [llms-full.txt](${SITE}/llms-full.txt)\n`);
await writeFile(path.join(root, "public/llms-full.txt"), about + index.filter((d) => d.slug !== "first-version").sort((a, b) => order.indexOf(a.section) - order.indexOf(b.section) || a.order - b.order).map((d) => {
  const body = docs[`${d.section}/${d.slug}.md`].replace(/^---[\s\S]*?\n---\n/, "").replace(/```live (\S+)\n```/g, (_, id) => "```qid " + id.split("/")[1] + ".qid\n" + programs[`${id}.qid`] + "```");
  return `\n# ${names[d.section]}: ${d.title}\n\n${d.summary}\n\n${body}`;
}).join("") + "\n# Algorithms\n" + Object.entries(programs).filter(([f]) => f.startsWith("dsa/")).map(([f, t]) => `\n## ${f.slice(4)}\n\n\`\`\`qid\n${t}\`\`\`\n`).join(""));
