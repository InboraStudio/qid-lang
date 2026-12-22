"use client";

import * as React from "react";
import { Play, Pause, StepForward, RotateCcw, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SyncedCode, StatusBar } from "@/components/logic-lab-shared";
import { cn } from "@/lib/utils";

/* ── Linear Search ───────────────────────────────────────────────────── */
const LIN_ARR = [19, 42, 7, 31, 58, 12, 89, 23];
const LIN_LINES = [
  "for (int i = 0; i < n; i++) {",
  "    if (arr[i] == target)",
  "        return i; // found!",
  "}",
  "return -1; // not found",
];

export function LinearSearchLab() {
  const [target, setTarget] = React.useState(58);
  const [cursor, setCursor] = React.useState(0);
  const [playing, setPlaying] = React.useState(false);

  const steps = React.useMemo(() => {
    const out: { idx: number; found: boolean; done: boolean; line: number; msg: string }[] = [
      { idx: -1, found: false, done: false, line: 1, msg: `Scanning for ${target} from index 0` },
    ];
    for (let i = 0; i < LIN_ARR.length; i++) {
      if (LIN_ARR[i] === target) {
        out.push({ idx: i, found: true, done: true, line: 3, msg: `Found ${target} at index ${i} (${i + 1} checks)` });
        return out;
      }
      out.push({ idx: i, found: false, done: false, line: 2, msg: `Check arr[${i}]=${LIN_ARR[i]} ≠ ${target}` });
    }
    out.push({ idx: -1, found: false, done: true, line: 5, msg: `${target} not found after ${LIN_ARR.length} checks` });
    return out;
  }, [target]);

  React.useEffect(() => { setPlaying(false); setCursor(0); }, [target]);
  React.useEffect(() => {
    if (!playing) return;
    if (cursor >= steps.length - 1) { setPlaying(false); return; }
    const id = window.setTimeout(() => setCursor((c) => Math.min(steps.length - 1, c + 1)), 480);
    return () => window.clearTimeout(id);
  }, [playing, cursor, steps.length]);

  const s = steps[cursor];

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <div className="flex flex-wrap items-center justify-center gap-2 rounded-lg border border-border bg-background/70 px-4 py-10">
          {LIN_ARR.map((v, i) => (
            <div key={i} className="flex flex-col items-center gap-1">
              <div
                className={cn(
                  "flex h-11 w-11 items-center justify-center rounded-md border font-mono text-xs font-semibold transition-all duration-200",
                  s.idx === i && s.found
                    ? "scale-105 border-[#6b9e78] bg-[#6b9e78]/20 text-foreground"
                    : s.idx === i
                    ? "border-[#5e81ac] bg-[#5e81ac]/20 text-foreground"
                    : i < s.idx
                    ? "border-border/50 bg-muted/30 text-muted-foreground/50"
                    : "border-border bg-card text-foreground"
                )}
              >
                {v}
              </div>
              <span className="font-mono text-[9px] text-muted-foreground">[{i}]</span>
            </div>
          ))}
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
              <option value={7}>7</option>
              <option value={58}>58</option>
              <option value={23}>23</option>
              <option value={99}>99 (miss)</option>
            </select>
          </label>
        </div>
        <StatusBar left={s.msg} right={`step ${cursor}/${steps.length - 1}`} />
      </div>
      <div className="lg:col-span-5">
        <SyncedCode filename="linear_search.qid" badge="O(n)" lines={LIN_LINES} activeLine={s.line} />
      </div>
    </div>
  );
}

/* ── Linked List ─────────────────────────────────────────────────────── */
const LL_LINES = [
  "struct Node { int val; Node *next; };",
  "action push_head(v) {",
  "    Node *n = new_node(v);",
  "    n->next = head; head = n;",
  "}",
  "action push_tail(v) {",
  "    tail->next = new_node(v);",
  "}",
  "action pop_head() { head = head->next; }",
];

