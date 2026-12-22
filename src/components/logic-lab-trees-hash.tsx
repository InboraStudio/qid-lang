"use client";

import * as React from "react";
import { Play, Pause, StepForward, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SyncedCode, StatusBar } from "@/components/logic-lab-shared";
import { cn } from "@/lib/utils";

/* ── Shared BST layout ───────────────────────────────────────────────── */
const BST_POS: Record<number, [number, number]> = {
  50: [230, 32],
  25: [120, 96],
  75: [340, 96],
  12: [65, 166],
  38: [175, 166],
  62: [285, 166],
  88: [395, 166],
};
const BST_EDGES: [number, number][] = [
  [50, 25], [50, 75], [25, 12], [25, 38], [75, 62], [75, 88],
];
const BST_CHILDREN: Record<number, [number | null, number | null]> = {
  50: [25, 75], 25: [12, 38], 75: [62, 88],
  12: [null, null], 38: [null, null], 62: [null, null], 88: [null, null],
};

/* ── 1. BST Search ───────────────────────────────────────────────────── */
const BST_LINES = [
  "Node *cur = root;",
  "while (cur != NULL) {",
  "    if (target == cur->val) return cur;",
  "    else if (target < cur->val)",
  "        cur = cur->left;   // go smaller",
  "    else",
  "        cur = cur->right;  // go larger",
  "}",
];

export function BstLab() {
  const [target, setTarget] = React.useState(62);
  const steps = React.useMemo(() => {
    const out: { cur: number | null; path: number[]; found: boolean; line: number; msg: string }[] = [
      { cur: 50, path: [50], found: false, line: 1, msg: `Start at root 50 looking for ${target}` },
    ];
    let cur: number | null = 50;
    const path: number[] = [];
    while (cur !== null) {
      path.push(cur);
      if (target === cur) {
        out.push({ cur, path: path.slice(), found: true, line: 3, msg: `Found ${target}! (${path.length} comparisons)` });
        return out;
      }
      const children: [number | null, number | null] = BST_CHILDREN[cur];
      const left = children[0];
      const right = children[1];
      if (target < cur) {
        out.push({ cur, path: path.slice(), found: false, line: 5, msg: `${target} < ${cur} → branch LEFT` });
        cur = left;
      } else {
        out.push({ cur, path: path.slice(), found: false, line: 7, msg: `${target} > ${cur} → branch RIGHT` });
        cur = right;
      }
    }
    out.push({ cur: null, path: path.slice(), found: false, line: 8, msg: `Hit NULL — ${target} not in tree` });
    return out;
  }, [target]);

  const [cursor, setCursor] = React.useState(0);
  const [playing, setPlaying] = React.useState(false);

  React.useEffect(() => { setPlaying(false); setCursor(0); }, [target]);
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
          <svg viewBox="0 0 460 206" className="h-52 w-full" aria-label="Binary Search Tree">
            {BST_EDGES.map(([u, v]) => {
              const [x1, y1] = BST_POS[u], [x2, y2] = BST_POS[v];
              const active = s.path.includes(u) && s.path.includes(v);
              return (
                <line
                  key={`${u}-${v}`} x1={x1} y1={y1} x2={x2} y2={y2}
                  strokeWidth={active ? 2 : 1.25}
                  className={active ? "stroke-[#5e81ac] dark:stroke-[#93b0cb]" : "stroke-border"}
                />
              );
            })}
            {Object.entries(BST_POS).map(([key, [x, y]]) => {
              const val = Number(key);
              const isCur = s.cur === val;
              const isPath = s.path.includes(val);
              return (
                <g key={val} transform={`translate(${x},${y})`}>
                  <circle
                    r={20} strokeWidth="1.5"
                    className={cn(
                      "transition-colors duration-200",
                      isCur && s.found ? "fill-[#6b9e78]/25 stroke-[#6b9e78]"
                        : isCur ? "fill-[#5e81ac]/25 stroke-[#5e81ac]"
                        : isPath ? "fill-[#c89b54]/15 stroke-[#c89b54]"
                        : "fill-card stroke-border"
                    )}
                  />
                  <text textAnchor="middle" dominantBaseline="central" className="fill-foreground font-mono text-xs font-semibold">{val}</text>
                </g>
              );
            })}
          </svg>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <Button size="sm" onClick={() => { if (!playing && cursor >= steps.length - 1) setCursor(0); setPlaying((p) => !p); }}>
            {playing ? <><Pause className="h-3.5 w-3.5" /> Pause</> : <><Play className="h-3.5 w-3.5" /> Play</>}
          </Button>
          <Button size="sm" variant="outline" onClick={() => { setPlaying(false); setCursor((c) => Math.min(steps.length - 1, c + 1)); }}><StepForward className="h-3.5 w-3.5" /> Step</Button>
          <Button size="sm" variant="ghost" onClick={() => { setPlaying(false); setCursor(0); }}><RotateCcw className="h-3.5 w-3.5" /> Reset</Button>
          <label className="ml-auto flex items-center gap-2 text-xs text-muted-foreground">
            Target
            <select value={target} onChange={(e) => setTarget(Number(e.target.value))} className="h-8 rounded-md border border-input bg-card px-2 text-xs text-foreground">
              <option value={12}>12</option>
              <option value={38}>38</option>
              <option value={62}>62</option>
              <option value={88}>88</option>
              <option value={40}>40 (miss)</option>
            </select>
          </label>
        </div>
        <StatusBar left={s.msg} right={`path: [${s.path.join(" → ")}]`} />
      </div>
      <div className="lg:col-span-5">
        <SyncedCode filename="bst_search.c" badge="O(log n)" lines={BST_LINES} activeLine={s.line} />
      </div>
    </div>
  );
}

