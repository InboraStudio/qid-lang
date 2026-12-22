"use client";

import * as React from "react";
import { Play, Pause, StepForward, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SyncedCode, StatusBar } from "@/components/logic-lab-shared";
import { cn } from "@/lib/utils";

/* ── 1. A* Pathfinding (Click cells to toggle walls!) ────────────────── */
const ASTAR_ROWS = 6;
const ASTAR_COLS = 8;
const ASTAR_LINES = [
  "open.push(start, f = h(start));",
  "while (!open.empty()) {",
  "    cur = pop_lowest_f(open); // g + h",
  "    if (cur == goal) return path;",
  "    for (n : neighbors(cur)) {",
  "        g = dist[cur] + 1;",
  "        if (g < dist[n]) push(n, g + h(n));",
  "    }",
  "}",
];

const INITIAL_WALLS = new Set([
  "1,2", "2,2", "3,2", "4,2",
  "1,5", "2,5", "3,5",
]);

function buildAStarSteps(walls: Set<string>) {
  const start = "0,0", goal = "5,7";
  const key = (r: number, c: number) => `${r},${c}`;
  const h = (r: number, c: number) => Math.abs(5 - r) + Math.abs(7 - c);
  const gScore = new Map<string, number>([[start, 0]]);
  const cameFrom = new Map<string, string>();
  const open: string[] = [start];
  const closed = new Set<string>();
  const out: { cur: string; open: string[]; closed: string[]; path: string[]; found: boolean; line: number; msg: string }[] = [
    { cur: start, open: [start], closed: [], path: [], found: false, line: 1, msg: "Start at (0,0) → goal (5,7) using f = g + h" },
  ];

  while (open.length) {
    open.sort((a, b) => {
      const [ar, ac] = a.split(",").map(Number);
      const [br, bc] = b.split(",").map(Number);
      return ((gScore.get(a) ?? 999) + h(ar, ac)) - ((gScore.get(b) ?? 999) + h(br, bc));
    });
    const cur = open.shift()!;
    if (cur === goal) {
      const path: string[] = [];
      let p: string | undefined = cur;
      while (p) { path.unshift(p); p = cameFrom.get(p); }
      out.push({ cur, open: open.slice(), closed: Array.from(closed), path, found: true, line: 4, msg: `Goal reached! Shortest path = ${path.length} cells` });
      return out;
    }
    closed.add(cur);
    const [r, c] = cur.split(",").map(Number);
    const g = gScore.get(cur) ?? 0;
    out.push({ cur, open: open.slice(), closed: Array.from(closed), path: [], found: false, line: 3, msg: `Expand (${r},${c}) · g=${g}, h=${h(r, c)}, f=${g + h(r, c)}` });

    for (const [dr, dc] of [[0, 1], [1, 0], [0, -1], [-1, 0]]) {
      const nr = r + dr, nc = c + dc;
      const nk = key(nr, nc);
      if (nr < 0 || nc < 0 || nr >= ASTAR_ROWS || nc >= ASTAR_COLS || walls.has(nk) || closed.has(nk)) continue;
      if (g + 1 < (gScore.get(nk) ?? 999)) {
        cameFrom.set(nk, cur);
        gScore.set(nk, g + 1);
        if (!open.includes(nk)) open.push(nk);
      }
    }
  }
  out.push({ cur: "", open: [], closed: Array.from(closed), path: [], found: false, line: 9, msg: "No path — walls block the goal!" });
  return out;
}

