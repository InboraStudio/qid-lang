"use client";

import * as React from "react";
import { Play, Pause, StepForward, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SyncedCode, StatusBar } from "@/components/logic-lab-shared";
import { cn } from "@/lib/utils";

/* ── 1. Dynamic Programming — Fibonacci Table ────────────────────────── */
const DP_LINES = [
  "int dp[n + 1];",
  "dp[0] = 0; dp[1] = 1;",
  "for (int i = 2; i <= n; i++) {",
  "    dp[i] = dp[i - 1] + dp[i - 2];",
  "}",
  "return dp[n]; // zero redundant calls",
];

export function FibonacciDpLab() {
  const N = 8;
  const steps = React.useMemo(() => {
    const dp: (number | null)[] = Array(N + 1).fill(null);
    const out: { dp: (number | null)[]; cur: number; deps: number[]; line: number; msg: string }[] = [];
    dp[0] = 0; dp[1] = 1;
    out.push({ dp: dp.slice(), cur: 1, deps: [], line: 2, msg: "Seed base cases: dp[0]=0, dp[1]=1" });
    for (let i = 2; i <= N; i++) {
      dp[i] = (dp[i - 1] ?? 0) + (dp[i - 2] ?? 0);
      out.push({
        dp: dp.slice(),
        cur: i,
        deps: [i - 1, i - 2],
        line: 4,
        msg: `dp[${i}] = dp[${i - 1}](${dp[i - 1]}) + dp[${i - 2}](${dp[i - 2]}) = ${dp[i]}`,
      });
    }
    out.push({ dp: dp.slice(), cur: N, deps: [], line: 6, msg: `Done! fib(${N}) = ${dp[N]} in O(n)` });
    return out;
  }, []);

  const [cursor, setCursor] = React.useState(0);
  const [playing, setPlaying] = React.useState(false);

  React.useEffect(() => {
    if (!playing) return;
    if (cursor >= steps.length - 1) { setPlaying(false); return; }
    const id = window.setTimeout(() => setCursor((c) => Math.min(steps.length - 1, c + 1)), 620);
    return () => window.clearTimeout(id);
  }, [playing, cursor, steps.length]);

  const s = steps[cursor];

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <div className="flex flex-wrap items-center justify-center gap-2 rounded-lg border border-border bg-background/70 px-4 py-10">
          {s.dp.map((v, i) => {
            const isCur = s.cur === i;
            const isDep = s.deps.includes(i);
            return (
              <div key={i} className="flex flex-col items-center gap-1">
                <div
                  className={cn(
                    "flex h-12 w-12 items-center justify-center rounded-md border font-mono text-xs font-semibold transition-all duration-200",
                    isCur ? "scale-105 border-[#6b9e78] bg-[#6b9e78]/20 text-foreground"
                      : isDep ? "border-[#5e81ac] bg-[#5e81ac]/20 text-foreground"
                      : v !== null ? "border-border bg-card text-foreground"
                      : "border-dashed border-border/60 bg-muted/20 text-muted-foreground/40"
                  )}
                >
                  {v === null ? "?" : v}
                </div>
                <span className="font-mono text-[9px] text-muted-foreground">dp[{i}]</span>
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
          <div className="ml-auto flex gap-1.5"><Badge variant="medium">Inputs</Badge><Badge variant="easy">Computed</Badge></div>
        </div>
        <StatusBar left={s.msg} right={`step ${cursor}/${steps.length - 1}`} />
      </div>
      <div className="lg:col-span-5">
        <SyncedCode filename="fib_dp.c" badge="DP · O(n)" lines={DP_LINES} activeLine={s.line} />
      </div>
    </div>
  );
}

/* ── 2. Sliding Window (Max Sum k=3) ─────────────────────────────────── */
const SW_ARR = [4, 2, 1, 7, 8, 1, 2, 8, 1];
const SW_K = 3;
const SW_LINES = [
  "int sum = 0, best = 0;",
  "for (int r = 0; r < n; r++) {",
  "    sum += arr[r];             // expand",
  "    if (r >= k - 1) {",
  "        best = max(best, sum);",
  "        sum -= arr[r - k + 1]; // slide",
  "    }",
  "}",
];

export function SlidingWindowLab() {
  const steps = React.useMemo(() => {
    const out: { l: number; r: number; sum: number; best: number; line: number; msg: string }[] = [];
    let sum = 0, best = 0;
    for (let r = 0; r < SW_ARR.length; r++) {
      const l = Math.max(0, r - SW_K + 1);
      sum += SW_ARR[r];
      if (r < SW_K - 1) {
        out.push({ l: 0, r, sum, best, line: 3, msg: `Expand window [0..${r}], sum = ${sum}` });
      } else {
        best = Math.max(best, sum);
        out.push({ l, r, sum, best, line: 5, msg: `Window [${l}..${r}] sum=${sum} · best=${best}` });
        sum -= SW_ARR[l];
      }
    }
    return out;
  }, []);

  const [cursor, setCursor] = React.useState(0);
  const [playing, setPlaying] = React.useState(false);

  React.useEffect(() => {
    if (!playing) return;
    if (cursor >= steps.length - 1) { setPlaying(false); return; }
    const id = window.setTimeout(() => setCursor((c) => Math.min(steps.length - 1, c + 1)), 650);
    return () => window.clearTimeout(id);
  }, [playing, cursor, steps.length]);

  const s = steps[cursor];

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <div className="flex flex-wrap items-center justify-center gap-2 rounded-lg border border-border bg-background/70 px-4 py-10">
          {SW_ARR.map((v, i) => {
            const inWin = i >= s.l && i <= s.r;
            return (
              <div key={i} className="flex flex-col items-center gap-1">
                <div
                  className={cn(
                    "flex h-11 w-11 items-center justify-center rounded-md border font-mono text-xs font-semibold transition-all duration-200",
                    inWin ? "scale-105 border-[#5e81ac] bg-[#5e81ac]/20 text-foreground" : "border-border bg-card text-muted-foreground"
                  )}
                >
                  {v}
                </div>
                <span className="font-mono text-[9px] text-muted-foreground">[{i}]</span>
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
          <Badge variant="easy" className="ml-auto">best = {s.best}</Badge>
        </div>
        <StatusBar left={s.msg} right={`k = ${SW_K} · O(n)`} />
      </div>
      <div className="lg:col-span-5">
        <SyncedCode filename="sliding_window.qid" badge="O(n)" lines={SW_LINES} activeLine={s.line} />
      </div>
    </div>
  );
}

/* ── 3. Dijkstra Shortest Path ───────────────────────────────────────── */
const DIJ_LINES = [
  "dist[src] = 0; pq.push({0, src});",
  "while (!pq.empty()) {",
  "    u = pq.pop_min();",
  "    for ({v, w} : adj[u])",
  "        if (dist[u] + w < dist[v]) {",
  "            dist[v] = dist[u] + w;",
  "            pq.push({dist[v], v});",
  "        }",
  "}",
];

const DIJ_POS: Record<string, [number, number]> = {
  A: [70, 108], B: [185, 42], C: [185, 174], D: [320, 42], E: [320, 174], F: [410, 108],
};
const DIJ_EDGES: [string, string, number][] = [
  ["A", "B", 4], ["A", "C", 2], ["C", "B", 1],
  ["B", "D", 5], ["C", "E", 8], ["B", "E", 10],
  ["D", "F", 2], ["E", "F", 3],
];

const DIJ_STEPS = [
  { cur: "A", settled: ["A"], dist: { A: 0, B: 4, C: 2, D: 99, E: 99, F: 99 }, active: ["A-B", "A-C"], line: 6, msg: "From A: relax B=4, C=2" },
  { cur: "C", settled: ["A", "C"], dist: { A: 0, B: 3, C: 2, D: 99, E: 10, F: 99 }, active: ["C-B", "C-E"], line: 6, msg: "Pick min C(2): shorter B=3!, E=10" },
  { cur: "B", settled: ["A", "C", "B"], dist: { A: 0, B: 3, C: 2, D: 8, E: 10, F: 99 }, active: ["B-D"], line: 6, msg: "Pick min B(3): relax D=8" },
  { cur: "D", settled: ["A", "C", "B", "D"], dist: { A: 0, B: 3, C: 2, D: 8, E: 10, F: 10 }, active: ["D-F"], line: 6, msg: "Pick min D(8): relax F=10" },
  { cur: "F", settled: ["A", "C", "B", "D", "E", "F"], dist: { A: 0, B: 3, C: 2, D: 8, E: 10, F: 10 }, active: ["A-C", "C-B", "B-D", "D-F"], line: 9, msg: "Shortest path A → C → B → D → F = 10" },
];

export function DijkstraLab() {
  const [cursor, setCursor] = React.useState(0);
  const [playing, setPlaying] = React.useState(false);

  React.useEffect(() => {
    if (!playing) return;
    if (cursor >= DIJ_STEPS.length - 1) { setPlaying(false); return; }
    const id = window.setTimeout(() => setCursor((c) => Math.min(DIJ_STEPS.length - 1, c + 1)), 900);
    return () => window.clearTimeout(id);
  }, [playing, cursor]);

  const s = DIJ_STEPS[cursor];

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <div className="rounded-lg border border-border bg-background/70 p-3">
          <svg viewBox="0 0 470 218" className="h-56 w-full" aria-label="Dijkstra weighted graph">
            {DIJ_EDGES.map(([u, v, w]) => {
              const [x1, y1] = DIJ_POS[u], [x2, y2] = DIJ_POS[v];
              const act = s.active.includes(`${u}-${v}`);
              return (
                <g key={`${u}-${v}`}>
                  <line x1={x1} y1={y1} x2={x2} y2={y2} strokeWidth={act ? 2.2 : 1.25} className={act ? "stroke-[#6b9e78]" : "stroke-border"} />
                  <text x={(x1 + x2) / 2} y={(y1 + y2) / 2 - 6} textAnchor="middle" className="fill-muted-foreground font-mono text-[10px]">
                    {w}
                  </text>
                </g>
              );
            })}
            {Object.entries(DIJ_POS).map(([id, [x, y]]) => {
              const d = s.dist[id as keyof typeof s.dist];
              const isCur = s.cur === id;
              const isSet = s.settled.includes(id);
              return (
                <g key={id} transform={`translate(${x},${y})`}>
                  <circle r={20} strokeWidth="1.5" className={isCur ? "fill-[#5e81ac]/25 stroke-[#5e81ac]" : isSet ? "fill-[#6b9e78]/20 stroke-[#6b9e78]" : "fill-card stroke-border"} />
                  <text textAnchor="middle" dominantBaseline="central" className="fill-foreground font-mono text-xs font-semibold">{id}</text>
                  <text y={31} textAnchor="middle" className="fill-muted-foreground font-mono text-[10px]">
                    {d === 99 ? "∞" : d}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <Button size="sm" onClick={() => { if (!playing && cursor >= DIJ_STEPS.length - 1) setCursor(0); setPlaying((p) => !p); }}>
            {playing ? <><Pause className="h-3.5 w-3.5" /> Pause</> : <><Play className="h-3.5 w-3.5" /> Play</>}
          </Button>
          <Button size="sm" variant="outline" onClick={() => { setPlaying(false); setCursor((c) => Math.min(DIJ_STEPS.length - 1, c + 1)); }}><StepForward className="h-3.5 w-3.5" /> Step</Button>
          <Button size="sm" variant="ghost" onClick={() => { setPlaying(false); setCursor(0); }}><RotateCcw className="h-3.5 w-3.5" /> Reset</Button>
        </div>
        <StatusBar left={s.msg} right={`step ${cursor}/${DIJ_STEPS.length - 1}`} />
      </div>
      <div className="lg:col-span-5">
        <SyncedCode filename="dijkstra.c" badge="O(E log V)" lines={DIJ_LINES} activeLine={s.line} />
      </div>
    </div>
  );
}

/* ── 4. Backtracking Maze Solver ─────────────────────────────────────── */
const MAZE = [
  [0, 0, 1, 0, 0],
  [1, 0, 1, 0, 1],
  [0, 0, 0, 0, 0],
  [0, 1, 1, 1, 0],
];
const MAZE_LINES = [
  "bool solve(r, c) {",
  "    if (at_goal(r, c)) return true;",
  "    if (blocked(r, c)) return false;",
  "    mark_path(r, c);",
  "    if (solve(r, c+1) || solve(r+1, c)",
  "     || solve(r, c-1) || solve(r-1, c))",
  "        return true;",
  "    backtrack(r, c); return false;",
  "}",
];

export function MazeBacktrackLab() {
  const steps = React.useMemo(() => {
    const out: { path: string[]; back: string[]; cur: string; found: boolean; line: number; msg: string }[] = [];
    const seen = new Set<string>();
    const path: string[] = [];
    const back = new Set<string>();
    const key = (r: number, c: number) => `${r},${c}`;

    const dfs = (r: number, c: number): boolean => {
      if (r < 0 || c < 0 || r >= 4 || c >= 5 || MAZE[r][c] === 1 || seen.has(key(r, c))) return false;
      const k = key(r, c);
      seen.add(k);
      path.push(k);
      out.push({ path: path.slice(), back: Array.from(back), cur: k, found: false, line: 4, msg: `Try cell (${r}, ${c})` });
      if (r === 3 && c === 4) {
        out.push({ path: path.slice(), back: Array.from(back), cur: k, found: true, line: 2, msg: `Goal reached! Path length = ${path.length}` });
        return true;
      }
      if (dfs(r, c + 1) || dfs(r + 1, c) || dfs(r, c - 1) || dfs(r - 1, c)) return true;
      path.pop();
      back.add(k);
      out.push({ path: path.slice(), back: Array.from(back), cur: k, found: false, line: 8, msg: `Dead end at (${r}, ${c}) — backtrack!` });
      return false;
    };
    dfs(0, 0);
    return out;
  }, []);

  const [cursor, setCursor] = React.useState(0);
  const [playing, setPlaying] = React.useState(false);

  React.useEffect(() => {
    if (!playing) return;
    if (cursor >= steps.length - 1) { setPlaying(false); return; }
    const id = window.setTimeout(() => setCursor((c) => Math.min(steps.length - 1, c + 1)), 420);
    return () => window.clearTimeout(id);
  }, [playing, cursor, steps.length]);

  const s = steps[cursor];

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <div className="flex items-center justify-center rounded-lg border border-border bg-background/70 p-6">
          <div className="grid grid-cols-5 gap-2">
            {MAZE.flatMap((row, r) =>
              row.map((cell, c) => {
                const k = `${r},${c}`;
                const isWall = cell === 1;
                const isGoal = r === 3 && c === 4;
                const isStart = r === 0 && c === 0;
                const inPath = s.path.includes(k);
                const isBack = s.back.includes(k);
                return (
                  <div
                    key={k}
                    className={cn(
                      "flex h-11 w-11 items-center justify-center rounded-md border font-mono text-[10px] font-semibold transition-colors duration-200",
                      isWall ? "border-border/50 bg-zinc-800/80 text-zinc-500 dark:bg-zinc-900"
                        : inPath && s.found ? "border-[#6b9e78] bg-[#6b9e78]/25 text-foreground"
                        : s.cur === k ? "border-[#5e81ac] bg-[#5e81ac]/30 text-foreground"
                        : inPath ? "border-[#6b9e78]/70 bg-[#6b9e78]/15 text-foreground"
                        : isBack ? "border-[#c89b54]/60 bg-[#c89b54]/15 text-muted-foreground"
                        : "border-border bg-card text-muted-foreground"
                    )}
                  >
                    {isWall ? "■" : isStart ? "S" : isGoal ? "G" : isBack ? "×" : ""}
                  </div>
                );
              })
            )}
          </div>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <Button size="sm" onClick={() => { if (!playing && cursor >= steps.length - 1) setCursor(0); setPlaying((p) => !p); }}>
            {playing ? <><Pause className="h-3.5 w-3.5" /> Pause</> : <><Play className="h-3.5 w-3.5" /> Play</>}
          </Button>
          <Button size="sm" variant="outline" onClick={() => { setPlaying(false); setCursor((c) => Math.min(steps.length - 1, c + 1)); }}><StepForward className="h-3.5 w-3.5" /> Step</Button>
          <Button size="sm" variant="ghost" onClick={() => { setPlaying(false); setCursor(0); }}><RotateCcw className="h-3.5 w-3.5" /> Reset</Button>
          <div className="ml-auto flex gap-1.5"><Badge variant="hard">Backtrack</Badge><Badge variant="easy">Path</Badge></div>
        </div>
        <StatusBar left={s.msg} right={`step ${cursor}/${steps.length - 1}`} />
      </div>
      <div className="lg:col-span-5">
        <SyncedCode filename="maze_backtrack.c" badge="DFS + Undo" lines={MAZE_LINES} activeLine={s.line} />
      </div>
    </div>
  );
}