export function LinkedListLab() {
  const [nodes, setNodes] = React.useState([12, 24, 38]);
  const [nextVal, setNextVal] = React.useState(51);
  const [activeLine, setActiveLine] = React.useState(0);
  const [msg, setMsg] = React.useState("Insert at head O(1), append tail, or remove head.");

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <div className="flex min-h-[172px] flex-wrap items-center justify-center gap-2 rounded-lg border border-border bg-background/70 p-5">
          <span className="rounded border border-border bg-muted px-2 py-1 font-mono text-[10px] text-muted-foreground">HEAD</span>
          <ArrowRight className="h-3.5 w-3.5 text-muted-foreground" />
          {nodes.map((val, idx) => (
            <React.Fragment key={`${val}-${idx}`}>
              <div className="flex overflow-hidden rounded-md border border-border bg-card font-mono text-xs">
                <span className="px-3 py-2 font-semibold text-foreground">{val}</span>
                <span className="border-l border-border bg-muted/40 px-2 py-2 text-[10px] text-muted-foreground">
                  next
                </span>
              </div>
              <ArrowRight className="h-3.5 w-3.5 text-muted-foreground" />
            </React.Fragment>
          ))}
          <span className="rounded border border-dashed border-border px-2 py-1 font-mono text-[10px] text-muted-foreground">NULL</span>
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          <Button
            size="sm"
            onClick={() => {
              if (nodes.length >= 6) { setMsg("Demo cap reached (6 nodes)"); return; }
              setNodes((p) => [nextVal, ...p]);
              setNextVal((v) => v + 7);
              setActiveLine(4);
              setMsg(`Inserted ${nextVal} at HEAD in O(1)`);
            }}
          >
            Insert Head
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => {
              if (nodes.length >= 6) { setMsg("Demo cap reached (6 nodes)"); return; }
              setNodes((p) => [...p, nextVal]);
              setNextVal((v) => v + 7);
              setActiveLine(7);
              setMsg(`Appended ${nextVal} at TAIL`);
            }}
          >
            Insert Tail
          </Button>
          <Button
            size="sm"
            variant="ghost"
            onClick={() => {
              if (!nodes.length) { setMsg("List is empty"); return; }
              const removed = nodes[0];
              setNodes((p) => p.slice(1));
              setActiveLine(9);
              setMsg(`Removed HEAD node ${removed}`);
            }}
          >
            Pop Head
          </Button>
        </div>
        <StatusBar left={msg} right={`len = ${nodes.length}`} />
      </div>
      <div className="lg:col-span-5">
        <SyncedCode filename="linked_list.c" badge="pointers" lines={LL_LINES} activeLine={activeLine} />
      </div>
    </div>
  );
}

/* ── DFS Graph Traversal ─────────────────────────────────────────────── */
const DFS_LINES = [
  "stack.push(start);",
  "while (!stack.empty()) {",
  "    int u = stack.pop();",
  "    if (seen[u]) continue;",
  "    seen[u] = true; visit(u);",
  "    for (int v : adj[u])",
  "        if (!seen[v]) stack.push(v);",
  "}",
];

const ADJ: Record<string, string[]> = {
  A: ["B", "C"], B: ["D", "E"], C: ["F"], D: [], E: ["G"], F: ["G"], G: [],
};
const POS: Record<string, [number, number]> = {
  A: [230, 32], B: [130, 96], C: [330, 96], D: [70, 166], E: [195, 166], F: [330, 166], G: [262, 198],
};
const EDGES: [string, string][] = [
  ["A", "B"], ["A", "C"], ["B", "D"], ["B", "E"], ["C", "F"], ["E", "G"], ["F", "G"],
];

