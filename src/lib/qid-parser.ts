/*
 * Client-side QID (.qid) parser + lightweight C99 preview emitter.
 * Powers real-time editing and interactive preview inside the Playground.
 */

export interface QidParsedState {
  name: string;
  type: "int" | "string" | "bool" | "float" | "color" | "list";
  value: number | string | boolean | string[];
}

export interface QidStyleMap {
  [prop: string]: string;
}

export interface QidAstNode {
  tag: string;
  attrs: Record<string, string>;
  children: (QidAstNode | string)[];
  line: number;
}

export interface QidParseResult {
  tokens: Record<string, string>;
  classes: Record<string, QidStyleMap>;
  states: QidParsedState[];
  title: string;
  root: QidAstNode | null;
  emittedC: string;
  warnings: string[];
}

const NAMED_HEX: Record<string, string> = {
  white: "#FFFFFF", black: "#000000", red: "#F7768E", green: "#9ECE6A",
  mint: "#73DACA", emerald: "#34D399", blue: "#7AA2F7", sky: "#7DCFFF",
  cyan: "#2AC3DE", purple: "#BB9AF7", lavender: "#CBA6F7", pink: "#F5C2E7",
  rose: "#FB7185", yellow: "#E0AF68", amber: "#FBBF24", orange: "#FF9E64",
  coral: "#F87171", gray: "#787C99", grey: "#787C99", slate: "#2F3549",
  charcoal: "#181818", navy: "#161824", teal: "#14B8A6", indigo: "#6366F1",
  violet: "#8B5CF6", lime: "#A3E635", gold: "#F59E0B", silver: "#CBD5E1",
  cream: "#FEF3C7", midnight: "#0D0F14", obsidian: "#11131C",
  graphite: "#24283B", ice: "#C0CAF5",
};

export function resolveQidColor(raw: string | undefined, tokens: Record<string, string>): string | undefined {
  if (!raw) return undefined;
  let v = raw.trim();
  const varMatch = v.match(/^var\(\s*(--[a-zA-Z0-9_-]+)\s*\)$/);
  if (varMatch && tokens[varMatch[1]]) {
    v = tokens[varMatch[1]].trim();
  }
  const lower = v.toLowerCase();
  if (NAMED_HEX[lower]) return NAMED_HEX[lower];
  if (v.startsWith("theme.")) {
    const map: Record<string, string> = {
      "theme.surface": "#111114",
      "theme.surface_alt": "#18181c",
      "theme.text": "#ececef",
      "theme.text_muted": "#88888f",
      "theme.border": "#26262d",
      "theme.accent": "#7aa2f7",
      "theme.accent_soft": "rgba(122,162,247,0.16)",
      "theme.hover": "#1e1e24",
      "theme.warn": "#c89b54",
    };
    return map[v] || "#18181c";
  }
  return v;
}

function stripComments(src: string): string {
  return src
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/(^|[^:])\/\/.*$/gm, "$1");
}

function findMatchingBrace(src: string, openIdx: number): number {
  let depth = 0;
  let inStr: string | null = null;
  for (let i = openIdx; i < src.length; i++) {
    const ch = src[i];
    if (inStr) {
      if (ch === "\\" && i + 1 < src.length) { i++; continue; }
      if (ch === inStr) inStr = null;
      continue;
    }
    if (ch === '"' || ch === "'") { inStr = ch; continue; }
    if (ch === "{") depth++;
    else if (ch === "}") {
      depth--;
      if (depth === 0) return i;
    }
  }
  return -1;
}

function parseStyleDeclarations(body: string, tokens: Record<string, string>): QidStyleMap {
  const map: QidStyleMap = {};
  let i = 0;
  while (i < body.length) {
    while (i < body.length && /\s|;/.test(body[i])) i++;
    if (i >= body.length) break;
    if (body[i] === ".") {
      const open = body.indexOf("{", i);
      if (open === -1) break;
      const close = findMatchingBrace(body, open);
      i = close === -1 ? body.length : close + 1;
      continue;
    }
    const nextBrace = body.indexOf("{", i);
    const nextSemi = body.indexOf(";", i);
    const nextColon = body.indexOf(":", i);
    if (nextBrace !== -1 && (nextSemi === -1 || nextBrace < nextSemi) && (nextColon === -1 || nextBrace < nextColon)) {
      const close = findMatchingBrace(body, nextBrace);
      i = close === -1 ? body.length : close + 1;
      continue;
    }
    if (nextColon === -1) break;
    const key = body.slice(i, nextColon).trim().toLowerCase().replace(/\s+/g, "-");
    const end = nextSemi === -1 ? body.length : nextSemi;
    let val = body.slice(nextColon + 1, end).trim();
    val = val.replace(/var\(\s*(--[a-zA-Z0-9_-]+)\s*\)/g, (_, name) => tokens[name] || `var(${name})`);
    if (key && val) map[key] = val;
    i = end + 1;
  }
  return map;
}