export function AStarMazeLab() {
  const [walls, setWalls] = React.useState<Set<string>>(() => new Set(INITIAL_WALLS));
  const steps = React.useMemo(() => buildAStarSteps(walls), [walls]);
  const [cursor, setCursor] = React.useState(0);
  const [playing, setPlaying] = React.useState(false);

  React.useEffect(() => { setPlaying(false); setCursor(0); }, [walls]);
  React.useEffect(() => {
    if (!playing) return;
    if (cursor >= steps.length - 1) { setPlaying(false); return; }
    const id = window.setTimeout(() => setCursor((c) => Math.min(steps.length - 1, c + 1)), 220);
    return () => window.clearTimeout(id);
  }, [playing, cursor, steps.length]);

  const toggleWall = (k: string) => {
    if (k === "0,0" || k === "5,7") return;
    setWalls((prev) => {
      const next = new Set(prev);
      if (next.has(k)) next.delete(k);
      else next.add(k);
      return next;
    });
  };

  const s = steps[Math.min(cursor, steps.length - 1)];

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <div className="flex flex-col items-center gap-2 rounded-lg border border-border bg-background/70 p-4">
          <div className="grid grid-cols-8 gap-1.5">
            {Array.from({ length: ASTAR_ROWS * ASTAR_COLS }, (_, idx) => {
              const r = Math.floor(idx / ASTAR_COLS);
              const c = idx % ASTAR_COLS;
              const k = `${r},${c}`;
              const isStart = k === "0,0", isGoal = k === "5,7";
              const isWall = walls.has(k);
              const inPath = s.path.includes(k);
              const isClosed = s.closed.includes(k);
              const isOpen = s.open.includes(k);
              return (
                <button
                  key={k}
                  type="button"
                  onClick={() => toggleWall(k)}
                  aria-label={`Cell ${r},${c}`}
                  className={cn(
                    "flex h-9 w-9 items-center justify-center rounded border font-mono text-[10px] font-semibold transition-colors",
                    isWall ? "border-border/60 bg-zinc-800 text-zinc-500 dark:bg-zinc-900"
                      : inPath ? "border-[#6b9e78] bg-[#6b9e78]/30 text-foreground"
                      : s.cur === k ? "border-[#5e81ac] bg-[#5e81ac]/35 text-foreground"
                      : isClosed ? "border-[#5e81ac]/30 bg-[#5e81ac]/10 text-muted-foreground"
                      : isOpen ? "border-[#c89b54]/50 bg-[#c89b54]/15 text-foreground"
                      : "border-border bg-card text-muted-foreground hover:bg-accent"
                  )}
                >
                  {isStart ? "S" : isGoal ? "G" : isWall ? "■" : ""}
                </button>
              );
            })}
          </div>
          <span className="font-mono text-[10px] text-muted-foreground">
            Click any cell to toggle walls, then press Play
          </span>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <Button size="sm" onClick={() => { if (!playing && cursor >= steps.length - 1) setCursor(0); setPlaying((p) => !p); }}>
            {playing ? <><Pause className="h-3.5 w-3.5" /> Pause</> : <><Play className="h-3.5 w-3.5" /> Play</>}
          </Button>
          <Button size="sm" variant="outline" onClick={() => { setPlaying(false); setCursor((c) => Math.min(steps.length - 1, c + 1)); }}><StepForward className="h-3.5 w-3.5" /> Step</Button>
          <Button size="sm" variant="ghost" onClick={() => { setWalls(new Set(INITIAL_WALLS)); setCursor(0); setPlaying(false); }}><RotateCcw className="h-3.5 w-3.5" /> Reset Maze</Button>
          <div className="ml-auto flex gap-1.5"><Badge variant="hard">Open</Badge><Badge variant="medium">Visited</Badge><Badge variant="easy">Path</Badge></div>
        </div>
        <StatusBar left={s.msg} right={`step ${cursor}/${steps.length - 1}`} />
      </div>
      <div className="lg:col-span-5">
        <SyncedCode filename="astar.c" badge="f = g + h" lines={ASTAR_LINES} activeLine={s.line} />
      </div>
    </div>
  );
}

/* ── 2. Flood Fill (Bucket Paint BFS) ────────────────────────────────── */
const FF_LINES = [
  "queue.push({sr, sc});",
  "int old = grid[sr][sc];",
  "while (!queue.empty()) {",
  "    {r, c} = queue.pop_front();",
  "    grid[r][c] = new_color;",
  "    push_matching_4_neighbors(r, c, old);",
  "}",
];

const FF_INIT = [
  [0, 0, 1, 1, 0, 0],
  [0, 1, 1, 1, 1, 0],
  [1, 1, 0, 0, 1, 1],
  [1, 1, 0, 0, 1, 1],
  [0, 1, 1, 1, 1, 0],
  [0, 0, 1, 1, 0, 0],
];