/* ── 2. Tree Traversals (Inorder / Preorder / Postorder) ─────────────── */
export function TreeTraversalLab() {
  const [mode, setMode] = React.useState<"inorder" | "preorder" | "postorder">("inorder");

  const lines = mode === "inorder"
    ? ["void inorder(Node *n) {", "    if (!n) return;", "    inorder(n->left);", "    visit(n->val);  // sorted!", "    inorder(n->right);", "}"]
    : mode === "preorder"
    ? ["void preorder(Node *n) {", "    if (!n) return;", "    visit(n->val);  // root first", "    preorder(n->left);", "    preorder(n->right);", "}"]
    : ["void postorder(Node *n) {", "    if (!n) return;", "    postorder(n->left);", "    postorder(n->right);", "    visit(n->val);  // root last", "}"];

  const steps = React.useMemo(() => {
    const out: { cur: number | null; visited: number[]; line: number; msg: string }[] = [
      { cur: null, visited: [], line: 1, msg: `Ready for ${mode} traversal` },
    ];
    const visited: number[] = [];
    const walk = (node: number | null) => {
      if (node === null) return;
      const [l, r] = BST_CHILDREN[node];
      if (mode === "preorder") {
        visited.push(node);
        out.push({ cur: node, visited: visited.slice(), line: 3, msg: `Visit root ${node}` });
        walk(l);
        walk(r);
      } else if (mode === "inorder") {
        walk(l);
        visited.push(node);
        out.push({ cur: node, visited: visited.slice(), line: 4, msg: `Visit ${node} (sorted order!)` });
        walk(r);
      } else {
        walk(l);
        walk(r);
        visited.push(node);
        out.push({ cur: node, visited: visited.slice(), line: 5, msg: `Visit ${node} after children` });
      }
    };
    walk(50);
    return out;
  }, [mode]);

  const [cursor, setCursor] = React.useState(0);
  const [playing, setPlaying] = React.useState(false);

  React.useEffect(() => { setPlaying(false); setCursor(0); }, [mode]);
  React.useEffect(() => {
    if (!playing) return;
    if (cursor >= steps.length - 1) { setPlaying(false); return; }
    const id = window.setTimeout(() => setCursor((c) => Math.min(steps.length - 1, c + 1)), 580);
    return () => window.clearTimeout(id);
  }, [playing, cursor, steps.length]);

  const s = steps[cursor];

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <div className="mb-3 flex gap-1.5">
          {(["inorder", "preorder", "postorder"] as const).map((m) => (
            <button
              key={m} type="button" onClick={() => setMode(m)}
              className={cn(
                "rounded-md border px-2.5 py-1 font-mono text-[11px] transition-colors",
                mode === m ? "border-foreground/30 bg-accent font-medium text-foreground" : "border-border bg-card text-muted-foreground hover:text-foreground"
              )}
            >
              {m}
            </button>
          ))}
        </div>
        <div className="rounded-lg border border-border bg-background/70 p-3">
          <svg viewBox="0 0 460 206" className="h-48 w-full" aria-label="Binary Tree Traversal">
            {BST_EDGES.map(([u, v]) => {
              const [x1, y1] = BST_POS[u], [x2, y2] = BST_POS[v];
              return <line key={`${u}-${v}`} x1={x1} y1={y1} x2={x2} y2={y2} strokeWidth="1.25" className="stroke-border" />;
            })}
            {Object.entries(BST_POS).map(([key, [x, y]]) => {
              const val = Number(key);
              const order = s.visited.indexOf(val);
              const isCur = s.cur === val;
              return (
                <g key={val} transform={`translate(${x},${y})`}>
                  <circle
                    r={20} strokeWidth="1.5"
                    className={cn(
                      "transition-colors duration-200",
                      isCur ? "fill-[#5e81ac]/25 stroke-[#5e81ac]"
                        : order !== -1 ? "fill-[#6b9e78]/20 stroke-[#6b9e78]"
                        : "fill-card stroke-border"
                    )}
                  />
                  <text textAnchor="middle" dominantBaseline="central" className="fill-foreground font-mono text-xs font-semibold">{val}</text>
                  {order !== -1 && (
                    <text y={-27} textAnchor="middle" className="fill-[#2f6841] font-mono text-[9px] font-semibold dark:fill-[#8fb89a]">
                      #{order + 1}
                    </text>
                  )}
                </g>
              );
            })}
          </svg>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <Button size="sm" onClick={() => { if (!playing && cursor >= steps.length - 1) setCursor(0); setPlaying((p) => !p); }}>
            {playing ? <><Pause className="h-3.5 w-3.5" /> Pause</> : <><Play className="h-3.5 w-3.5" /> Play</>}
          </Button>
          <Button size="sm" variant="outline" onClick={() => { setPlaying(false); setCursor((c) => Math.min(steps.length - 1, c + 1)); }}><StepForward className="h-3.5 w-3.5" /> Step</Button>
          <Button size="sm" variant="ghost" onClick={() => { setPlaying(false); setCursor(0); }}><RotateCcw className="h-3.5 w-3.5" /> Reset</Button>
        </div>
        <StatusBar left={s.msg} right={`out: [${s.visited.join(", ")}]`} />
      </div>
      <div className="lg:col-span-5">
        <SyncedCode filename={`${mode}.c`} badge="DFS" lines={lines} activeLine={s.line} />
      </div>
    </div>
  );
}

