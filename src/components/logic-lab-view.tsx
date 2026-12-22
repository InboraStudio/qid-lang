"use client";

import * as React from "react";
import { Play, Pause, StepForward, RotateCcw, Shuffle } from "lucide-react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/disclosure";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

function SyncedCode({
  filename,
  badge,
  lines,
  activeLine,
}: {
  filename: string;
  badge: string;
  lines: string[];
  activeLine: number;
}) {
  return (
    <div className="overflow-hidden rounded-lg border border-border bg-[#f6f5f2] dark:bg-[#09090b]">
      <div className="flex items-center justify-between border-b border-border/80 bg-[#efede8] px-3.5 py-2 dark:bg-[#0d0d10]">
        <span className="font-mono text-[11px] text-zinc-600 dark:text-zinc-400">
          {filename}
        </span>
        <Badge variant="muted">{badge}</Badge>
      </div>
      <div className="overflow-x-auto py-2.5 font-mono text-[12px] leading-[1.7]">
        {lines.map((line, i) => {
          const lineNo = i + 1;
          const active = activeLine === lineNo;
          return (
            <div
              key={lineNo}
              className={cn(
                "flex gap-3 px-3.5 transition-colors duration-150",
                active
                  ? "bg-[#5e81ac]/15 text-foreground font-medium dark:bg-[#7aa2f7]/15 dark:text-white"
                  : "text-zinc-700 dark:text-zinc-300"
              )}
            >
              <span
                className={cn(
                  "w-5 shrink-0 select-none text-right text-[11px]",
                  active ? "text-[#2f5578] dark:text-[#93b0cb]" : "text-zinc-400 dark:text-zinc-600"
                )}
              >
                {lineNo}
              </span>
              <span className="whitespace-pre">{line}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function StatusBar({ left, right }: { left: React.ReactNode; right: string }) {
  return (
    <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-md border border-border bg-card px-3.5 py-2 text-xs text-muted-foreground">
      <span>{left}</span>
      <code className="font-mono text-[11px] text-foreground/80">{right}</code>
    </div>
  );
}

/* ── 1. Reactive Flow ────────────────────────────────────────────────── */
const FLOW_LINES = [
  "window Pricing() {",
  "    int price = 25;",
  "    int qty = 3;",
  "    derived total = price * qty;",
  "    watch total {",
  '        badge = total >= 100 ? "Bulk" : "Std";',
  "    }",
  "    return <button onClick={inc(qty)}>+1</button>;",
  "}",
];

function ReactiveFlowLab() {
  const [price, setPrice] = React.useState(25);
  const [qty, setQty] = React.useState(3);
  const [activeLine, setActiveLine] = React.useState(0);
  const [pulsed, setPulsed] = React.useState<string>("");
  const [msg, setMsg] = React.useState("Click a control to watch state propagate through derived & watch blocks.");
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
    setTag("dirty bit set");

    timers.current.push(
      window.setTimeout(() => {
        setPulsed("total");
        setActiveLine(4);
        setMsg(`2. Recomputed derived total = $${nextTotal}`);
        setTag("zero VDOM");
      }, 280),
      window.setTimeout(() => {
        setPulsed("ui");
        setActiveLine(6);
        setMsg(`3. watch patched badge → ${nextTier}`);
        setTag("paint_dirty = 1");
      }, 600),
      window.setTimeout(() => {
        setPulsed("");
        setActiveLine(0);
      }, 1100)
    );
  };

  React.useEffect(() => () => timers.current.forEach((id) => window.clearTimeout(id)), []);

  const nodes = [
    { id: "price", kind: "state", name: "price", val: `$${price}` },
    { id: "qty", kind: "state", name: "qty", val: `${qty}` },
    { id: "total", kind: "derived", name: "total", val: `$${total}` },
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
                <div className="font-mono text-[9px] uppercase tracking-wider text-muted-foreground">
                  {n.kind}
                </div>
                <div className="mt-0.5 font-mono text-[11px] text-muted-foreground">{n.name}</div>
                <div className="mt-1.5 text-sm font-semibold text-foreground">{n.val}</div>
              </div>
            ))}
          </div>
          <div className="mt-4 h-1 w-full overflow-hidden rounded-full bg-secondary">
            <div
              className={cn(
                "h-full rounded-full bg-[#5e81ac] transition-all duration-300 dark:bg-[#93b0cb]",
                pulsed === "price" || pulsed === "qty"
                  ? "w-1/4"
                  : pulsed === "total"
                  ? "w-2/3"
                  : pulsed === "ui"
                  ? "w-full"
                  : "w-0"
              )}
            />
          </div>
          <p className="mt-3 text-center text-[11px] text-muted-foreground">
            Signal pulse shows how <code className="font-mono text-foreground">.qid</code> updates only dirty nodes — zero VDOM tree diffing.
          </p>
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          <Button size="sm" onClick={() => trigger("qty", price, Math.min(20, qty + 1))}>
            + Qty
          </Button>
          <Button size="sm" variant="outline" onClick={() => trigger("qty", price, Math.max(1, qty - 1))}>
            − Qty
          </Button>
          <Button size="sm" variant="outline" onClick={() => trigger("price", Math.min(100, price + 5), qty)}>
            +$5 Price
          </Button>
          <Button size="sm" variant="ghost" onClick={() => trigger("qty", 25, 3)}>
            Reset
          </Button>
        </div>
        <StatusBar left={msg} right={tag} />
      </div>
      <div className="lg:col-span-5">
        <SyncedCode filename="pricing.qid" badge="reactive" lines={FLOW_LINES} activeLine={activeLine} />
      </div>
    </div>
  );
}

/* ── 2. Bubble Sort ──────────────────────────────────────────────────── */
const SORT_LINES = [
  "// Bubble Sort in .qid action block",
  "action sort_step(list arr) {",
  "    for (i = 0; i < n - 1; i++)",
  "        for (j = 0; j < n - 1 - i; j++)",
  "            if (arr[j] > arr[j + 1]) {",
  "                swap(arr[j], arr[j + 1]);",
  "            }",
  "    sync_bars(arr); // updates heights",
  "}",
];

type SortStep = { arr: number[]; cmp: number[]; swap: number[]; sortedFrom: number; line: number; msg: string };

function buildSortSteps(initial: number[]): SortStep[] {
  const a = initial.slice();
  const n = a.length;
  const out: SortStep[] = [{ arr: a.slice(), cmp: [], swap: [], sortedFrom: n, line: 2, msg: "Ready — click Play or Step" }];
  let swaps = 0;
  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - 1 - i; j++) {
      out.push({ arr: a.slice(), cmp: [j, j + 1], swap: [], sortedFrom: n - i, line: 5, msg: `Compare arr[${j}]=${a[j]} vs arr[${j + 1}]=${a[j + 1]}` });
      if (a[j] > a[j + 1]) {
        [a[j], a[j + 1]] = [a[j + 1], a[j]];
        swaps++;
        out.push({ arr: a.slice(), cmp: [], swap: [j, j + 1], sortedFrom: n - i, line: 6, msg: `Swap → arr[${j}]=${a[j]}, arr[${j + 1}]=${a[j + 1]}` });
      }
    }
  }
  out.push({ arr: a.slice(), cmp: [], swap: [], sortedFrom: 0, line: 8, msg: `Sorted in ${swaps} swaps!` });
  return out;
}

