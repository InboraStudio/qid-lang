"use client";

import * as React from "react";
import { Play, Pause, StepForward, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SyncedCode, StatusBar } from "@/components/logic-lab-shared";
import { cn } from "@/lib/utils";

/* ── 1. RPN / Postfix Calculator (Stack Evaluator) ───────────────────── */
const RPN_LINES = [
  "for (tok : postfix_tokens) {",
  "    if (is_number(tok))",
  "        stack.push(tok);",
  "    else {",
  "        b = stack.pop(); a = stack.pop();",
  "        stack.push(apply(tok, a, b));",
  "    }",
  "}",
  "return stack.top(); // final answer!",
];

const RPN_PRESETS = [
  { label: "(3 + 4) * 2 = 14", tokens: ["3", "4", "+", "2", "*"] },
  { label: "10 - 2 * 3 + 4 = 8", tokens: ["10", "2", "3", "*", "-", "4", "+"] },
  { label: "8 / 2 * (2 + 2) = 16", tokens: ["8", "2", "/", "2", "2", "+", "*"] },
];

export function RpnCalcLab() {
  const [presetIdx, setPresetIdx] = React.useState(0);
  const preset = RPN_PRESETS[presetIdx];

  const steps = React.useMemo(() => {
    const out: { idx: number; stack: number[]; line: number; msg: string }[] = [
      { idx: -1, stack: [], line: 1, msg: `Evaluate postfix: ${preset.tokens.join(" ")}` },
    ];
    const st: number[] = [];
    preset.tokens.forEach((tok, i) => {
      if (/^\d+$/.test(tok)) {
        st.push(Number(tok));
        out.push({ idx: i, stack: st.slice(), line: 3, msg: `Push operand ${tok}` });
      } else {
        const b = st.pop() ?? 0;
        const a = st.pop() ?? 0;
        const res = tok === "+" ? a + b : tok === "-" ? a - b : tok === "*" ? a * b : a / b;
        st.push(res);
        out.push({ idx: i, stack: st.slice(), line: 6, msg: `Compute ${a} ${tok} ${b} = ${res} → push` });
      }
    });
    out.push({ idx: preset.tokens.length, stack: st.slice(), line: 9, msg: `Result = ${st[0]}` });
    return out;
  }, [preset]);

  const [cursor, setCursor] = React.useState(0);
  const [playing, setPlaying] = React.useState(false);

  React.useEffect(() => { setPlaying(false); setCursor(0); }, [presetIdx]);
  React.useEffect(() => {
    if (!playing) return;
    if (cursor >= steps.length - 1) { setPlaying(false); return; }
    const id = window.setTimeout(() => setCursor((c) => Math.min(steps.length - 1, c + 1)), 700);
    return () => window.clearTimeout(id);
  }, [playing, cursor, steps.length]);

  const s = steps[cursor];

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <div className="mb-3 flex flex-wrap gap-1.5">
          {RPN_PRESETS.map((p, i) => (
            <button
              key={p.label} type="button" onClick={() => setPresetIdx(i)}
              className={cn(
                "rounded-md border px-2.5 py-1 font-mono text-[11px] transition-colors",
                presetIdx === i ? "border-foreground/30 bg-accent font-medium text-foreground" : "border-border bg-card text-muted-foreground hover:text-foreground"
              )}
            >
              {p.label}
            </button>
          ))}
        </div>
        <div className="space-y-4 rounded-lg border border-border bg-background/70 p-5">
          <div>
            <div className="mb-1.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Postfix Token Stream</div>
            <div className="flex flex-wrap gap-2">
              {preset.tokens.map((t, i) => (
                <div
                  key={i}
                  className={cn(
                    "flex h-10 min-w-[40px] items-center justify-center rounded-md border px-2.5 font-mono text-xs font-semibold transition-all",
                    s.idx === i ? "scale-105 border-[#5e81ac] bg-[#5e81ac]/25 text-foreground"
                      : i < s.idx ? "border-border/50 bg-muted/40 text-muted-foreground/50"
                      : "border-border bg-card text-foreground"
                  )}
                >
                  {t}
                </div>
              ))}
            </div>
          </div>
          <div>
            <div className="mb-1.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Evaluation Stack</div>
            <div className="flex min-h-[48px] items-center gap-2 rounded-md border border-dashed border-border bg-card/50 px-3 py-2">
              {s.stack.length === 0 ? (
                <span className="font-mono text-[11px] text-muted-foreground/50">empty</span>
              ) : (
                s.stack.map((v, i) => (
                  <Badge key={`${v}-${i}`} variant={s.idx === preset.tokens.length ? "easy" : "subtle"} className="px-3 py-1 text-xs">
                    {v}
                  </Badge>
                ))
              )}
            </div>
          </div>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <Button size="sm" onClick={() => { if (!playing && cursor >= steps.length - 1) setCursor(0); setPlaying((p) => !p); }}>
            {playing ? <><Pause className="h-3.5 w-3.5" /> Pause</> : <><Play className="h-3.5 w-3.5" /> Play</>}
          </Button>
          <Button size="sm" variant="outline" onClick={() => { setPlaying(false); setCursor((c) => Math.min(steps.length - 1, c + 1)); }}><StepForward className="h-3.5 w-3.5" /> Step</Button>
          <Button size="sm" variant="ghost" onClick={() => { setPlaying(false); setCursor(0); }}><RotateCcw className="h-3.5 w-3.5" /> Reset</Button>
        </div>
        <StatusBar left={s.msg} right={`step ${cursor}/${steps.length - 1}`} />
      </div>
      <div className="lg:col-span-5">
        <SyncedCode filename="rpn_calc.c" badge="Stack Eval" lines={RPN_LINES} activeLine={s.line} />
      </div>
    </div>
  );
}

