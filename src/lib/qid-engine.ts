/*
 * The .qid engine from Quin OS, compiled to WebAssembly (userspace/qid/web in the Quin OS repository).
 * It is the same parser, checker, layout and painter that runs on Quin. Only the desktop around it is a pretend one.
 */
export interface QidProblem {
  file: string;
  line: number;
  col: number;
  message: string;
}

export interface QidOptions {
  source: string;
  name?: string;
  files?: Record<string, string>;
  width?: number;
  height?: number;
  dark?: boolean;
  accent?: number;
  seed?: number;
  checkOnly?: boolean;
  now?: number;
  onPrint?: (line: string) => void;
  onAsked?: (what: string) => void;
  onCursor?: (kind: number) => void;
  onProblem?: (p: QidProblem) => void;
}

type Load = (path: string) => Promise<ArrayBuffer>;
type Exports = Record<string, (...a: number[]) => number> & {
  memory: WebAssembly.Memory;
  __indirect_function_table: WebAssembly.Table;
  __stack_pointer: WebAssembly.Global;
};

const enc = new TextEncoder();
const dec = new TextDecoder();
const THROWN = { qid: "syntax error" };

let modulePromise: Promise<WebAssembly.Module> | null = null;
const fontCache = new Map<string, Promise<Uint8Array | null>>();

const webLoad: Load = async (path) => {
  const r = await fetch(`/qid/${path}`);
  if (!r.ok) throw new Error(`${path}: ${r.status}`);
  return r.arrayBuffer();
};

function font(name: string, load: Load): Promise<Uint8Array | null> {
  let p = fontCache.get(name);
  if (!p) {
    p = load(`fonts/${name}`).then((b) => new Uint8Array(b), () => { fontCache.delete(name); return null; });
    fontCache.set(name, p);
  }
  return p;
}

const TEXT = ["Geist-Regular.ttf", "Geist-Medium.ttf", "Geist-SemiBold.ttf", "Geist-Bold.ttf"];
const ICONS = ["MaterialSymbols.names", "MaterialSymbols.ttf"];

function fontsFor(text: string): string[] {
  const want = [...TEXT];
  if (/mono/.test(text)) want.push("JetBrainsMono-Regular.ttf");
  if (/extrabold/.test(text)) want.push("Geist-ExtraBold.ttf");
  if (/icon/.test(text)) want.push(...ICONS);
  if (/filled/.test(text)) want.push("MaterialSymbolsFilled.ttf");
  if (/[^\x00-\x7f]/.test(text)) want.push("Inter-Regular.ttf", "JetBrainsMono-Regular.ttf");
  return [...new Set(want)];
}

export class QidProgram {
  problems: QidProblem[] = [];
  missing = new Set<string>();
  ok = false;
  crashed = false;

  private constructor(private x: Exports, private opt: QidOptions) {}

  static async start(opt: QidOptions, load: Load = webLoad): Promise<QidProgram> {
    if (!modulePromise) {
      modulePromise = load("engine.wasm").then((b) => WebAssembly.compile(b));
      modulePromise.catch(() => { modulePromise = null; });
    }
    const all = [opt.source, ...Object.values(opt.files || {})].join("\n");
    const names = opt.checkOnly ? [] : fontsFor(all);
    for (let round = 0; ; round++) {
      const [mod, ...data] = await Promise.all([modulePromise, ...names.map((n) => font(n, load))]);
      const fonts = new Map(names.map((n, i) => [n, data[i]]));
      const p = await QidProgram.run(mod, fonts, opt);
      const more = [...p.missing].filter((n) => !names.includes(n));
      if (!more.length || round > 2) return p;
      names.push(...more);
    }
  }