function BubbleSortLab() {
  const [steps, setSteps] = React.useState<SortStep[]>(() => buildSortSteps([42, 19, 64, 12, 53, 28, 37]));
  const [cursor, setCursor] = React.useState(0);
  const [playing, setPlaying] = React.useState(false);
  const [speed, setSpeed] = React.useState(260);

  React.useEffect(() => {
    if (!playing) return;
    if (cursor >= steps.length - 1) { setPlaying(false); return; }
    const id = window.setTimeout(() => setCursor((c) => Math.min(steps.length - 1, c + 1)), speed);
    return () => window.clearTimeout(id);
  }, [playing, cursor, steps.length, speed]);

  const s = steps[cursor];

  const shuffle = () => {
    setPlaying(false);
    const a = [42, 19, 64, 12, 53, 28, 37];
    for (let i = a.length - 1; i > 0; i--) {
      const k = Math.floor(Math.random() * (i + 1));
      [a[i], a[k]] = [a[k], a[i]];
    }
    setSteps(buildSortSteps(a));
    setCursor(0);
  };

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <div className="flex h-52 items-end justify-center gap-2.5 rounded-lg border border-border bg-background/70 px-5 pb-4 pt-6">
          {s.arr.map((v, idx) => {
            const isSwap = s.swap.includes(idx);
            const isCmp = s.cmp.includes(idx);
            const isSorted = idx >= s.sortedFrom;
            return (
              <div
                key={idx}
                className={cn(
                  "flex w-10 items-start justify-center rounded-t-md border pt-1.5 font-mono text-[11px] font-medium transition-all duration-200",
                  isSwap
                    ? "border-[#c89b54] bg-[#c89b54]/25 text-foreground"
                    : isCmp
                    ? "border-[#5e81ac] bg-[#5e81ac]/25 text-foreground"
                    : isSorted
                    ? "border-[#6b9e78] bg-[#6b9e78]/20 text-foreground"
                    : "border-border bg-card text-muted-foreground"
                )}
                style={{ height: `${Math.round(v * 2.1 + 26)}px` }}
              >
                {v}
              </div>
            );
          })}
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <Button
            size="sm"
            onClick={() => {
              if (!playing && cursor >= steps.length - 1) setCursor(0);
              setPlaying((p) => !p);
            }}
          >
            {playing ? <><Pause className="h-3.5 w-3.5" /> Pause</> : <><Play className="h-3.5 w-3.5" /> Play</>}
          </Button>
          <Button size="sm" variant="outline" onClick={() => { setPlaying(false); setCursor((c) => Math.min(steps.length - 1, c + 1)); }}>
            <StepForward className="h-3.5 w-3.5" /> Step
          </Button>
          <Button size="sm" variant="ghost" onClick={shuffle}>
            <Shuffle className="h-3.5 w-3.5" /> Shuffle
          </Button>
          <label className="ml-auto flex items-center gap-2 text-xs text-muted-foreground">
            Speed
            <select
              value={speed}
              onChange={(e) => setSpeed(Number(e.target.value))}
              className="h-8 rounded-md border border-input bg-card px-2 text-xs text-foreground"
            >
              <option value={520}>Slow</option>
              <option value={260}>Normal</option>
              <option value={110}>Fast</option>
            </select>
          </label>
        </div>
        <StatusBar left={s.msg} right={`step ${cursor}/${steps.length - 1}`} />
      </div>
      <div className="lg:col-span-5">
        <SyncedCode filename="bubble_sort.qid (concept)" badge="O(n²)" lines={SORT_LINES} activeLine={s.line} />
      </div>
    </div>
  );
}