export function DfsGraphLab() {
  const steps = React.useMemo(() => {
    const out: { current: string | null; st: string[]; visited: string[]; edges: string[]; line: number; msg: string }[] = [];
    const st = ["A"];
    const seen = new Set<string>();
    const visited: string[] = [];
    const edges: string[] = [];
    out.push({ current: null, st: st.slice(), visited: [], edges: [], line: 1, msg: "Push start node A onto stack" });
    while (st.length) {
      const u = st.pop()!;
      if (seen.has(u)) {
        out.push({ current: u, st: st.slice(), visited: visited.slice(), edges: edges.slice(), line: 4, msg: `Skip already visited ${u}` });
        continue;
      }
      seen.add(u);
      visited.push(u);
      out.push({ current: u, st: st.slice(), visited: visited.slice(), edges: edges.slice(), line: 5, msg: `Pop & visit ${u} (deepest branch first)` });
      for (const v of [...ADJ[u]].reverse()) {
        if (!seen.has(v)) {
          st.push(v);
          edges.push(`${u}-${v}`);
          out.push({ current: u, st: st.slice(), visited: visited.slice(), edges: edges.slice(), line: 7, msg: `Push neighbor ${v} onto stack` });
        }
      }
    }
    out.push({ current: null, st: [], visited: visited.slice(), edges: edges.slice(), line: 8, msg: `DFS complete: ${visited.join(" → ")}` });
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
          <svg viewBox="0 0 460 226" className="h-56 w-full" aria-label="Depth-First Search graph">
            {EDGES.map(([u, v]) => {
              const [x1, y1] = POS[u];
              const [x2, y2] = POS[v];
              const active = s.edges.includes(`${u}-${v}`);
              return (
                <line key={`${u}-${v}`} x1={x1} y1={y1} x2={x2} y2={y2} strokeWidth={active ? 2 : 1.25} className={active ? "stroke-[#9b82b8]" : "stroke-border"} />
              );
            })}
            {Object.entries(POS).map(([id, [x, y]]) => {
              const isCur = s.current === id;
              const isVis = s.visited.includes(id);
              const isSt = s.st.includes(id);
              return (
                <g key={id} transform={`translate(${x},${y})`}>
                  <circle
                    r={id === "G" ? 18 : 20}
                    strokeWidth="1.5"
                    className={cn(
                      "transition-colors duration-200",
                      isCur ? "fill-[#9b82b8]/25 stroke-[#9b82b8]"
                        : isVis ? "fill-[#6b9e78]/20 stroke-[#6b9e78]"
                        : isSt ? "fill-[#c89b54]/20 stroke-[#c89b54]"
                        : "fill-card stroke-border"
                    )}
                  />
                  <text textAnchor="middle" dominantBaseline="central" className="fill-foreground font-mono text-xs font-semibold">{id}</text>
                </g>
              );
            })}
          </svg>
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
          <div className="ml-auto flex items-center gap-1.5">
            <Badge variant="hard">Stacked</Badge>
            <Badge variant="expert">Current</Badge>
            <Badge variant="easy">Visited</Badge>
          </div>
        </div>
        <StatusBar left={s.msg} right={`stack: [${s.st.join(", ")}]`} />
      </div>
      <div className="lg:col-span-5">
        <SyncedCode filename="dfs.c / .qid logic" badge="O(V + E)" lines={DFS_LINES} activeLine={s.line} />
      </div>
    </div>
  );
}

/* ── Two Pointers (Sorted Two-Sum) ───────────────────────────────────── */
const TP_ARR = [2, 5, 8, 11, 14, 19, 24, 30];
const TP_LINES = [
  "int l = 0, r = n - 1;",
  "while (l < r) {",
  "    int sum = arr[l] + arr[r];",
  "    if (sum == target) return {l, r};",
  "    else if (sum < target) l++;",
  "    else r--;",
  "}",
];

export function TwoPointersLab() {
  const [target, setTarget] = React.useState(25);
  const steps = React.useMemo(() => {
    const out: { l: number; r: number; found: boolean; line: number; msg: string }[] = [];
    let l = 0, r = TP_ARR.length - 1;
    out.push({ l, r, found: false, line: 1, msg: `Find two numbers summing to ${target}` });
    while (l < r) {
      const sum = TP_ARR[l] + TP_ARR[r];
      if (sum === target) {
        out.push({ l, r, found: true, line: 4, msg: `Found! ${TP_ARR[l]} + ${TP_ARR[r]} = ${target}` });
        return out;
      }
      if (sum < target) {
        out.push({ l, r, found: false, line: 5, msg: `${TP_ARR[l]} + ${TP_ARR[r]} = ${sum} < ${target} → move L++` });
        l++;
      } else {
        out.push({ l, r, found: false, line: 6, msg: `${TP_ARR[l]} + ${TP_ARR[r]} = ${sum} > ${target} → move R--` });
        r--;
      }
    }
    out.push({ l, r, found: false, line: 7, msg: `No pair sums to ${target}` });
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
          {TP_ARR.map((v, i) => {
            const isL = i === s.l;
            const isR = i === s.r;
            return (
              <div key={i} className="flex flex-col items-center gap-1">
                <span className="h-3.5 font-mono text-[9px] font-semibold text-[#2f5578] dark:text-[#93b0cb]">
                  {isL && isR ? "L/R" : isL ? "L" : isR ? "R" : ""}
                </span>
                <div
                  className={cn(
                    "flex h-11 w-11 items-center justify-center rounded-md border font-mono text-xs font-semibold transition-all duration-200",
                    s.found && (isL || isR)
                      ? "scale-105 border-[#6b9e78] bg-[#6b9e78]/20 text-foreground"
                      : isL || isR
                      ? "border-[#5e81ac] bg-[#5e81ac]/20 text-foreground"
                      : "border-border bg-card text-muted-foreground"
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
              <option value={25}>25 (11+14)</option>
              <option value={32}>32 (2+30)</option>
              <option value={19}>19 (5+14)</option>
              <option value={41}>41 (miss)</option>
            </select>
          </label>
        </div>
        <StatusBar left={s.msg} right={`step ${cursor}/${steps.length - 1}`} />
      </div>
      <div className="lg:col-span-5">
        <SyncedCode filename="two_pointers.qid" badge="O(n)" lines={TP_LINES} activeLine={s.line} />
      </div>
    </div>
  );
}