  private static async run(mod: WebAssembly.Module, fonts: Map<string, Uint8Array | null>, opt: QidOptions) {
    let x!: Exports;
    let p!: QidProgram;
    let line = "";
    const u8 = () => new Uint8Array(x.memory.buffer);
    const str = (a: number, n?: number) => {
      const m = u8();
      let e = a + (n ?? 0);
      if (n === undefined) { e = a; while (m[e]) e++; }
      return dec.decode(m.subarray(a, e));
    };
    const js = {
      num: (v: number, prec: number, g: number, out: number) => {
        let s = v.toFixed(Math.min(prec, 20));
        if (g) {
          s = v.toPrecision(Math.max(1, prec));
          if (!s.includes("e")) { if (s.includes(".")) s = s.replace(/\.?0+$/, ""); }
          else s = String(Number(s));
        }
        const b = enc.encode(s.slice(0, 400));
        u8().set(b, out);
        return b.length;
      },
      dbl: (a: number, n: number) => Number(str(a, n)),
      time: () => Date.now() / 1000,
      date: (t: number, out: number) => {
        const d = new Date(t * 1000);
        new Int32Array(x.memory.buffer, out, 7).set([d.getSeconds(), d.getMinutes(), d.getHours(), d.getDate(), d.getMonth(), d.getFullYear() - 1900, d.getDay()]);
      },
      say: (a: number, n: number) => {
        line += str(a, n);
        const parts = line.split("\n");
        line = parts.pop() as string;
        parts.forEach((l) => { if (!l.startsWith("qid: font")) opt.onPrint?.(l); });
      },
      font: (name: number, n: number) => {
        const f = str(name);
        const d = fonts.get(f);
        if (!d) { if (!fonts.has(f)) p.missing.add(f); return 0; }
        const at = x.mem(d.length + 1);
        u8().set(d, at);
        new Uint32Array(x.memory.buffer, n, 1)[0] = d.length;
        return at;
      },
      problem: (f: number, l: number, c: number, m: number) => {
        const q = { file: str(f), line: l, col: c, message: str(m) };
        p.problems.push(q);
        opt.onProblem?.(q);
      },
      asked: (a: number) => opt.onAsked?.(str(a)),
      cursor: (k: number) => opt.onCursor?.(k),
      try: (f: number) => {
        const sp = x.__stack_pointer.value;
        try { x.call(f); return 0; } catch (e) {
          if (e !== THROWN) throw e;
          x.__stack_pointer.value = sp;
          return 1;
        }
      },
      throw: () => { throw THROWN; },
    };
    const inst = await WebAssembly.instantiate(mod, { js, math: Math as unknown as WebAssembly.ModuleImports });
    x = inst.exports as unknown as Exports;
    p = new QidProgram(x, opt);
    const put = (s: string) => { const b = enc.encode(s); const a = x.mem(b.length + 1); const m = u8(); m.set(b, a); m[a + b.length] = 0; return [a, b.length]; };
    for (const [n, t] of Object.entries(opt.files || {})) { const [a] = put(n); const [b, len] = put(t); x.file(a, b, len); }
    const [name] = put(opt.name || "program.qid");
    const [text] = put(opt.source);
    p.ok = x.start(name, text, opt.width ?? 800, opt.height ?? 450, opt.dark === false ? 0 : 1, opt.accent ?? 0x6b9e78, opt.checkOnly ? 1 : 0, opt.now ?? performance.now(), opt.seed ?? ((Math.random() * 1e9) | 0)) === 0;
    return p;
  }

  private guard<T>(f: () => T, otherwise: T): T {
    if (!this.ok || this.crashed) return otherwise;
    try { return f(); } catch (e) {
      this.crashed = true;
      this.opt.onProblem?.({ file: "", line: 0, col: 0, message: `the engine stopped: ${(e as Error).message}` });
      return otherwise;
    }
  }

  get isApp() { return this.x.isapp() === 1; }
  get width() { return this.x.width(); }
  get height() { return this.x.height(); }
  /** bit 1: something moves, bit 2: there is a new picture, bit 4: the program has quit */
  step(now: number) { return this.guard(() => this.x.step(now), 0); }
  /** milliseconds until something has to happen by itself */
  next(now: number) { return this.guard(() => this.x.next(now), 1e9); }
  pixels() { return new Uint8ClampedArray(this.x.memory.buffer, this.x.pixels(), this.width * this.height * 4); }
  setDark(on: boolean) { this.guard(() => this.x.dark(on ? 1 : 0), 0); }
  resize(w: number, h: number) { this.guard(() => this.x.size(w, h), 0); }
  move(x: number, y: number) { this.guard(() => this.x.move(x, y), 0); }
  leave() { this.guard(() => this.x.leave(), 0); }
  button(b: number, down: boolean, mods = 0) { this.guard(() => this.x.button(b, down ? 1 : 0, mods), 0); }
  wheel(d: number) { this.guard(() => this.x.wheel(d), 0); }
  key(k: number, mods: number) { this.guard(() => this.x.key(k, mods), 0); }
}

export async function checkQid(source: string, files?: Record<string, string>): Promise<QidProblem[]> {
  return (await QidProgram.start({ source, files, checkOnly: true })).problems;
}

/** what a key press is called inside the engine, or null when it has no use for it */
export function keyOf(e: { key: string; shiftKey: boolean; ctrlKey: boolean; altKey: boolean; metaKey: boolean }): [number, number] | null {
  const m = (e.shiftKey ? 1 : 0) | (e.ctrlKey || e.metaKey ? 2 : 0) | (e.altKey ? 4 : 0);
  const far: Record<string, number> = { ArrowUp: 17, ArrowDown: 18, ArrowLeft: 19, ArrowRight: 20, Home: 21, End: 22, F2: 0xf2 };
  if (e.key in far) return [far[e.key], m | 16];
  const near: Record<string, number> = { Enter: 13, Escape: 27, Backspace: 8, Delete: 127 };
  if (e.key in near) return [near[e.key], m];
  if (e.key.length !== 1) return null;
  if (m & 2) { const c = e.key.toLowerCase().charCodeAt(0); return c >= 97 && c <= 122 ? [c - 96, m] : null; }
  const c = e.key.charCodeAt(0);
  return c < 127 ? [c, m] : null;
}