/* ── 3. Binary Search ────────────────────────────────────────────────── */
const BS_ARR = [4, 11, 17, 23, 31, 45, 58, 72, 89];
const BS_LINES = [
  "int low = 0, high = n - 1;",
  "while (low <= high) {",
  "    int mid = (low + high) / 2;",
  "    if (arr[mid] == target)",
  "        return mid; // found!",
  "    else if (arr[mid] < target)",
  "        low = mid + 1;",
  "    else",
  "        high = mid - 1;",
  "}",
];

type BsStep = { low: number; high: number; mid: number; found: number; line: number; msg: string };

function buildBsSteps(target: number): BsStep[] {
  const out: BsStep[] = [];
  let low = 0;
  let high = BS_ARR.length - 1;
  out.push({ low, high, mid: -1, found: -1, line: 1, msg: `Searching for ${target} in [${low}..${high}]` });
  while (low <= high) {
    const mid = (low + high) >> 1;
    out.push({ low, high, mid, found: -1, line: 3, msg: `mid = ${mid} → arr[${mid}] = ${BS_ARR[mid]}` });
    if (BS_ARR[mid] === target) {
      out.push({ low, high, mid, found: mid, line: 5, msg: `Found ${target} at index ${mid}!` });
      return out;
    } else if (BS_ARR[mid] < target) {
      low = mid + 1;
      out.push({ low, high, mid, found: -1, line: 7, msg: `${BS_ARR[mid]} < ${target} → drop left half, low = ${low}` });
    } else {
      high = mid - 1;
      out.push({ low, high, mid, found: -1, line: 9, msg: `${BS_ARR[mid]} > ${target} → drop right half, high = ${high}` });
    }
  }
  out.push({ low, high, mid: -1, found: -1, line: 10, msg: `${target} not in array` });
  return out;
}