function parseClasses(src: string, tokens: Record<string, string>, out: Record<string, QidStyleMap>) {
  let i = 0;
  while (i < src.length) {
    const ch = src[i];
    if (ch === "@" && src.slice(i).startsWith("@media")) {
      const open = src.indexOf("{", i);
      if (open === -1) break;
      const close = findMatchingBrace(src, open);
      i = close === -1 ? src.length : close + 1;
      continue;
    }
    if (ch === ".") {
      const m = src.slice(i).match(/^\.([a-zA-Z_][a-zA-Z0-9_-]*)\s*\{/);
      if (m) {
        const name = m[1];
        const open = src.indexOf("{", i);
        const close = findMatchingBrace(src, open);
        if (close === -1) break;
        const body = src.slice(open + 1, close);
        out[name] = { ...(out[name] || {}), ...parseStyleDeclarations(body, tokens) };
        parseClasses(body, tokens, out);
        i = close + 1;
        continue;
      }
    }
    i++;
  }
}

function parseJsx(src: string): { root: QidAstNode | null; warnings: string[] } {
  const warnings: string[] = [];
  let pos = 0;

  const skipWs = () => {
    while (pos < src.length && /\s/.test(src[pos])) pos++;
  };

  const readAttrValue = (): string => {
    skipWs();
    if (src[pos] === '"' || src[pos] === "'") {
      const q = src[pos++];
      let out = "";
      while (pos < src.length && src[pos] !== q) {
        out += src[pos++];
      }
      if (src[pos] === q) pos++;
      return out;
    }
    if (src[pos] === "{") {
      const close = findMatchingBrace(src, pos);
      if (close === -1) {
        warnings.push("Unclosed `{` attribute expression");
        pos = src.length;
        return "";
      }
      const expr = src.slice(pos + 1, close).trim();
      pos = close + 1;
      return `{${expr}}`;
    }
    let out = "";
    while (pos < src.length && !/[\s/>]/.test(src[pos])) out += src[pos++];
    return out;
  };

  const parseNode = (): QidAstNode | null => {
    skipWs();
    if (src[pos] !== "<") return null;
    if (src[pos + 1] === "/") return null;
    const startLine = src.slice(0, pos).split("\n").length;
    pos++;
    let tag = "";
    while (pos < src.length && /[a-zA-Z0-9_-]/.test(src[pos])) tag += src[pos++];
    if (!tag) return null;
    const attrs: Record<string, string> = {};

    while (pos < src.length) {
      skipWs();
      if (src[pos] === "/" && src[pos + 1] === ">") {
        pos += 2;
        return { tag: tag.toLowerCase(), attrs, children: [], line: startLine };
      }
      if (src[pos] === ">") {
        pos++;
        break;
      }
      let attrName = "";
      while (pos < src.length && /[a-zA-Z0-9_-]/.test(src[pos])) attrName += src[pos++];
      if (!attrName) { pos++; continue; }
      skipWs();
      if (src[pos] === "=") {
        pos++;
        attrs[attrName] = readAttrValue();
      } else {
        attrs[attrName] = "true";
      }
    }

    const children: (QidAstNode | string)[] = [];
    while (pos < src.length) {
      if (src.slice(pos, pos + 2) === "</") {
        const closeEnd = src.indexOf(">", pos);
        pos = closeEnd === -1 ? src.length : closeEnd + 1;
        break;
      }
      if (src[pos] === "<") {
        const child = parseNode();
        if (child) children.push(child);
        else pos++;
      } else {
        let text = "";
        while (pos < src.length && src[pos] !== "<") {
          text += src[pos++];
        }
        const collapsed = text.replace(/\s+/g, " ").trim();
        if (collapsed) children.push(collapsed);
      }
    }
    return { tag: tag.toLowerCase(), attrs, children, line: startLine };
  };

  const root = parseNode();
  return { root, warnings };
}

function countNodes(node: QidAstNode | null): number {
  if (!node) return 0;
  let total = 1;
  for (const c of node.children) {
    if (typeof c !== "string") total += countNodes(c);
  }
  return total;
}

function emitQuickC(
  title: string,
  states: QidParsedState[],
  tokens: Record<string, string>,
  root: QidAstNode | null
): string {
  const lines: string[] = [
    `/* Live preview C99 emitted from your edited .qid source */`,
    `#include "qid_runtime.h"`,
    ``,
    `static qid_app_t g_app;`,
  ];
  for (const st of states) {
    if (st.type === "string") lines.push(`static char s_${st.name}[QID_MAX_TEXT] = ${JSON.stringify(st.value)};`);
    else if (st.type === "int" || st.type === "bool") lines.push(`static int32_t s_${st.name} = ${st.value ? Number(st.value) : 0};`);
    else if (st.type === "float") lines.push(`static float s_${st.name} = ${st.value}f;`);
    else if (st.type === "list") {
      const items = Array.isArray(st.value) ? st.value : [];
      lines.push(`static const char *s_${st.name}[${Math.max(items.length, 16)}] = { ${items.map((x) => JSON.stringify(x)).join(", ")} };`);
    }
  }
  lines.push(``);
  lines.push(`int main(void) {`);
  lines.push(`    qid_app_init(&g_app, ${JSON.stringify(title)}, 640, 460);`);
  lines.push(`    /* tokens resolved: ${Object.keys(tokens).length}, nodes emitted: ${countNodes(root)} */`);

  let nid = 0;
  const walk = (n: QidAstNode, parent: number) => {
    const id = nid++;
    if (id > 24) return;
    const kindMap: Record<string, string> = {
      window: "QID_NODE_BOX", box: "QID_NODE_BOX", card: "QID_NODE_CARD",
      row: "QID_NODE_ROW", col: "QID_NODE_COL", grid: "QID_NODE_GRID",
      heading: "QID_NODE_TEXT", h1: "QID_NODE_TEXT", h2: "QID_NODE_TEXT",
      text: "QID_NODE_TEXT", p: "QID_NODE_TEXT", button: "QID_NODE_BUTTON",
      badge: "QID_NODE_BADGE", circle: "QID_NODE_CIRCLE", divider: "QID_NODE_DIVIDER",
      spacer: "QID_NODE_SPACER", input: "QID_NODE_INPUT", toggle: "QID_NODE_TOGGLE",
      checkbox: "QID_NODE_CHECKBOX", slider: "QID_NODE_SLIDER", progress: "QID_NODE_PROGRESS",
      ring: "QID_NODE_RING", spinner: "QID_NODE_SPINNER", icon: "QID_NODE_ICON",
      tabs: "QID_NODE_TABS", select: "QID_NODE_SELECT", scene3d: "QID_NODE_SCENE3D",
    };
    const enumName = kindMap[n.tag] || "QID_NODE_BOX";
    lines.push(`    int32_t n${id} = qid_node_add(&g_app, ${parent}, ${enumName}); /* <${n.tag}> */`);
    const textChild = n.children.find((c) => typeof c === "string") as string | undefined;
    if (textChild) {
      lines.push(`    qid_node_set_text(&g_app, n${id}, ${JSON.stringify(textChild.slice(0, 48))});`);
    }
    for (const c of n.children) {
      if (typeof c !== "string") walk(c, id);
    }
  };
  if (root) walk(root, -1);
  if (nid > 24) lines.push(`    /* ... ${countNodes(root) - 24} more nodes */`);
  lines.push(`    return qid_run(&g_app);`);
  lines.push(`}`);
  return lines.join("\n");
}

export function parseQidSource(raw: string): QidParseResult {
  const src = stripComments(raw);
  const warnings: string[] = [];

  // 1. Design tokens
  const tokens: Record<string, string> = {};
  const tokIdx = src.indexOf("tokens");
  if (tokIdx !== -1) {
    const m = src.slice(tokIdx).match(/^tokens\s*\{/);
    if (m) {
      const open = src.indexOf("{", tokIdx);
      const close = findMatchingBrace(src, open);
      if (close !== -1) {
        const body = src.slice(open + 1, close);
        const re = /(--[a-zA-Z0-9_-]+)\s*:\s*([^;}\n]+)/g;
        let tm: RegExpExecArray | null;
        while ((tm = re.exec(body)) !== null) tokens[tm[1]] = tm[2].trim();
      }
    }
  }

  // 2. Classes (exclude tokens/window bodies)
  const classes: Record<string, QidStyleMap> = {};
  const winMatch = src.match(/(?:window|layer)\s+[a-zA-Z_][a-zA-Z0-9_]*\s*\(\s*\)\s*\{/);
  const styleSource = winMatch && winMatch.index !== undefined ? src.slice(0, winMatch.index) : src;
  parseClasses(styleSource, tokens, classes);

  // 3. State variables inside window main()
  const states: QidParsedState[] = [];
  let winBody = "";
  if (winMatch && winMatch.index !== undefined) {
    const open = src.indexOf("{", winMatch.index);
    const close = findMatchingBrace(src, open);
    winBody = close === -1 ? src.slice(open + 1) : src.slice(open + 1, close);

    const retIdx = winBody.indexOf("return");
    const declPart = retIdx === -1 ? winBody : winBody.slice(0, retIdx);

    const stRe = /\b(int|string|text|bool|float|double|color|list)\s+([a-zA-Z_][a-zA-Z0-9_]*)\s*=\s*([^;\n]+)/g;
    let sm: RegExpExecArray | null;
    while ((sm = stRe.exec(declPart)) !== null) {
      const t = sm[1];
      const name = sm[2];
      const rhs = sm[3].trim();
      if (t === "list") {
        const items = [...rhs.matchAll(/"([^"]*)"/g)].map((x) => x[1]);
        states.push({ name, type: "list", value: items });
      } else if (t === "string" || t === "text" || t === "color") {
        const str = rhs.replace(/^["']|["']$/g, "");
        states.push({ name, type: "string", value: str });
      } else if (t === "bool") {
        states.push({ name, type: "bool", value: rhs === "true" || rhs === "1" });
      } else if (t === "float" || t === "double") {
        states.push({ name, type: "float", value: parseFloat(rhs) || 0 });
      } else {
        states.push({ name, type: "int", value: parseInt(rhs, 10) || 0 });
      }
    }
  }

  // 4. JSX tree inside return (...)
  let root: QidAstNode | null = null;
  if (winBody) {
    const retMatch = winBody.match(/return\s*\(/);
    if (retMatch && retMatch.index !== undefined) {
      const jsxStart = winBody.indexOf("<", retMatch.index);
      if (jsxStart !== -1) {
        const parsed = parseJsx(winBody.slice(jsxStart));
        root = parsed.root;
        warnings.push(...parsed.warnings);
      } else {
        warnings.push("No JSX root element found inside return (...)");
      }
    } else {
      warnings.push("No `return (...)` block found — showing CSS-block / static preview.");
    }
  } else {
    warnings.push("CSS-block or layer surface detected — showing rich built-in preview.");
  }

  const title = root?.attrs.title?.replace(/^["']|["']$/g, "") || "QID Live Window";
  const emittedC = emitQuickC(title, states, tokens, root);

  return { tokens, classes, states, title, root, emittedC, warnings };
}

export function evalInterpolation(
  text: string,
  stateMap: Record<string, number | string | boolean | string[]>
): string {
  return text.replace(/\{([^}]+)\}/g, (_, expr: string) => {
    const e = expr.trim();
    const lenM = e.match(/^len\(\s*([a-zA-Z_][a-zA-Z0-9_]*)\s*\)$/);
    if (lenM) {
      const v = stateMap[lenM[1]];
      return Array.isArray(v) ? String(v.length) : "0";
    }
    if (e in stateMap) {
      const v = stateMap[e];
      if (Array.isArray(v)) return `${v.length} items`;
      return String(v);
    }
    return `{${e}}`;
  });
}

export function evalCondition(
  expr: string,
  stateMap: Record<string, number | string | boolean | string[]>
): boolean {
  const clean = expr.replace(/^\{|\}$/g, "").trim();
  const m = clean.match(/^([a-zA-Z_][a-zA-Z0-9_]*)\s*(==|!=|>=|<=|>|<)\s*(.+)$/);
  if (m) {
    const left = stateMap[m[1]];
    const op = m[2];
    let right: string | number | boolean = m[3].trim();
    if (right === "true") right = true;
    else if (right === "false") right = false;
    else if (/^["'].*["']$/.test(right)) right = right.slice(1, -1);
    else if (!isNaN(Number(right))) right = Number(right);

    const ln = typeof left === "boolean" ? (left ? 1 : 0) : Number(left);
    const rn = typeof right === "boolean" ? (right ? 1 : 0) : Number(right);
    if (op === "==") return left == right;
    if (op === "!=") return left != right;
    if (op === ">") return ln > rn;
    if (op === "<") return ln < rn;
    if (op === ">=") return ln >= rn;
    if (op === "<=") return ln <= rn;
  }
  if (clean.startsWith("!")) {
    const v = stateMap[clean.slice(1).trim()];
    return !v;
  }
  const v = stateMap[clean];
  return Boolean(v);
}

export function runQidAction(
  expr: string,
  prev: Record<string, number | string | boolean | string[]>
): Record<string, number | string | boolean | string[]> {
  const next = { ...prev };
  const clean = expr.replace(/^\{|\}$/g, "").trim();
  const stmts = clean.split(";").map((s) => s.trim()).filter(Boolean);

  for (const s of stmts) {
    let m: RegExpMatchArray | null;
    if ((m = s.match(/^inc\(\s*([a-zA-Z_][a-zA-Z0-9_]*)\s*\)$/))) {
      next[m[1]] = Number(next[m[1]] || 0) + 1;
    } else if ((m = s.match(/^dec\(\s*([a-zA-Z_][a-zA-Z0-9_]*)\s*\)$/))) {
      next[m[1]] = Number(next[m[1]] || 0) - 1;
    } else if ((m = s.match(/^toggle\(\s*([a-zA-Z_][a-zA-Z0-9_]*)\s*\)$/))) {
      const cur = next[m[1]];
      next[m[1]] = typeof cur === "boolean" ? !cur : cur ? 0 : 1;
    } else if ((m = s.match(/^cycle\(\s*([a-zA-Z_][a-zA-Z0-9_]*)\s*,\s*(\d+)\s*\)$/))) {
      const mod = Math.max(1, parseInt(m[2], 10));
      next[m[1]] = (Number(next[m[1]] || 0) + 1) % mod;
    } else if ((m = s.match(/^push\(\s*([a-zA-Z_][a-zA-Z0-9_]*)\s*,\s*([a-zA-Z_][a-zA-Z0-9_]*|"[^"]*")\s*\)$/))) {
      const arr = Array.isArray(next[m[1]]) ? [...(next[m[1]] as string[])] : [];
      const item = m[2].startsWith('"') ? m[2].slice(1, -1) : String(next[m[2]] || "");
      if (item.trim()) arr.unshift(item);
      next[m[1]] = arr;
    } else if ((m = s.match(/^pop\(\s*([a-zA-Z_][a-zA-Z0-9_]*)\s*\)$/))) {
      const arr = Array.isArray(next[m[1]]) ? [...(next[m[1]] as string[])] : [];
      arr.shift();
      next[m[1]] = arr;
    } else if ((m = s.match(/^clear\(\s*([a-zA-Z_][a-zA-Z0-9_]*)\s*\)$/))) {
      next[m[1]] = [];
    } else if ((m = s.match(/^([a-zA-Z_][a-zA-Z0-9_]*)\s*=\s*!([a-zA-Z_][a-zA-Z0-9_]*)$/))) {
      next[m[1]] = !next[m[2]];
    } else if ((m = s.match(/^([a-zA-Z_][a-zA-Z0-9_]*)\s*=\s*([a-zA-Z_][a-zA-Z0-9_]*)\s*([+-])\s*(\d+)$/))) {
      const base = Number(next[m[2]] || 0);
      const delta = parseInt(m[4], 10);
      next[m[1]] = m[3] === "+" ? base + delta : base - delta;
    } else if ((m = s.match(/^([a-zA-Z_][a-zA-Z0-9_]*)\s*=\s*"([^"]*)"$/))) {
      next[m[1]] = evalInterpolation(m[2], next);
    } else if ((m = s.match(/^([a-zA-Z_][a-zA-Z0-9_]*)\s*=\s*(-?\d+(?:\.\d+)?)$/))) {
      next[m[1]] = Number(m[2]);
    } else if ((m = s.match(/^([a-zA-Z_][a-zA-Z0-9_]*)\s*=\s*(true|false)$/))) {
      next[m[1]] = m[2] === "true";
    }
  }

  return next;
}