export function FloodFillLab() {
  const [grid, setGrid] = React.useState<number[][]>(() => FF_INIT.map((r) => r.slice()));
  const [activeLine, setActiveLine] = React.useState(0);
  const [msg, setMsg] = React.useState("Click any cell to flood-fill its connected region in BFS waves!");
  const timers = React.useRef<number[]>([]);

  const fillFrom = (sr: number, sc: number) => {
    timers.current.forEach((id) => window.clearTimeout(id));
    timers.current = [];
    const oldVal = grid[sr][sc];
    const newVal = oldVal === 2 ? 1 : oldVal === 1 ? 2 : 2;
    const seen = new Set<string>([`${sr},${sc}`]);
    let layer: [number, number][] = [[sr, sc]];
    const work = grid.map((r) => r.slice());
    let wave = 0;
    setActiveLine(1);

    while (layer.length) {
      const next: [number, number][] = [];
      const curWave = layer;
      const wIdx = wave++;
      timers.current.push(
        window.setTimeout(() => {
          setGrid((prev) => {
            const copy = prev.map((r) => r.slice());
            for (const [rr, cc] of curWave) copy[rr][cc] = newVal;
            return copy;
          });
          setActiveLine(5);
          setMsg(`Wave #${wIdx + 1}: painted ${curWave.length} connected cell(s)`);
        }, wIdx * 180)
      );
      for (const [r, c] of curWave) {
        work[r][c] = newVal;
        for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
          const nr = r + dr, nc = c + dc;
          const k = `${nr},${nc}`;
          if (nr >= 0 && nc >= 0 && nr < 6 && nc < 6 && !seen.has(k) && work[nr][nc] === oldVal) {
            seen.add(k);
            next.push([nr, nc]);
          }
        }
      }
      layer = next;
    }
  };

  React.useEffect(() => () => timers.current.forEach((id) => window.clearTimeout(id)), []);

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <div className="flex flex-col items-center gap-2.5 rounded-lg border border-border bg-background/70 p-5">
          <div className="grid grid-cols-6 gap-1.5">
            {grid.flatMap((row, r) =>
              row.map((val, c) => (
                <button
                  key={`${r},${c}`}
                  type="button"
                  onClick={() => fillFrom(r, c)}
                  aria-label={`Paint ${r},${c}`}
                  className={cn(
                    "h-10 w-10 rounded-md border transition-colors duration-200",
                    val === 2
                      ? "border-[#6b9e78] bg-[#6b9e78]/35"
                      : val === 1
                      ? "border-[#5e81ac] bg-[#5e81ac]/30"
                      : "border-border bg-card hover:bg-accent"
                  )}
                />
              ))
            )}
          </div>
          <span className="font-mono text-[10px] text-muted-foreground">
            Click inside the ring, center hole, or corner background
          </span>
        </div>
        <div className="mt-3 flex gap-2">
          <Button size="sm" variant="ghost" onClick={() => { timers.current.forEach((id) => window.clearTimeout(id)); setGrid(FF_INIT.map((r) => r.slice())); setActiveLine(0); setMsg("Reset canvas"); }}>
            <RotateCcw className="h-3.5 w-3.5" /> Reset Canvas
          </Button>
        </div>
        <StatusBar left={msg} right="BFS wave" />
      </div>
      <div className="lg:col-span-5">
        <SyncedCode filename="flood_fill.c" badge="Paint BFS" lines={FF_LINES} activeLine={activeLine} />
      </div>
    </div>
  );
}

/* ── 3. N-Queens Backtracking (4×4 Board) ────────────────────────────── */
const NQ_LINES = [
  "bool place(int row) {",
  "    if (row == 4) return true; // solved!",
  "    for (int col = 0; col < 4; col++) {",
  "        if (!safe(row, col)) continue;",
  "        board[row] = col;",
  "        if (place(row + 1)) return true;",
  "        board[row] = -1; // backtrack!",
  "    }",
  "    return false;",
  "}",
];

export function NQueensLab() {
  const steps = React.useMemo(() => {
    const N = 4;
    const cols: number[] = Array(N).fill(-1);
    const out: { cols: number[]; tryR: number; tryC: number; bad: boolean; solved: boolean; line: number; msg: string }[] = [];
    const safe = (r: number, c: number) => {
      for (let pr = 0; pr < r; pr++) {
        if (cols[pr] === c || Math.abs(pr - r) === Math.abs(cols[pr] - c)) return false;
      }
      return true;
    };
    const solve = (r: number): boolean => {
      if (r === N) {
        out.push({ cols: cols.slice(), tryR: -1, tryC: -1, bad: false, solved: true, line: 2, msg: "Solved! All 4 queens are mutually safe." });
        return true;
      }
      for (let c = 0; c < N; c++) {
        if (!safe(r, c)) {
          out.push({ cols: cols.slice(), tryR: r, tryC: c, bad: true, solved: false, line: 4, msg: `Conflict at (${r}, ${c}) — skip` });
          continue;
        }
        cols[r] = c;
        out.push({ cols: cols.slice(), tryR: r, tryC: c, bad: false, solved: false, line: 5, msg: `Place Q at (${r}, ${c})` });
        if (solve(r + 1)) return true;
        cols[r] = -1;
        out.push({ cols: cols.slice(), tryR: r, tryC: c, bad: true, solved: false, line: 7, msg: `Backtrack from (${r}, ${c})` });
      }
      return false;
    };
    solve(0);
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
          <div className="grid grid-cols-4 gap-1.5">
            {Array.from({ length: 16 }, (_, idx) => {
              const r = Math.floor(idx / 4), c = idx % 4;
              const hasQ = s.cols[r] === c;
              const isTry = s.tryR === r && s.tryC === c;
              const darkSq = (r + c) % 2 === 1;
              return (
                <div
                  key={idx}
                  className={cn(
                    "flex h-12 w-12 items-center justify-center rounded-md border font-mono text-base font-semibold transition-colors",
                    hasQ && s.solved ? "border-[#6b9e78] bg-[#6b9e78]/25 text-foreground"
                      : hasQ ? "border-[#5e81ac] bg-[#5e81ac]/25 text-foreground"
                      : isTry && s.bad ? "border-[#c89b54] bg-[#c89b54]/20 text-foreground"
                      : darkSq ? "border-border bg-muted/60"
                      : "border-border bg-card"
                  )}
                >
                  {hasQ ? "♛" : isTry && s.bad ? "×" : ""}
                </div>
              );
            })}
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
        <SyncedCode filename="n_queens.c" badge="Backtrack" lines={NQ_LINES} activeLine={s.line} />
      </div>
    </div>
  );
}