/* ── 3. Min-Heap (Push & Bubble-Up) ──────────────────────────────────── */
const HEAP_LINES = [
  "void heap_push(int val) {",
  "    int i = size++;",
  "    heap[i] = val;",
  "    while (i > 0) {",
  "        int p = (i - 1) / 2;",
  "        if (heap[p] <= heap[i]) break;",
  "        swap(heap[p], heap[i]); i = p;",
  "    }",
  "}",
];

const HEAP_POS: [number, number][] = [
  [230, 30],
  [125, 92], [335, 92],
  [72, 156], [178, 156], [282, 156], [388, 156],
];

export function MinHeapLab() {
  const [heap, setHeap] = React.useState([10, 18, 22, 35, 42, 29]);
  const [highlight, setHighlight] = React.useState<number[]>([]);
  const [activeLine, setActiveLine] = React.useState(0);
  const [msg, setMsg] = React.useState("Push a value to watch it bubble up, or Pop Min.");

  const pushVal = (v: number) => {
    if (heap.length >= 7) { setMsg("Demo cap reached (7 nodes)"); return; }
    const next = [...heap, v];
    let i = next.length - 1;
    setHeap(next.slice());
    setHighlight([i]);
    setActiveLine(3);
    setMsg(`Inserted ${v} at index ${i} — bubbling up...`);

    const stepUp = () => {
      if (i <= 0) { setHighlight([0]); setMsg(`${v} reached root (min)!`); return; }
      const p = (i - 1) >> 1;
      if (next[p] <= next[i]) {
        setHighlight([i]);
        setActiveLine(6);
        setMsg(`Heap valid: parent ${next[p]} ≤ ${next[i]}`);
        return;
      }
      [next[p], next[i]] = [next[i], next[p]];
      setHeap(next.slice());
      setHighlight([p, i]);
      setActiveLine(7);
      setMsg(`Swap ${next[p]} ↔ ${next[i]}`);
      i = p;
      window.setTimeout(stepUp, 450);
    };
    window.setTimeout(stepUp, 420);
  };

  const popMin = () => {
    if (!heap.length) return;
    if (heap.length === 1) { setHeap([]); setHighlight([]); setMsg("Heap emptied"); return; }
    const min = heap[0];
    const next = heap.slice();
    next[0] = next.pop()!;
    let i = 0;
    while (true) {
      const l = 2 * i + 1, r = 2 * i + 2;
      let sm = i;
      if (l < next.length && next[l] < next[sm]) sm = l;
      if (r < next.length && next[r] < next[sm]) sm = r;
      if (sm === i) break;
      [next[i], next[sm]] = [next[sm], next[i]];
      i = sm;
    }
    setHeap(next);
    setHighlight([0]);
    setActiveLine(7);
    setMsg(`Popped min ${min} & sifted down`);
  };

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <div className="rounded-lg border border-border bg-background/70 p-3">
          <svg viewBox="0 0 460 192" className="h-44 w-full" aria-label="Min-Heap Tree">
            {heap.map((_, i) => {
              if (i === 0) return null;
              const p = (i - 1) >> 1;
              const [x1, y1] = HEAP_POS[p], [x2, y2] = HEAP_POS[i];
              return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} strokeWidth="1.25" className="stroke-border" />;
            })}
            {heap.map((v, i) => {
              const [x, y] = HEAP_POS[i];
              const hi = highlight.includes(i);
              return (
                <g key={i} transform={`translate(${x},${y})`}>
                  <circle r={19} strokeWidth="1.5" className={hi ? "fill-[#c89b54]/25 stroke-[#c89b54]" : i === 0 ? "fill-[#6b9e78]/20 stroke-[#6b9e78]" : "fill-card stroke-border"} />
                  <text textAnchor="middle" dominantBaseline="central" className="fill-foreground font-mono text-xs font-semibold">{v}</text>
                </g>
              );
            })}
          </svg>
          <div className="mt-2 flex flex-wrap justify-center gap-1.5">
            {heap.map((v, i) => (
              <div key={i} className={cn("rounded border px-2.5 py-1 font-mono text-[10px]", highlight.includes(i) ? "border-[#c89b54] bg-[#c89b54]/15" : "border-border bg-card")}>
                <span className="mr-1 text-muted-foreground">[{i}]</span>{v}
              </div>
            ))}
          </div>
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          <Button size="sm" onClick={() => pushVal(5)}>Push 5</Button>
          <Button size="sm" variant="outline" onClick={() => pushVal(14)}>Push 14</Button>
          <Button size="sm" variant="outline" onClick={popMin}>Pop Min</Button>
          <Button size="sm" variant="ghost" onClick={() => { setHeap([10, 18, 22, 35, 42, 29]); setHighlight([]); setActiveLine(0); setMsg("Reset heap"); }}>
            <RotateCcw className="h-3.5 w-3.5" /> Reset
          </Button>
        </div>
        <StatusBar left={msg} right={`min = ${heap[0] ?? "empty"}`} />
      </div>
      <div className="lg:col-span-5">
        <SyncedCode filename="min_heap.c" badge="O(log n)" lines={HEAP_LINES} activeLine={activeLine} />
      </div>
    </div>
  );
}

