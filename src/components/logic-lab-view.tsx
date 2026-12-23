"use client";

import * as React from "react";
import { Play, Pause, StepForward, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SyncedCode, StatusBar } from "@/components/logic-lab-shared";
import {
  BubbleSortLab,
  SelectionSortLab,
  InsertionSortLab,
  MergeSortLab,
  QuickSortLab,
} from "@/components/logic-lab-sorting";
import {
  LinearSearchLab,
  LinkedListLab,
  DfsGraphLab,
  TwoPointersLab,
} from "@/components/logic-lab-extra";
import {
  BstLab,
  TreeTraversalLab,
  MinHeapLab,
  HashMapLab,
} from "@/components/logic-lab-trees-hash";
import {
  FibonacciDpLab,
  SlidingWindowLab,
  DijkstraLab,
  MazeBacktrackLab,
} from "@/components/logic-lab-advanced";
import {
  AStarMazeLab,
  FloodFillLab,
  NQueensLab,
} from "@/components/logic-lab-puzzles";
import {
  RpnCalcLab,
  FastPowerLab,
  PrimeSieveLab,
} from "@/components/logic-lab-math";
import { QidExample } from "@/components/qid-example";
import { PROGRAMS, sourceOf, nameOf, filesOf } from "@/content/programs";
import { cn } from "@/lib/utils";

/* ── Reactive Flow ───────────────────────────────────────────────────── */

function ReactiveFlowLab() {
  const [price, setPrice] = React.useState(25);
  const [qty, setQty] = React.useState(3);
  const [activeLine, setActiveLine] = React.useState(0);
  const [pulsed, setPulsed] = React.useState<string>("");
  const [msg, setMsg] = React.useState("Click a control to watch state reach the let and the watch.");
  const [tag, setTag] = React.useState("idle");
  const timers = React.useRef<number[]>([]);

  const total = price * qty;
  const tier = total >= 100 ? "Bulk Tier" : "Standard";

  const trigger = (kind: "price" | "qty", nextPrice: number, nextQty: number) => {
    timers.current.forEach((id) => window.clearTimeout(id));
    timers.current = [];
    setPrice(nextPrice);
    setQty(nextQty);
    const nextTotal = nextPrice * nextQty;
    const nextTier = nextTotal >= 100 ? "Bulk Tier" : "Standard";

    setPulsed(kind);
    setActiveLine(kind === "price" ? 2 : 3);
    setMsg(`1. State mutated (${kind})`);
    setTag("state changed");

    timers.current.push(
      window.setTimeout(() => {
        setPulsed("total");
        setActiveLine(4);
        setMsg(`2. Recomputed total = $${nextTotal}`);
        setTag("let follows");
      }, 280),
      window.setTimeout(() => {
        setPulsed("ui");
        setActiveLine(6);
        setMsg(`3. watch patched badge → ${nextTier}`);
        setTag("drawn again");
      }, 600),
      window.setTimeout(() => { setPulsed(""); setActiveLine(0); }, 1100)
    );
  };

  React.useEffect(() => () => timers.current.forEach((id) => window.clearTimeout(id)), []);

  const nodes = [
    { id: "price", kind: "state", name: "price", val: `$${price}` },
    { id: "qty", kind: "state", name: "qty", val: `${qty}` },
    { id: "total", kind: "let", name: "total", val: `$${total}` },
    { id: "ui", kind: "ui node", name: "badge", val: tier },
  ];

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <div className="rounded-lg border border-border bg-background/70 p-5">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {nodes.map((n) => (
              <div
                key={n.id}
                className={cn(
                  "rounded-lg border p-3 text-center transition-all duration-200",
                  pulsed === n.id
                    ? "scale-[1.03] border-[#5e81ac] bg-[#5e81ac]/10 dark:border-[#93b0cb] dark:bg-[#93b0cb]/10"
                    : "border-border bg-card"
                )}
              >
                <div className="font-mono text-[9px] uppercase tracking-wider text-muted-foreground">{n.kind}</div>
                <div className="mt-0.5 font-mono text-[11px] text-muted-foreground">{n.name}</div>
                <div className="mt-1.5 text-sm font-semibold text-foreground">{n.val}</div>
              </div>
            ))}
          </div>
          <div className="mt-4 h-1 w-full overflow-hidden rounded-full bg-secondary">
            <div
              className={cn(
                "h-full rounded-full bg-[#5e81ac] transition-all duration-300 dark:bg-[#93b0cb]",
                pulsed === "price" || pulsed === "qty" ? "w-1/4" : pulsed === "total" ? "w-2/3" : pulsed === "ui" ? "w-full" : "w-0"
              )}
            />
          </div>
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          <Button size="sm" onClick={() => trigger("qty", price, Math.min(20, qty + 1))}>+ Qty</Button>
          <Button size="sm" variant="outline" onClick={() => trigger("qty", price, Math.max(1, qty - 1))}>− Qty</Button>
          <Button size="sm" variant="outline" onClick={() => trigger("price", Math.min(100, price + 5), qty)}>+$5 Price</Button>
          <Button size="sm" variant="ghost" onClick={() => trigger("qty", 25, 3)}>Reset</Button>
        </div>
        <StatusBar left={msg} right={tag} />
      </div>
      <div className="lg:col-span-5">
        <SyncedCode code="flow" badge="reactive" activeLine={activeLine} />
      </div>
    </div>
  );
}