function BinarySearchLab() {
  const [target, setTarget] = React.useState(58);
  const steps = React.useMemo(() => buildBsSteps(target), [target]);
  const [cursor, setCursor] = React.useState(0);
  const [playing, setPlaying] = React.useState(false);

  React.useEffect(() => {
    setPlaying(false);
    setCursor(0);
  }, [target]);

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
        <div className="flex flex-wrap items-center justify-center gap-2 rounded-lg border border-border bg-background/70 px-4 py-10">
          {BS_ARR.map((v, i) => {
            const elim = (i < s.low || i > s.high) && s.found !== i;
            const isFound = s.found === i;
            const isMid = s.mid === i;
            const ptrs = [i === s.low ? "L" : "", i === s.mid ? "M" : "", i === s.high ? "H" : ""].filter(Boolean).join("/");
            return (
              <div key={i} className="flex flex-col items-center gap-1">
                <span className="h-3.5 font-mono text-[9px] font-semibold text-[#2f5578] dark:text-[#93b0cb]">
                  {ptrs}
                </span>
                <div
                  className={cn(
                    "flex h-11 w-11 items-center justify-center rounded-md border font-mono text-xs font-semibold transition-all duration-200",
                    isFound
                      ? "scale-105 border-[#6b9e78] bg-[#6b9e78]/20 text-foreground"
                      : isMid
                      ? "border-[#5e81ac] bg-[#5e81ac]/20 text-foreground"
                      : elim
                      ? "border-border/50 bg-muted/30 text-muted-foreground/45"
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
          <Button
            size="sm"
            onClick={() => {
              if (!playing && cursor >= steps.length - 1) setCursor(0);
              setPlaying((p) => !p);
            }}
          >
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
            <select
              value={target}
              onChange={(e) => setTarget(Number(e.target.value))}
              className="h-8 rounded-md border border-input bg-card px-2 text-xs text-foreground"
            >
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
        <SyncedCode filename="binary_search.c / .qid logic" badge="O(log n)" lines={BS_LINES} activeLine={s.line} />
      </div>
    </div>
  );
}

/* ── 4. Stack & Queue (LIFO / FIFO) ──────────────────────────────────── */
const SQ_LINES = [
  "// Concept model (LIFO & FIFO) + .qid motion",
  "// Real .qid stores items in C/list + int top",
  "action push(val)  { stack[top++] = val; }",
  "action pop()      { return stack[--top]; }",
  "action enq(val)   { queue[tail++] = val; }",
  "action deq()      { return queue[head++]; }",
  "// Cards animate via enter: slide-up; exit: pop;",
  "// Zero VDOM — only changed slots repaint",
];

function StackQueueLab() {
  const [stack, setStack] = React.useState(["A", "B"]);
  const [queue, setQueue] = React.useState(["A", "B"]);
  const [seq, setSeq] = React.useState(67);
  const [activeLine, setActiveLine] = React.useState(0);
  const [msg, setMsg] = React.useState("Try pushing/popping or enqueueing/dequeuing to compare LIFO vs FIFO.");
  const [tag, setTag] = React.useState("ready");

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
              <div className="mb-2 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                Stack (LIFO — top pops first)
              </div>
              <div className="flex min-h-[168px] flex-col-reverse justify-start gap-1.5 rounded-md border border-dashed border-border bg-card/50 p-2.5">
                {stack.map((v, i) => (
                  <div
                    key={`${v}-${i}`}
                    className="rounded border border-border bg-card py-1.5 text-center font-mono text-xs font-semibold text-foreground"
                  >
                    {v}
                  </div>
                ))}
              </div>
            </div>
            <div className="flex gap-2">
              <Button
                size="sm"
                variant="outline"
                onClick={() => {
                  if (stack.length >= 6) { setMsg("Stack full (cap 6)"); setTag("LIFO"); return; }
                  const v = nextChar();
                  setStack((s) => [...s, v]);
                  setActiveLine(3);
                  setMsg(`Pushed ${v} onto top of Stack`);
                  setTag(`size = ${stack.length + 1}`);
                }}
              >
                Push
              </Button>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => {
                  if (!stack.length) { setMsg("Stack is empty"); setTag("underflow"); return; }
                  const v = stack[stack.length - 1];
                  setStack((s) => s.slice(0, -1));
                  setActiveLine(4);
                  setMsg(`Popped ${v} (Last In, First Out)`);
                  setTag(`size = ${stack.length - 1}`);
                }}
              >
                Pop
              </Button>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-3">
            <div>
              <div className="mb-2 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                Queue (FIFO — front leaves first)
              </div>
              <div className="flex min-h-[168px] flex-wrap content-start gap-1.5 rounded-md border border-dashed border-border bg-card/50 p-2.5">
                {queue.map((v, i) => (
                  <div
                    key={`${v}-${i}`}
                    className="flex h-9 w-9 items-center justify-center rounded border border-border bg-card font-mono text-xs font-semibold text-foreground"
                  >
                    {v}
                  </div>
                ))}
              </div>
            </div>
            <div className="flex gap-2">
              <Button
                size="sm"
                variant="outline"
                onClick={() => {
                  if (queue.length >= 6) { setMsg("Queue full (cap 6)"); setTag("FIFO"); return; }
                  const v = nextChar();
                  setQueue((q) => [...q, v]);
                  setActiveLine(5);
                  setMsg(`Enqueued ${v} at back of Queue`);
                  setTag(`size = ${queue.length + 1}`);
                }}
              >
                Enqueue
              </Button>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => {
                  if (!queue.length) { setMsg("Queue is empty"); setTag("empty"); return; }
                  const v = queue[0];
                  setQueue((q) => q.slice(1));
                  setActiveLine(6);
                  setMsg(`Dequeued ${v} (First In, First Out)`);
                  setTag(`size = ${queue.length - 1}`);
                }}
              >
                Dequeue
              </Button>
            </div>
          </div>
        </div>
        <StatusBar left={msg} right={tag} />
      </div>
      <div className="lg:col-span-5">
        <SyncedCode filename="stack_queue.qid (concept)" badge="enter / exit" lines={SQ_LINES} activeLine={activeLine} />
      </div>
    </div>
  );
}

/* ── 5. BFS Graph Traversal ──────────────────────────────────────────── */
const BFS_LINES = [
  "queue.push(start); seen[start] = true;",
  "while (!queue.empty()) {",
  "    int u = queue.pop_front();",
  "    visit(u); // highlights node in UI",
  "    for (int v : adj[u]) {",
  "        if (!seen[v]) {",
  "            seen[v] = true;",
  "            queue.push(v);",
  "        }",
  "    }",
  "}",
];

const BFS_ADJ: Record<string, string[]> = {
  A: ["B", "C"], B: ["D", "E"], C: ["F"], D: [], E: ["G"], F: ["G"], G: [],
};

const BFS_POS: Record<string, [number, number]> = {
  A: [230, 32], B: [130, 96], C: [330, 96], D: [70, 166], E: [195, 166], F: [330, 166], G: [262, 198],
};

const BFS_EDGES: [string, string][] = [
  ["A", "B"], ["A", "C"], ["B", "D"], ["B", "E"], ["C", "F"], ["E", "G"], ["F", "G"],
];

function buildBfsSteps() {
  const out: { current: string | null; q: string[]; visited: string[]; edges: string[]; line: number; msg: string }[] = [];
  const q = ["A"];
  const seen = new Set(["A"]);
  const visited: string[] = [];
  const edges: string[] = [];
  out.push({ current: null, q: q.slice(), visited: [], edges: [], line: 1, msg: "Seed frontier queue with start node A" });
  while (q.length) {
    const u = q.shift()!;
    visited.push(u);
    out.push({ current: u, q: q.slice(), visited: visited.slice(), edges: edges.slice(), line: 4, msg: `Pop & visit ${u}` });
    for (const v of BFS_ADJ[u]) {
      if (!seen.has(v)) {
        seen.add(v);
        q.push(v);
        edges.push(`${u}-${v}`);
        out.push({ current: u, q: q.slice(), visited: visited.slice(), edges: edges.slice(), line: 8, msg: `Discover ${v} from ${u} → push to queue` });
      }
    }
  }
  out.push({ current: null, q: [], visited: visited.slice(), edges: edges.slice(), line: 11, msg: `Complete: ${visited.join(" → ")}` });
  return out;
}

function BfsGraphLab() {
  const steps = React.useMemo(() => buildBfsSteps(), []);
  const [cursor, setCursor] = React.useState(0);
  const [playing, setPlaying] = React.useState(false);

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
        <div className="rounded-lg border border-border bg-background/70 p-3">
          <svg viewBox="0 0 460 226" className="h-56 w-full" aria-label="Breadth-First Search graph">
            {BFS_EDGES.map(([u, v]) => {
              const [x1, y1] = BFS_POS[u];
              const [x2, y2] = BFS_POS[v];
              const active = s.edges.includes(`${u}-${v}`);
              return (
                <line
                  key={`${u}-${v}`}
                  x1={x1} y1={y1} x2={x2} y2={y2}
                  strokeWidth={active ? 2 : 1.25}
                  className={cn(
                    "transition-colors duration-200",
                    active ? "stroke-[#5e81ac] dark:stroke-[#93b0cb]" : "stroke-border"
                  )}
                />
              );
            })}
            {Object.entries(BFS_POS).map(([id, [x, y]]) => {
              const isCur = s.current === id;
              const isVis = s.visited.includes(id);
              const isQ = s.q.includes(id);
              return (
                <g key={id} transform={`translate(${x},${y})`}>
                  <circle
                    r={id === "G" ? 18 : 20}
                    strokeWidth="1.5"
                    className={cn(
                      "transition-colors duration-200",
                      isCur
                        ? "fill-[#5e81ac]/25 stroke-[#5e81ac] dark:stroke-[#93b0cb]"
                        : isVis
                        ? "fill-[#6b9e78]/20 stroke-[#6b9e78] dark:stroke-[#8fb89a]"
                        : isQ
                        ? "fill-[#c89b54]/20 stroke-[#c89b54]"
                        : "fill-card stroke-border"
                    )}
                  />
                  <text
                    textAnchor="middle"
                    dominantBaseline="central"
                    className="fill-foreground font-mono text-xs font-semibold"
                  >
                    {id}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <Button
            size="sm"
            onClick={() => {
              if (!playing && cursor >= steps.length - 1) setCursor(0);
              setPlaying((p) => !p);
            }}
          >
            {playing ? <><Pause className="h-3.5 w-3.5" /> Pause</> : <><Play className="h-3.5 w-3.5" /> Play</>}
          </Button>
          <Button size="sm" variant="outline" onClick={() => { setPlaying(false); setCursor((c) => Math.min(steps.length - 1, c + 1)); }}>
            <StepForward className="h-3.5 w-3.5" /> Step
          </Button>
          <Button size="sm" variant="ghost" onClick={() => { setPlaying(false); setCursor(0); }}>
            <RotateCcw className="h-3.5 w-3.5" /> Reset
          </Button>
          <div className="ml-auto flex items-center gap-1.5">
            <Badge variant="hard">Queued</Badge>
            <Badge variant="medium">Current</Badge>
            <Badge variant="easy">Visited</Badge>
          </div>
        </div>
        <StatusBar left={s.msg} right={`queue: [${s.q.join(", ")}]`} />
      </div>
      <div className="lg:col-span-5">
        <SyncedCode filename="bfs.c / .qid logic" badge="O(V + E)" lines={BFS_LINES} activeLine={s.line} />
      </div>
    </div>
  );
}

export function LogicLabView() {
  return (
    <Tabs defaultValue="flow">
      <TabsList className="h-auto flex-wrap justify-start gap-1.5 border-0 bg-transparent p-0">
        {[
          { id: "flow", label: "Reactive Flow" },
          { id: "sort", label: "Bubble Sort" },
          { id: "bs", label: "Binary Search" },
          { id: "sq", label: "Stack & Queue" },
          { id: "bfs", label: "BFS Graph" },
        ].map((t) => (
          <TabsTrigger
            key={t.id}
            value={t.id}
            className="border border-border bg-card px-3 py-1.5 data-[state=active]:border-foreground/30 data-[state=active]:bg-accent"
          >
            {t.label}
          </TabsTrigger>
        ))}
      </TabsList>

      <TabsContent value="flow" className="mt-4"><ReactiveFlowLab /></TabsContent>
      <TabsContent value="sort" className="mt-4"><BubbleSortLab /></TabsContent>
      <TabsContent value="bs" className="mt-4"><BinarySearchLab /></TabsContent>
      <TabsContent value="sq" className="mt-4"><StackQueueLab /></TabsContent>
      <TabsContent value="bfs" className="mt-4"><BfsGraphLab /></TabsContent>
    </Tabs>
  );
}