/* ── 4. Hash Map (Chaining) ──────────────────────────────────────────── */
const HASH_LINES = [
  "int hash(const char *key) {",
  "    int sum = 0; for (c : key) sum += c;",
  "    return sum % 5; // bucket index",
  "}",
  "void put(key, val) {",
  "    int b = hash(key);",
  "    buckets[b].push({key, val}); // chain",
  "}",
];

function computeHash(key: string): number {
  let sum = 0;
  for (let i = 0; i < key.length; i++) sum += key.charCodeAt(i);
  return sum % 5;
}

const SAMPLE_KEYS = ["qid", "win", "gpu", "net", "css", "elf", "gui", "vec"];

export function HashMapLab() {
  const [buckets, setBuckets] = React.useState<string[][]>(() => {
    const b: string[][] = [[], [], [], [], []];
    for (const k of ["qid", "gpu", "elf"]) b[computeHash(k)].push(k);
    return b;
  });
  const [activeBucket, setActiveBucket] = React.useState<number | null>(null);
  const [activeLine, setActiveLine] = React.useState(0);
  const [msg, setMsg] = React.useState("Click any key to compute hash(key) % 5 and watch bucket chaining.");

  const insertKey = (k: string) => {
    const b = computeHash(k);
    setActiveBucket(b);
    setActiveLine(3);
    setBuckets((prev) => {
      if (prev[b].includes(k)) return prev;
      const next = prev.map((arr, idx) => (idx === b ? [...arr, k] : arr));
      return next;
    });
    const collision = buckets[b].length > 0 && !buckets[b].includes(k);
    setMsg(`hash("${k}") = ${b}${collision ? " — collision chained!" : " — stored in bucket"}`);
    window.setTimeout(() => setActiveLine(7), 220);
  };

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <div className="space-y-2 rounded-lg border border-border bg-background/70 p-4">
          {buckets.map((chain, i) => (
            <div
              key={i}
              className={cn(
                "flex items-center gap-2 rounded-md border px-3 py-2 transition-colors",
                activeBucket === i ? "border-[#5e81ac] bg-[#5e81ac]/10" : "border-border bg-card/60"
              )}
            >
              <span className="w-12 shrink-0 font-mono text-[11px] font-semibold text-muted-foreground">
                [{i}] →
              </span>
              <div className="flex flex-wrap items-center gap-1.5">
                {chain.length === 0 ? (
                  <span className="font-mono text-[10px] text-muted-foreground/50">empty</span>
                ) : (
                  chain.map((k) => (
                    <Badge key={k} variant="subtle" className="px-2 py-0.5 text-[11px]">
                      {k}
                    </Badge>
                  ))
                )}
              </div>
              {chain.length > 1 && (
                <Badge variant="hard" className="ml-auto text-[9px]">collision ×{chain.length}</Badge>
              )}
            </div>
          ))}
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {SAMPLE_KEYS.map((k) => (
            <Button key={k} size="sm" variant="outline" onClick={() => insertKey(k)}>
              + &quot;{k}&quot;
            </Button>
          ))}
          <Button size="sm" variant="ghost" onClick={() => { setBuckets([[], [], [], [], []]); setActiveBucket(null); setActiveLine(0); setMsg("Cleared all buckets"); }}>
            Clear
          </Button>
        </div>
        <StatusBar left={msg} right={activeBucket !== null ? `bucket = ${activeBucket}` : "5 buckets"} />
      </div>
      <div className="lg:col-span-5">
        <SyncedCode filename="hashmap.c" badge="O(1) avg" lines={HASH_LINES} activeLine={activeLine} />
      </div>
    </div>
  );
}