/* ── Binary Search ───────────────────────────────────────────────────── */
const BS_ARR = [4, 11, 17, 23, 31, 45, 58, 72, 89];

function BinarySearchLab() {
  const [target, setTarget] = React.useState(58);
  const steps = React.useMemo(() => {
    const out: { low: number; high: number; mid: number; found: number; line: number; msg: string }[] = [];
    let low = 0, high = BS_ARR.length - 1;
    out.push({ low, high, mid: -1, found: -1, line: 1, msg: `Searching for ${target} in [${low}..${high}]` });
    while (low <= high) {
      const mid = (low + high) >> 1;
      out.push({ low, high, mid, found: -1, line: 3, msg: `mid=${mid} → arr[${mid}]=${BS_ARR[mid]}` });
      if (BS_ARR[mid] === target) {
        out.push({ low, high, mid, found: mid, line: 4, msg: `Found ${target} at index ${mid}!` });
        return out;
      } else if (BS_ARR[mid] < target) {
        low = mid + 1;
        out.push({ low, high, mid, found: -1, line: 5, msg: `${BS_ARR[mid]} < ${target} → low = ${low}` });
      } else {
        high = mid - 1;
        out.push({ low, high, mid, found: -1, line: 6, msg: `${BS_ARR[mid]} > ${target} → high = ${high}` });
      }
    }
    out.push({ low, high, mid: -1, found: -1, line: 7, msg: `${target} not found` });
    return out;
  }, [target]);

  const [cursor, setCursor] = React.useState(0);
  const [playing, setPlaying] = React.useState(false);

  React.useEffect(() => { setPlaying(false); setCursor(0); }, [target]);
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
          {BS_ARR.map((v, i) => {
            const elim = (i < s.low || i > s.high) && s.found !== i;
            const ptrs = [i === s.low ? "L" : "", i === s.mid ? "M" : "", i === s.high ? "H" : ""].filter(Boolean).join("/");
            return (
              <div key={i} className="flex flex-col items-center gap-1">
                <span className="h-3.5 font-mono text-[9px] font-semibold text-[#2f5578] dark:text-[#93b0cb]">{ptrs}</span>
                <div
                  className={cn(
                    "flex h-11 w-11 items-center justify-center rounded-md border font-mono text-xs font-semibold transition-all duration-200",
                    s.found === i ? "scale-105 border-[#6b9e78] bg-[#6b9e78]/20 text-foreground"
                      : s.mid === i ? "border-[#5e81ac] bg-[#5e81ac]/20 text-foreground"
                      : elim ? "border-border/50 bg-muted/30 text-muted-foreground/45"
                      : "border-border bg-card text-foreground"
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
          <Button size="sm" variant="outline" onClick={() => { setPlaying(false); setCursor((c) => Math.min(steps.length - 1, c + 1)); }}>
            <StepForward className="h-3.5 w-3.5" /> Step
          </Button>
          <Button size="sm" variant="ghost" onClick={() => { setPlaying(false); setCursor(0); }}>
            <RotateCcw className="h-3.5 w-3.5" /> Reset
          </Button>
          <label className="ml-auto flex items-center gap-2 text-xs text-muted-foreground">
            Target
            <select value={target} onChange={(e) => setTarget(Number(e.target.value))} className="h-8 rounded-md border border-input bg-card px-2 text-xs text-foreground">
              <option value={11}>11</option>
              <option value={31}>31</option>
              <option value={58}>58</option>
              <option value={89}>89</option>
              <option value={42}>42 (miss)</option>
            </select>
          </label>
        </div>
        <StatusBar left={s.msg} right={`step ${cursor}/${steps.length - 1}`} />
      </div>
      <div className="lg:col-span-5">
        <SyncedCode code="binary" badge="O(log n)" activeLine={s.line} />
      </div>
    </div>
  );
}

/* ── Stack & Queue ───────────────────────────────────────────────────── */

function StackQueueLab() {
  const [stack, setStack] = React.useState(["A", "B"]);
  const [queue, setQueue] = React.useState(["A", "B"]);
  const [seq, setSeq] = React.useState(67);
  const [activeLine, setActiveLine] = React.useState(0);
  const [msg, setMsg] = React.useState("Compare LIFO Stack vs FIFO Queue.");

  const nextChar = () => {
    const ch = String.fromCharCode(seq <= 90 ? seq : 65);
    setSeq((s) => (s >= 90 ? 65 : s + 1));
    return ch;
  };

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <div className="grid grid-cols-1 gap-4 rounded-lg border border-border bg-background/70 p-4 sm:grid-cols-2">
          <div className="flex flex-col justify-between gap-3">
            <div>
              <div className="mb-2 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Stack (LIFO)</div>
              <div className="flex min-h-[168px] flex-col-reverse justify-start gap-1.5 rounded-md border border-dashed border-border bg-card/50 p-2.5">
                {stack.map((v, i) => (
                  <div key={`${v}-${i}`} className="rounded border border-border bg-card py-1.5 text-center font-mono text-xs font-semibold">{v}</div>
                ))}
              </div>
            </div>
            <div className="flex gap-2">
              <Button size="sm" variant="outline" onClick={() => { if (stack.length >= 6) return; const v = nextChar(); setStack((s) => [...s, v]); setActiveLine(1); setMsg(`Pushed ${v}`); }}>Push</Button>
              <Button size="sm" variant="ghost" onClick={() => { if (!stack.length) return; const v = stack[stack.length - 1]; setStack((s) => s.slice(0, -1)); setActiveLine(2); setMsg(`Popped ${v}`); }}>Pop</Button>
            </div>
          </div>
          <div className="flex flex-col justify-between gap-3">
            <div>
              <div className="mb-2 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Queue (FIFO)</div>
              <div className="flex min-h-[168px] flex-wrap content-start gap-1.5 rounded-md border border-dashed border-border bg-card/50 p-2.5">
                {queue.map((v, i) => (
                  <div key={`${v}-${i}`} className="flex h-9 w-9 items-center justify-center rounded border border-border bg-card font-mono text-xs font-semibold">{v}</div>
                ))}
              </div>
            </div>
            <div className="flex gap-2">
              <Button size="sm" variant="outline" onClick={() => { if (queue.length >= 6) return; const v = nextChar(); setQueue((q) => [...q, v]); setActiveLine(3); setMsg(`Enqueued ${v}`); }}>Enqueue</Button>
              <Button size="sm" variant="ghost" onClick={() => { if (!queue.length) return; const v = queue[0]; setQueue((q) => q.slice(1)); setActiveLine(4); setMsg(`Dequeued ${v}`); }}>Dequeue</Button>
            </div>
          </div>
        </div>
        <StatusBar left={msg} right={`stack=${stack.length} · queue=${queue.length}`} />
      </div>
      <div className="lg:col-span-5">
        <SyncedCode code="stack" badge="LIFO / FIFO" activeLine={activeLine} />
      </div>
    </div>
  );
}

/* ── BFS Graph ───────────────────────────────────────────────────────── */
const BFS_ADJ: Record<string, string[]> = { A: ["B", "C"], B: ["D", "E"], C: ["F"], D: [], E: ["G"], F: ["G"], G: [] };
const BFS_POS: Record<string, [number, number]> = { A: [230, 32], B: [130, 96], C: [330, 96], D: [70, 166], E: [195, 166], F: [330, 166], G: [262, 198] };
const BFS_EDGES: [string, string][] = [["A", "B"], ["A", "C"], ["B", "D"], ["B", "E"], ["C", "F"], ["E", "G"], ["F", "G"]];

function BfsGraphLab() {
  const steps = React.useMemo(() => {
    const out: { current: string | null; q: string[]; visited: string[]; edges: string[]; line: number; msg: string }[] = [];
    const q = ["A"], seen = new Set(["A"]), visited: string[] = [], edges: string[] = [];
    out.push({ current: null, q: q.slice(), visited: [], edges: [], line: 1, msg: "Seed queue with A" });
    while (q.length) {
      const u = q.shift()!;
      visited.push(u);
      out.push({ current: u, q: q.slice(), visited: visited.slice(), edges: edges.slice(), line: 3, msg: `Visit ${u}` });
      for (const v of BFS_ADJ[u]) {
        if (!seen.has(v)) {
          seen.add(v); q.push(v); edges.push(`${u}-${v}`);
          out.push({ current: u, q: q.slice(), visited: visited.slice(), edges: edges.slice(), line: 5, msg: `Discover ${v} → enqueue` });
        }
      }
    }
    out.push({ current: null, q: [], visited: visited.slice(), edges: edges.slice(), line: 6, msg: `Complete: ${visited.join(" → ")}` });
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
        <div className="rounded-lg border border-border bg-background/70 p-3">
          <svg viewBox="0 0 460 226" className="h-56 w-full" aria-label="Breadth-First Search graph">
            {BFS_EDGES.map(([u, v]) => {
              const [x1, y1] = BFS_POS[u], [x2, y2] = BFS_POS[v];
              return <line key={`${u}-${v}`} x1={x1} y1={y1} x2={x2} y2={y2} strokeWidth={s.edges.includes(`${u}-${v}`) ? 2 : 1.25} className={s.edges.includes(`${u}-${v}`) ? "stroke-[#5e81ac] dark:stroke-[#93b0cb]" : "stroke-border"} />;
            })}
            {Object.entries(BFS_POS).map(([id, [x, y]]) => (
              <g key={id} transform={`translate(${x},${y})`}>
                <circle r={id === "G" ? 18 : 20} strokeWidth="1.5" className={cn("transition-colors duration-200", s.current === id ? "fill-[#5e81ac]/25 stroke-[#5e81ac]" : s.visited.includes(id) ? "fill-[#6b9e78]/20 stroke-[#6b9e78]" : s.q.includes(id) ? "fill-[#c89b54]/20 stroke-[#c89b54]" : "fill-card stroke-border")} />
                <text textAnchor="middle" dominantBaseline="central" className="fill-foreground font-mono text-xs font-semibold">{id}</text>
              </g>
            ))}
          </svg>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <Button size="sm" onClick={() => { if (!playing && cursor >= steps.length - 1) setCursor(0); setPlaying((p) => !p); }}>
            {playing ? <><Pause className="h-3.5 w-3.5" /> Pause</> : <><Play className="h-3.5 w-3.5" /> Play</>}
          </Button>
          <Button size="sm" variant="outline" onClick={() => { setPlaying(false); setCursor((c) => Math.min(steps.length - 1, c + 1)); }}><StepForward className="h-3.5 w-3.5" /> Step</Button>
          <Button size="sm" variant="ghost" onClick={() => { setPlaying(false); setCursor(0); }}><RotateCcw className="h-3.5 w-3.5" /> Reset</Button>
          <div className="ml-auto flex gap-1.5"><Badge variant="hard">Queued</Badge><Badge variant="medium">Current</Badge><Badge variant="easy">Visited</Badge></div>
        </div>
        <StatusBar left={s.msg} right={`queue: [${s.q.join(", ")}]`} />
      </div>
      <div className="lg:col-span-5">
        <SyncedCode code="bfs" badge="O(V + E)" activeLine={s.line} />
      </div>
    </div>
  );
}

/* The labs drawn in React come first, then the .qid programs from programs/dsa. */
interface Lab {
  id: string;
  label: string;
  cat: string;
  badge: string;
  render?: () => React.ReactNode;
  /** a .qid program that shows itself */
  program?: string;
  summary?: string;
}

const LABS: Lab[] = [
  { id: "astar", label: "A* Pathfinding", cat: "Mazes & Grid", badge: "f = g+h", render: () => <AStarMazeLab /> },
  { id: "maze", label: "Maze Solver", cat: "Mazes & Grid", badge: "DFS+Undo", render: () => <MazeBacktrackLab /> },
  { id: "flood", label: "Flood Fill", cat: "Mazes & Grid", badge: "Paint BFS", render: () => <FloodFillLab /> },
  { id: "nqueens", label: "N-Queens (4×4)", cat: "Backtracking", badge: "Undo", render: () => <NQueensLab /> },
  { id: "rpn", label: "Expression Calc", cat: "Math & Calc", badge: "RPN Stack", render: () => <RpnCalcLab /> },
  { id: "pow", label: "Fast Power", cat: "Math & Calc", badge: "O(log b)", render: () => <FastPowerLab /> },
  { id: "sieve", label: "Prime Sieve", cat: "Math & Calc", badge: "2..40", render: () => <PrimeSieveLab /> },
  { id: "flow", label: "Reactive Flow", cat: "Patterns", badge: "QID", render: () => <ReactiveFlowLab /> },
  { id: "bubble", label: "Bubble Sort", cat: "Sorting", badge: "O(n²)", render: () => <BubbleSortLab /> },
  { id: "selection", label: "Selection Sort", cat: "Sorting", badge: "O(n²)", render: () => <SelectionSortLab /> },
  { id: "insertion", label: "Insertion Sort", cat: "Sorting", badge: "O(n²)", render: () => <InsertionSortLab /> },
  { id: "merge", label: "Merge Sort", cat: "Sorting", badge: "O(n log n)", render: () => <MergeSortLab /> },
  { id: "quick", label: "Quick Sort", cat: "Sorting", badge: "O(n log n)", render: () => <QuickSortLab /> },
  { id: "linear", label: "Linear Search", cat: "Searching", badge: "O(n)", render: () => <LinearSearchLab /> },
  { id: "binary", label: "Binary Search", cat: "Searching", badge: "O(log n)", render: () => <BinarySearchLab /> },
  { id: "sq", label: "Stack & Queue", cat: "Structures", badge: "LIFO/FIFO", render: () => <StackQueueLab /> },
  { id: "linked", label: "Linked List", cat: "Structures", badge: "pointers", render: () => <LinkedListLab /> },
  { id: "heap", label: "Min-Heap", cat: "Structures", badge: "O(log n)", render: () => <MinHeapLab /> },
  { id: "hashmap", label: "Hash Map", cat: "Structures", badge: "chaining", render: () => <HashMapLab /> },
  { id: "bst", label: "BST Search", cat: "Trees", badge: "O(log n)", render: () => <BstLab /> },
  { id: "traverse", label: "Tree Traversals", cat: "Trees", badge: "DFS ×3", render: () => <TreeTraversalLab /> },
  { id: "bfs", label: "BFS Graph", cat: "Graphs", badge: "Queue", render: () => <BfsGraphLab /> },
  { id: "dfs", label: "DFS Graph", cat: "Graphs", badge: "Stack", render: () => <DfsGraphLab /> },
  { id: "dijkstra", label: "Dijkstra Path", cat: "Graphs", badge: "weighted", render: () => <DijkstraLab /> },
  { id: "dp", label: "Fibonacci DP", cat: "DP", badge: "O(n)", render: () => <FibonacciDpLab /> },
  { id: "window", label: "Sliding Window", cat: "Patterns", badge: "O(n)", render: () => <SlidingWindowLab /> },
  { id: "twoptr", label: "Two Pointers", cat: "Patterns", badge: "O(n)", render: () => <TwoPointersLab /> },
  ...PROGRAMS.filter((p) => p.group === "Algorithms").map((p) => ({ id: p.id.slice(4), label: p.title, cat: p.cat!, badge: p.badge!, summary: p.summary, program: p.id })),
];

const CATS = ["All", "Mazes & Grid", "Math & Calc", "Sorting", "Searching", "Structures", "Trees", "Graphs", "DP", "Backtracking", "Patterns"] as const;

export function LogicLabView({ lab }: { lab?: string }) {
  const [cat, setCat] = React.useState<(typeof CATS)[number]>("All");
  const [activeId, setActiveId] = React.useState<string>(LABS.some((l) => l.id === lab) ? lab! : "heap-sort");

  const panel = React.useRef<HTMLDivElement>(null);
  const show = (smooth: boolean) => panel.current?.scrollIntoView({ block: "start", behavior: smooth ? "smooth" : "auto" });
  // A link to one lab opens at that lab, not at the list above it.
  React.useEffect(() => { if (lab) show(false); }, [lab]);

  const visible = cat === "All" ? LABS : LABS.filter((l) => l.cat === cat);
  const current = visible.find((l) => l.id === activeId) || visible[0];

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-1.5">
        {CATS.map((c) => {
          const count = c === "All" ? LABS.length : LABS.filter((l) => l.cat === c).length;
          return (
            <button
              key={c}
              type="button"
              onClick={() => {
                setCat(c);
                const nextList = c === "All" ? LABS : LABS.filter((l) => l.cat === c);
                if (!nextList.some((l) => l.id === activeId)) setActiveId(nextList[0].id);
              }}
              className={cn(
                "rounded-md border px-3 py-1.5 text-xs transition-colors",
                cat === c
                  ? "border-foreground/30 bg-accent font-medium text-foreground"
                  : "border-border bg-card text-muted-foreground hover:bg-accent/50 hover:text-foreground"
              )}
            >
              {c} <span className="ml-1 font-mono text-[10px] opacity-65">{count}</span>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {visible.map((lab) => {
          const active = current.id === lab.id;
          return (
            <button
              key={lab.id}
              type="button"
              onClick={() => { setActiveId(lab.id); window.history.replaceState(null, "", `/logic-lab?lab=${lab.id}`); show(!window.matchMedia("(prefers-reduced-motion: reduce)").matches); }}
              className={cn(
                "flex flex-col items-start gap-1 rounded-lg border px-3 py-2.5 text-left transition-colors",
                active
                  ? "border-foreground/35 bg-accent text-foreground"
                  : "border-border bg-card text-muted-foreground hover:bg-accent/50 hover:text-foreground"
              )}
            >
              <span className="text-xs font-medium">{lab.label}</span>
              <span className="font-mono text-[10px] opacity-65">{lab.cat} · {lab.badge}</span>
            </button>
          );
        })}
      </div>

      <div ref={panel} className="scroll-mt-20 rounded-xl border border-border bg-card/50 p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
          <div className="flex items-center gap-2.5">
            <h2 className="text-lg font-semibold tracking-tight">{current.label}</h2>
            <Badge variant="muted">{current.cat}</Badge>
            <Badge variant="subtle">{current.badge}</Badge>
          </div>
          <span className="text-xs text-muted-foreground">
            {current.program ? "A .qid program, running" : "Step through it, and the code follows"}
          </span>
        </div>
        {current.render?.()}
        {current.program && (
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground">{current.summary}</p>
            <QidExample key={current.id} source={sourceOf(current.program)} name={nameOf(current.program)} files={filesOf(current.program)} demo={current.program} />
          </div>
        )}
      </div>
    </div>
  );
}
