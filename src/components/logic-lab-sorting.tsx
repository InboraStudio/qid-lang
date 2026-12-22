"use client";

import * as React from "react";
import { Play, Pause, StepForward, Shuffle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SyncedCode, StatusBar } from "@/components/logic-lab-shared";
import { cn } from "@/lib/utils";

export interface SortStep {
  arr: number[];
  cmp: number[];
  swap: number[];
  pivot?: number;
  sorted: number[];
  line: number;
  msg: string;
}

const DEFAULT_ARR = [42, 19, 64, 12, 53, 28, 37, 23];

function shuffleArray(base: number[]): number[] {
  const a = base.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const k = Math.floor(Math.random() * (i + 1));
    [a[i], a[k]] = [a[k], a[i]];
  }
  return a;
}

function SortRunner({
  filename,
  complexity,
  lines,
  builder,
  legend,
}: {
  filename: string;
  complexity: string;
  lines: string[];
  builder: (arr: number[]) => SortStep[];
  legend: string;
}) {
  const [steps, setSteps] = React.useState<SortStep[]>(() => builder(DEFAULT_ARR));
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

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <div className="flex h-52 items-end justify-center gap-2 rounded-lg border border-border bg-background/70 px-4 pb-4 pt-6">
          {s.arr.map((v, idx) => {
            const isSwap = s.swap.includes(idx);
            const isCmp = s.cmp.includes(idx);
            const isPivot = s.pivot === idx;
            const isSorted = s.sorted.includes(idx);
            return (
              <div
                key={idx}
                className={cn(
                  "flex w-9 items-start justify-center rounded-t-md border pt-1.5 font-mono text-[10px] font-medium transition-all duration-200",
                  isSwap
                    ? "border-[#c89b54] bg-[#c89b54]/25 text-foreground"
                    : isPivot
                    ? "border-[#9b82b8] bg-[#9b82b8]/25 text-foreground"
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
          <Button
            size="sm"
            variant="ghost"
            onClick={() => {
              setPlaying(false);
              setSteps(builder(shuffleArray(DEFAULT_ARR)));
              setCursor(0);
            }}
          >
            <Shuffle className="h-3.5 w-3.5" /> Shuffle
          </Button>
          <label className="ml-auto flex items-center gap-2 text-xs text-muted-foreground">
            Speed
            <select
              value={speed}
              onChange={(e) => setSpeed(Number(e.target.value))}
              className="h-8 rounded-md border border-input bg-card px-2 text-xs text-foreground"
            >
              <option value={500}>Slow</option>
              <option value={260}>Normal</option>
              <option value={100}>Fast</option>
            </select>
          </label>
        </div>
        <StatusBar left={`${s.msg} · ${legend}`} right={`step ${cursor}/${steps.length - 1}`} />
      </div>
      <div className="lg:col-span-5">
        <SyncedCode filename={filename} badge={complexity} lines={lines} activeLine={s.line} />
      </div>
    </div>
  );
}

/* 1. Bubble Sort */
export function BubbleSortLab() {
  const lines = [
    "for (i = 0; i < n - 1; i++) {",
    "    for (j = 0; j < n - 1 - i; j++) {",
    "        if (arr[j] > arr[j + 1])",
    "            swap(arr[j], arr[j + 1]);",
    "    }",
    "}",
    "sync_bars(arr); // sorted!",
  ];
  const build = (src: number[]): SortStep[] => {
    const a = src.slice();
    const n = a.length;
    const out: SortStep[] = [{ arr: a.slice(), cmp: [], swap: [], sorted: [], line: 1, msg: "Ready" }];
    const done: number[] = [];
    for (let i = 0; i < n - 1; i++) {
      for (let j = 0; j < n - 1 - i; j++) {
        out.push({ arr: a.slice(), cmp: [j, j + 1], swap: [], sorted: done.slice(), line: 3, msg: `Compare ${a[j]} vs ${a[j + 1]}` });
        if (a[j] > a[j + 1]) {
          [a[j], a[j + 1]] = [a[j + 1], a[j]];
          out.push({ arr: a.slice(), cmp: [], swap: [j, j + 1], sorted: done.slice(), line: 4, msg: `Swap → ${a[j]}, ${a[j + 1]}` });
        }
      }
      done.push(n - 1 - i);
    }
    out.push({ arr: a.slice(), cmp: [], swap: [], sorted: a.map((_, i) => i), line: 7, msg: "Bubble Sort complete" });
    return out;
  };
  return <SortRunner filename="bubble_sort.qid" complexity="O(n²)" lines={lines} builder={build} legend="blue=compare, amber=swap, green=sorted" />;
}

/* 2. Selection Sort */
export function SelectionSortLab() {
  const lines = [
    "for (i = 0; i < n - 1; i++) {",
    "    int min = i;",
    "    for (j = i + 1; j < n; j++)",
    "        if (arr[j] < arr[min]) min = j;",
    "    if (min != i)",
    "        swap(arr[i], arr[min]);",
    "}",
  ];
  const build = (src: number[]): SortStep[] => {
    const a = src.slice();
    const n = a.length;
    const done: number[] = [];
    const out: SortStep[] = [{ arr: a.slice(), cmp: [], swap: [], sorted: [], line: 1, msg: "Ready" }];
    for (let i = 0; i < n - 1; i++) {
      let min = i;
      out.push({ arr: a.slice(), cmp: [], swap: [], pivot: min, sorted: done.slice(), line: 2, msg: `Pass ${i + 1}: min=${a[min]} at [${min}]` });
      for (let j = i + 1; j < n; j++) {
        out.push({ arr: a.slice(), cmp: [j], swap: [], pivot: min, sorted: done.slice(), line: 4, msg: `Scan [${j}]=${a[j]} vs min=${a[min]}` });
        if (a[j] < a[min]) {
          min = j;
          out.push({ arr: a.slice(), cmp: [], swap: [], pivot: min, sorted: done.slice(), line: 4, msg: `New min → ${a[min]} at [${min}]` });
        }
      }
      if (min !== i) {
        [a[i], a[min]] = [a[min], a[i]];
        out.push({ arr: a.slice(), cmp: [], swap: [i, min], sorted: done.slice(), line: 6, msg: `Place ${a[i]} at [${i}]` });
      }
      done.push(i);
    }
    out.push({ arr: a.slice(), cmp: [], swap: [], sorted: a.map((_, i) => i), line: 7, msg: "Selection Sort complete" });
    return out;
  };
  return <SortRunner filename="selection_sort.qid" complexity="O(n²)" lines={lines} builder={build} legend="purple=min, blue=scan, amber=swap" />;
}

/* 3. Insertion Sort */
export function InsertionSortLab() {
  const lines = [
    "for (i = 1; i < n; i++) {",
    "    int key = arr[i], j = i - 1;",
    "    while (j >= 0 && arr[j] > key) {",
    "        arr[j + 1] = arr[j];",
    "        j--;",
    "    }",
    "    arr[j + 1] = key;",
    "}",
  ];
  const build = (src: number[]): SortStep[] => {
    const a = src.slice();
    const n = a.length;
    const out: SortStep[] = [{ arr: a.slice(), cmp: [], swap: [], sorted: [0], line: 1, msg: "Prefix [0] starts sorted" }];
    for (let i = 1; i < n; i++) {
      const key = a[i];
      let j = i - 1;
      const prefix = Array.from({ length: i }, (_, k) => k);
      out.push({ arr: a.slice(), cmp: [], swap: [], pivot: i, sorted: prefix, line: 2, msg: `Pick key=${key} at [${i}]` });
      while (j >= 0 && a[j] > key) {
        out.push({ arr: a.slice(), cmp: [j], swap: [], pivot: j + 1, sorted: prefix, line: 3, msg: `${a[j]} > ${key} → shift right` });
        a[j + 1] = a[j];
        j--;
        out.push({ arr: a.slice(), cmp: [], swap: [j + 1, j + 2], sorted: prefix, line: 4, msg: `Shifted slot [${j + 1}]` });
      }
      a[j + 1] = key;
      out.push({ arr: a.slice(), cmp: [], swap: [j + 1], sorted: Array.from({ length: i + 1 }, (_, k) => k), line: 7, msg: `Insert key=${key} at [${j + 1}]` });
    }
    out.push({ arr: a.slice(), cmp: [], swap: [], sorted: a.map((_, i) => i), line: 8, msg: "Insertion Sort complete" });
    return out;
  };
  return <SortRunner filename="insertion_sort.qid" complexity="O(n²)" lines={lines} builder={build} legend="purple=key, amber=shift/insert, green=prefix" />;
}

/* 4. Merge Sort */
export function MergeSortLab() {
  const lines = [
    "void merge_sort(arr, l, r) {",
    "    if (l >= r) return;",
    "    int m = (l + r) / 2;",
    "    merge_sort(arr, l, m);",
    "    merge_sort(arr, m + 1, r);",
    "    merge(arr, l, m, r); // write sorted",
    "}",
  ];
  const build = (src: number[]): SortStep[] => {
    const a = src.slice();
    const out: SortStep[] = [{ arr: a.slice(), cmp: [], swap: [], sorted: [], line: 1, msg: "Ready to divide & conquer" }];
    const merge = (l: number, m: number, r: number) => {
      const left = a.slice(l, m + 1);
      const right = a.slice(m + 1, r + 1);
      let i = 0, j = 0, k = l;
      while (i < left.length && j < right.length) {
        out.push({ arr: a.slice(), cmp: [l + i, m + 1 + j], swap: [], sorted: [], line: 6, msg: `Merge ${left[i]} vs ${right[j]} into [${k}]` });
        if (left[i] <= right[j]) a[k] = left[i++];
        else a[k] = right[j++];
        out.push({ arr: a.slice(), cmp: [], swap: [k], sorted: [], line: 6, msg: `Wrote ${a[k]} at [${k}]` });
        k++;
      }
      while (i < left.length) { a[k] = left[i++]; out.push({ arr: a.slice(), cmp: [], swap: [k], sorted: [], line: 6, msg: `Copy leftover ${a[k]}` }); k++; }
      while (j < right.length) { a[k] = right[j++]; out.push({ arr: a.slice(), cmp: [], swap: [k], sorted: [], line: 6, msg: `Copy leftover ${a[k]}` }); k++; }
    };
    const ms = (l: number, r: number) => {
      if (l >= r) return;
      const m = (l + r) >> 1;
      out.push({ arr: a.slice(), cmp: [l, r], swap: [], pivot: m, sorted: [], line: 3, msg: `Split [${l}..${r}] at mid=${m}` });
      ms(l, m);
      ms(m + 1, r);
      merge(l, m, r);
    };
    ms(0, a.length - 1);
    out.push({ arr: a.slice(), cmp: [], swap: [], sorted: a.map((_, i) => i), line: 7, msg: "Merge Sort complete" });
    return out;
  };
  return <SortRunner filename="merge_sort.qid" complexity="O(n log n)" lines={lines} builder={build} legend="purple=mid, blue=compare, amber=merge write" />;
}

/* 5. Quick Sort */
export function QuickSortLab() {
  const lines = [
    "int partition(arr, lo, hi) {",
    "    int pivot = arr[hi], i = lo;",
    "    for (j = lo; j < hi; j++) {",
    "        if (arr[j] < pivot)",
    "            swap(arr[i++], arr[j]);",
    "    }",
    "    swap(arr[i], arr[hi]); return i;",
    "}",
  ];
  const build = (src: number[]): SortStep[] => {
    const a = src.slice();
    const fixed = new Set<number>();
    const out: SortStep[] = [{ arr: a.slice(), cmp: [], swap: [], sorted: [], line: 1, msg: "Ready to partition" }];
    const qs = (lo: number, hi: number) => {
      if (lo > hi) return;
      if (lo === hi) { fixed.add(lo); return; }
      const pivot = a[hi];
      let i = lo;
      out.push({ arr: a.slice(), cmp: [], swap: [], pivot: hi, sorted: Array.from(fixed), line: 2, msg: `Pivot=${pivot} at [${hi}]` });
      for (let j = lo; j < hi; j++) {
        out.push({ arr: a.slice(), cmp: [j], swap: [], pivot: hi, sorted: Array.from(fixed), line: 4, msg: `Compare ${a[j]} < ${pivot}?` });
        if (a[j] < pivot) {
          [a[i], a[j]] = [a[j], a[i]];
          out.push({ arr: a.slice(), cmp: [], swap: [i, j], pivot: hi, sorted: Array.from(fixed), line: 5, msg: `Swap [${i}] ↔ [${j}]` });
          i++;
        }
      }
      [a[i], a[hi]] = [a[hi], a[i]];
      fixed.add(i);
      out.push({ arr: a.slice(), cmp: [], swap: [i, hi], sorted: Array.from(fixed), line: 7, msg: `Pivot ${pivot} locked at [${i}]` });
      qs(lo, i - 1);
      qs(i + 1, hi);
    };
    qs(0, a.length - 1);
    out.push({ arr: a.slice(), cmp: [], swap: [], sorted: a.map((_, i) => i), line: 8, msg: "Quick Sort complete" });
    return out;
  };
  return <SortRunner filename="quick_sort.qid" complexity="O(n log n)" lines={lines} builder={build} legend="purple=pivot, amber=swap, green=locked" />;
}