/* ── 2. Fast Power / Binary Exponentiation ───────────────────────────── */
const POW_LINES = [
  "long long res = 1;",
  "while (exp > 0) {",
  "    if (exp & 1) res *= base;",
  "    base *= base;  // square",
  "    exp >>= 1;     // next bit",
  "}",
  "return res;",
];

const POW_CASES = [
  { base: 3, exp: 13 },
  { base: 2, exp: 10 },
  { base: 5, exp: 7 },
];

export function FastPowerLab() {
  const [caseIdx, setCaseIdx] = React.useState(0);
  const { base: b0, exp: e0 } = POW_CASES[caseIdx];

  const steps = React.useMemo(() => {
    const out: { base: number; exp: number; res: number; bit: number; line: number; msg: string }[] = [
      { base: b0, exp: e0, res: 1, bit: e0 & 1, line: 1, msg: `Compute ${b0}^${e0} (binary ${e0.toString(2)}) in O(log n)` },
    ];
    let base = b0, exp = e0, res = 1;
    while (exp > 0) {
      const bit = exp & 1;
      if (bit) {
        res *= base;
        out.push({ base, exp, res, bit, line: 3, msg: `Bit is 1 → res = ${res}` });
      } else {
        out.push({ base, exp, res, bit, line: 3, msg: `Bit is 0 → skip multiply` });
      }
      base *= base;
      exp >>= 1;
      out.push({ base, exp, res, bit, line: 5, msg: `Square base=${base}, shift exp=${exp} (${exp.toString(2)})` });
    }
    out.push({ base, exp: 0, res, bit: 0, line: 7, msg: `Done! ${b0}^${e0} = ${res}` });
    return out;
  }, [b0, e0]);

  const [cursor, setCursor] = React.useState(0);
  const [playing, setPlaying] = React.useState(false);

  React.useEffect(() => { setPlaying(false); setCursor(0); }, [caseIdx]);
  React.useEffect(() => {
    if (!playing) return;
    if (cursor >= steps.length - 1) { setPlaying(false); return; }
    const id = window.setTimeout(() => setCursor((c) => Math.min(steps.length - 1, c + 1)), 680);
    return () => window.clearTimeout(id);
  }, [playing, cursor, steps.length]);

  const s = steps[cursor];

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <div className="mb-3 flex gap-1.5">
          {POW_CASES.map((c, i) => (
            <button
              key={`${c.base}^${c.exp}`} type="button" onClick={() => setCaseIdx(i)}
              className={cn(
                "rounded-md border px-2.5 py-1 font-mono text-[11px] transition-colors",
                caseIdx === i ? "border-foreground/30 bg-accent font-medium text-foreground" : "border-border bg-card text-muted-foreground hover:text-foreground"
              )}
            >
              {c.base}^{c.exp}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-3 rounded-lg border border-border bg-background/70 p-5 sm:grid-cols-4">
          {[
            { lbl: "base", val: s.base.toLocaleString() },
            { lbl: "exp (dec)", val: String(s.exp) },
            { lbl: "exp (bin)", val: s.exp.toString(2) },
            { lbl: "res", val: s.res.toLocaleString(), hi: true },
          ].map((x) => (
            <div key={x.lbl} className={cn("rounded-lg border p-3 text-center", x.hi ? "border-[#6b9e78] bg-[#6b9e78]/15" : "border-border bg-card")}>
              <div className="font-mono text-[9px] uppercase tracking-wider text-muted-foreground">{x.lbl}</div>
              <div className="mt-1 font-mono text-sm font-semibold text-foreground">{x.val}</div>
            </div>
          ))}
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <Button size="sm" onClick={() => { if (!playing && cursor >= steps.length - 1) setCursor(0); setPlaying((p) => !p); }}>
            {playing ? <><Pause className="h-3.5 w-3.5" /> Pause</> : <><Play className="h-3.5 w-3.5" /> Play</>}
          </Button>
          <Button size="sm" variant="outline" onClick={() => { setPlaying(false); setCursor((c) => Math.min(steps.length - 1, c + 1)); }}><StepForward className="h-3.5 w-3.5" /> Step</Button>
          <Button size="sm" variant="ghost" onClick={() => { setPlaying(false); setCursor(0); }}><RotateCcw className="h-3.5 w-3.5" /> Reset</Button>
        </div>
        <StatusBar left={s.msg} right={`step ${cursor}/${steps.length - 1}`} />
      </div>
      <div className="lg:col-span-5">
        <SyncedCode filename="fast_pow.c" badge="O(log b)" lines={POW_LINES} activeLine={s.line} />
      </div>
    </div>
  );
}

/* ── 3. Sieve of Eratosthenes (Primes 2..40) ─────────────────────────── */
const SIEVE_LINES = [
  "bool prime[41]; fill(prime, true);",
  "for (int p = 2; p * p <= 40; p++) {",
  "    if (!prime[p]) continue;",
  "    for (int m = p * p; m <= 40; m += p)",
  "        prime[m] = false; // cross out",
  "}",
  "// remaining true cells are primes!",
];

export function PrimeSieveLab() {
  const MAX = 40;
  const steps = React.useMemo(() => {
    const crossed = new Set<number>();
    const primes = new Set<number>();
    const out: { curP: number; crossed: number[]; primes: number[]; line: number; msg: string }[] = [
      { curP: 0, crossed: [], primes: [], line: 1, msg: "Assume all numbers 2..40 are prime" },
    ];
    for (let p = 2; p * p <= MAX; p++) {
      if (crossed.has(p)) continue;
      primes.add(p);
      const removed: number[] = [];
      for (let m = p * p; m <= MAX; m += p) {
        if (!crossed.has(m)) { crossed.add(m); removed.push(m); }
      }
      out.push({
        curP: p,
        crossed: Array.from(crossed),
        primes: Array.from(primes),
        line: 5,
        msg: `Prime ${p}: crossed out ${removed.length} multiple(s) (${removed.slice(0, 5).join(", ")}${removed.length > 5 ? "…" : ""})`,
      });
    }
    const allPrimes: number[] = [];
    for (let i = 2; i <= MAX; i++) if (!crossed.has(i)) allPrimes.push(i);
    out.push({ curP: 0, crossed: Array.from(crossed), primes: allPrimes, line: 7, msg: `Found ${allPrimes.length} primes in 2..40!` });
    return out;
  }, []);

  const [cursor, setCursor] = React.useState(0);
  const [playing, setPlaying] = React.useState(false);

  React.useEffect(() => {
    if (!playing) return;
    if (cursor >= steps.length - 1) { setPlaying(false); return; }
    const id = window.setTimeout(() => setCursor((c) => Math.min(steps.length - 1, c + 1)), 850);
    return () => window.clearTimeout(id);
  }, [playing, cursor, steps.length]);

  const s = steps[cursor];

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <div className="grid grid-cols-8 gap-1.5 rounded-lg border border-border bg-background/70 p-4 sm:grid-cols-10">
          {Array.from({ length: MAX - 1 }, (_, i) => i + 2).map((n) => {
            const isCross = s.crossed.includes(n);
            const isP = s.primes.includes(n);
            const isCur = s.curP === n;
            return (
              <div
                key={n}
                className={cn(
                  "flex h-9 items-center justify-center rounded border font-mono text-xs font-medium transition-colors",
                  isCur ? "border-[#5e81ac] bg-[#5e81ac]/30 text-foreground"
                    : isP ? "border-[#6b9e78] bg-[#6b9e78]/20 text-foreground"
                    : isCross ? "border-border/40 bg-muted/25 text-muted-foreground/35 line-through"
                    : "border-border bg-card text-foreground"
                )}
              >
                {n}
              </div>
            );
          })}
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <Button size="sm" onClick={() => { if (!playing && cursor >= steps.length - 1) setCursor(0); setPlaying((p) => !p); }}>
            {playing ? <><Pause className="h-3.5 w-3.5" /> Pause</> : <><Play className="h-3.5 w-3.5" /> Play</>}
          </Button>
          <Button size="sm" variant="outline" onClick={() => { setPlaying(false); setCursor((c) => Math.min(steps.length - 1, c + 1)); }}><StepForward className="h-3.5 w-3.5" /> Step</Button>
          <Button size="sm" variant="ghost" onClick={() => { setPlaying(false); setCursor(0); }}><RotateCcw className="h-3.5 w-3.5" /> Reset</Button>
          <div className="ml-auto flex gap-1.5"><Badge variant="easy">Prime</Badge><Badge variant="muted">Composite</Badge></div>
        </div>
        <StatusBar left={s.msg} right={`step ${cursor}/${steps.length - 1}`} />
      </div>
      <div className="lg:col-span-5">
        <SyncedCode filename="sieve.c" badge="O(n log log n)" lines={SIEVE_LINES} activeLine={s.line} />
      </div>
    </div>
  );
}
