import { FILES } from "./programs.gen";

export type Level = "Easy" | "Medium" | "Hard";
export interface Program {
  /** its place below programs/, without .qid */
  id: string;
  title: string;
  group: "Apps" | "Quinland" | "Algorithms";
  level: Level;
  summary: string;
  badge?: string;
  cat?: string;
}

const app = (id: string, title: string, level: Level, summary: string): Program => ({ id: `apps/${id}`, title, group: "Apps", level, summary });
const shell = (id: string, title: string, level: Level, summary: string): Program => ({ id: `shells/${id}`, title, group: "Quinland", level, summary });
const dsa = (id: string, title: string, cat: string, badge: string, level: Level, summary: string): Program => ({ id: `dsa/${id}`, title, group: "Algorithms", cat, badge, level, summary });

export const PROGRAMS: Program[] = [
  app("hello", "Hello", "Easy", "A window, a number that changes and a button."),
  app("tasks", "Tasks", "Easy", "A list you can add to, tick off and clear. It is still there the next time."),
  app("timer", "Timer", "Easy", "A ring that empties, a timer that runs every second and a notification at the end."),
  app("calculator", "Calculator", "Easy", "A grid of keys and calc(), which works out what was typed."),
  app("controls", "Controls", "Easy", "Input, slider, toggle, shapes and progress, all tied to state with bind."),
  app("motion", "Motion", "Medium", "The same movement with five curves next to each other."),
  app("board", "Board", "Medium", "Cards you can drag from one column to another."),
  app("system", "Machine", "Medium", "What the computer is doing, as a graph and two bars."),
  app("pictures", "Pictures", "Medium", "The pictures of a folder. New ones show up by themselves."),
  shell("bar", "A bar and a panel", "Medium", "Workspaces, the volume, a clock, and a panel that slides in when you press the clock."),
  shell("launcher", "A launcher", "Medium", "Search the apps, walk through them with the arrow keys and start one with Enter."),
  shell("popups", "Pop-ups", "Hard", "Shows notifications and the volume itself, in place of Quin's own cards."),
  shell("widgets", "Desktop widgets", "Hard", "A clock with hands you can drag about, the date and the weather, below all windows."),
  dsa("heap-sort", "Heap Sort", "Sorting", "O(n log n)", "Medium", "The list is also a tree. The largest number rises to the top and moves to the end."),
  dsa("radix-sort", "Radix Sort", "Sorting", "O(d · n)", "Medium", "Sorts by the last digit, then the next, without comparing two numbers."),
  dsa("prefix-sums", "Prefix Sums", "Patterns", "O(1) a question", "Easy", "The sum of any part of a list with one subtraction."),
  dsa("kadane", "Largest Run (Kadane)", "Patterns", "O(n)", "Easy", "The run of neighbours with the largest sum, found in one pass."),
  dsa("next-greater", "Next Warmer Day", "Patterns", "monotonic stack", "Medium", "A stack of days that still wait for a warmer one."),
  dsa("brackets", "Matching Brackets", "Structures", "stack", "Easy", "Type brackets and see which ones have no partner."),
  dsa("lru-cache", "LRU Cache", "Structures", "least recent", "Medium", "A small memory that forgets what was used longest ago."),
  dsa("trie", "Trie", "Trees", "prefix tree", "Medium", "Words that share their beginning share a branch. Type to search it."),
  dsa("union-find", "Union-Find", "Graphs", "near O(1)", "Medium", "Joins groups and tells whether two things are in the same one."),
  dsa("topological-sort", "Topological Sort", "Graphs", "O(V + E)", "Medium", "An order in which everything comes after what it needs."),
  dsa("kruskal", "Spanning Tree (Kruskal)", "Graphs", "O(E log E)", "Hard", "The cheapest roads that still join every town."),
  dsa("tortoise-hare", "Tortoise and Hare", "Structures", "O(1) memory", "Medium", "Finds a circle in a list, and where it begins."),
  dsa("knapsack", "Knapsack", "DP", "O(n · W)", "Hard", "What to take when you can carry only so much."),
  dsa("edit-distance", "Edit Distance", "DP", "O(n · m)", "Hard", "The fewest changes that turn one word into another."),
  dsa("kmp", "Word Search (KMP)", "Searching", "O(n + m)", "Hard", "Finds a word in a text and never goes back in the text."),
  dsa("subsets", "All Subsets", "Backtracking", "O(2ⁿ)", "Medium", "Every choice from four things: with each one, and without it."),
  dsa("hanoi", "Towers of Hanoi", "Backtracking", "2ⁿ - 1 moves", "Easy", "A function that calls itself moves a whole tower."),
  dsa("game-of-life", "Game of Life", "Mazes & Grid", "cells", "Easy", "Cells that live and die by the number of their neighbours. Click to draw."),
];

export const sourceOf = (id: string) => FILES[`${id}.qid`];
export const nameOf = (id: string) => `${id.split("/").pop()}.qid`;

/** the files a program brings in with `use`, by name */
export function filesOf(id: string): Record<string, string> {
  const dir = id.slice(0, id.indexOf("/") + 1);
  const out: Record<string, string> = {};
  const add = (text: string) => {
    for (const m of text.matchAll(/^use "([^"]+)"/gm)) {
      const t = FILES[dir + m[1]];
      if (t && !out[m[1]]) { out[m[1]] = t; add(t); }
    }
  };
  add(sourceOf(id) ?? "");
  return out;
}
