---
title: Recursion, trees & graphs
label: 15. Recursion, trees & graphs
summary: Learn how recursion really works, traverse binary trees, and solve graph problems with BFS, DFS, Dijkstra, Union-Find, and Topological Sort.
level: Hard
minutes: 25
order: 15
---
Once you understand **recursion** and **queues/stacks**, an entire world of real-world problems opens up: file folders, family trees, web links, maps, dependencies, and shortest paths.

## How recursion works (two rules!)

A recursive function calls **itself** on a smaller version of the same problem:
1. **Base case** — when to stop (forgetting this causes infinite recursion!).
2. **Recursive step** — shrink the input so you move closer to the base case.

```qid part
fn sum-to(n) {
    if n <= 0 { return 0 }          // base case
    return n + sum-to(n - 1)        // smaller problem
}
```

> note: `.qid` supports up to **200 recursive calls deep** before stopping safely with a clear error naming the line.

## Trees & the 3 classic traversals

A tree node in `.qid` is just a record: `{ value: 4, left: ..., right: ... }`:

```list
Pre-order | Visit **root** first, then left, then right — great for cloning/saving a tree.
In-order | Visit left, then **root**, then right — prints a Binary Search Tree in **sorted order**!
Post-order | Visit left, then right, then **root** — great for deleting folders or evaluating expressions.
```

## Graphs: BFS vs DFS

Represent a graph cleanly as a record mapping each node to its list of neighbors:
`{ A: ["B", "C"], B: ["D", "E"], C: ["F"], D: [], E: ["F"], F: [] }`

- **BFS (Breadth-First Search)** uses a **Queue** — visits layer by layer and guarantees the **shortest path** when all edges cost the same!
- **DFS (Depth-First Search)** uses a **Stack** (or recursion) — dives deep down one branch before backtracking.

```qid live bfs-dfs-demo.qid
app BfsDfs {
    state mode = "bfs"
    state start = "A"

    let graph = {
        A: ["B", "C"],
        B: ["D", "E"],
        C: ["F"],
        D: [],
        E: ["F"],
        F: []
    }

    fn traverse(kind, first) {
        let seen = []
        let order = []
        let bag = [first]
        while bag.length > 0 {
            let u = kind == "bfs" ? bag.first : bag.pop()
            if kind == "bfs" { bag.remove(0) }
            if seen.contains(u) { continue }
            seen.push(u)
            order.push(u)
            let next = graph[u] ?? []
            for v in (kind == "bfs" ? next : next.reverse()) {
                if not seen.contains(v) { bag.push(v) }
            }
        }
        return order
    }

    let order = traverse(mode, start)

    <window title="BFS vs DFS traversal" width={560} height={260} background={surface} color={on-surface}>
        <col width="fill" height="fill" padding={22} gap={14} justify="center">
            <row width="fill" gap={8} align="center">
                <button class={mode == "bfs" ? "pill on" : "pill"} on-click={ mode = "bfs" }><text size={12}>BFS (queue)</text></button>
                <button class={mode == "dfs" ? "pill on" : "pill"} on-click={ mode = "dfs" }><text size={12}>DFS (stack)</text></button>
                <spacer />
                <text size={12} color={on-surface-variant}>start:</text>
                <each node in ["A", "B", "C"] key={node}>
                    <button class={start == node ? "pill on" : "pill"} on-click={ start = node }><text size={12}>{node}</text></button>
                </each>
            </row>
            <row gap={8} align="center" justify="center" padding={16} radius={12} background={surface-low}>
                <each n, i in order key={n}>
                    <row gap={8} align="center">
                        <box width={42} height={42} radius={12} background={i == 0 ? primary : primary-container}>
                            <text place="center" weight="bold" color={i == 0 ? on-primary : on-primary-container}>{n}</text>
                        </box>
                        <if when={i < order.length - 1}><icon name="arrow-forward" size={16} color={on-surface-variant} /></if>
                    </row>
                </each>
            </row>
            <text text-align="center" size={12} color={on-surface-variant}>
                {mode == "bfs" ? "BFS visits level by level (closest nodes first)." : "DFS explores as deep as possible before backing up."}
            </text>
        </col>
    </window>
}
style pill { padding: 6 12; radius: full; background: surface-high; :hover { background: surface-highest } }
style on { background: primary; color: on-primary; :hover { background: primary } }
```

## Beyond basics: advanced graph & tree tools

- **Dijkstra's algorithm** — shortest path when roads/edges have different weights.
- **A\*** — Dijkstra plus a smart heuristic pointing toward the goal.
- **Topological Sort** — orders tasks when some must finish before others (build systems, course prerequisites).
- **Union-Find (Disjoint Sets)** — answers "are A and B connected?" almost instantly, powers Kruskal's MST.
- **Trie** — prefix tree powering instant autocomplete.

## Step through these in the Algorithm Lab

- [BST Search](/logic-lab?lab=bst) · [In-Order](/logic-lab?lab=inorder) · [Pre-Order](/logic-lab?lab=preorder) · [Post-Order](/logic-lab?lab=postorder) · [Trie](/logic-lab?lab=trie)
- [BFS](/logic-lab?lab=bfs) · [DFS](/logic-lab?lab=dfs) · [Dijkstra](/logic-lab?lab=dijkstra) · [A* Pathfinding](/logic-lab?lab=astar) · [Flood Fill](/logic-lab?lab=flood) · [Topological Sort](/logic-lab?lab=topological-sort) · [Union-Find](/logic-lab?lab=union-find) · [Kruskal MST](/logic-lab?lab=kruskal) · [Tower of Hanoi](/logic-lab?lab=hanoi)
