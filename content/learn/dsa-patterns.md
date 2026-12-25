---
title: Core data structures & patterns
label: 14. Data structures & patterns
summary: Master the everyday tools behind 80% of coding problems — frequency maps, stacks, queues, linked lists, prefix sums, two pointers, and sliding windows.
level: Medium
minutes: 22
order: 14
---
Most hard-looking problems collapse into 20 lines of code once you pick the **right data structure** or **array pattern**.

## Choosing the right structure

```list
List `[a, b, c]` | Ordered collection. Instant read by index (`list[i]`), fast `push`/`pop` at the end.
Record `{ k: v }` (Hash Map) | Key → value lookup. Great for frequency counts, grouping, caching, and deduplication.
Stack (LIFO) | Last in, first out (`push` + `pop`). Perfect for undo history, nested brackets, DFS, and expression evaluation.
Queue (FIFO) | First in, first out (`push` + `remove(0)`). Perfect for BFS shortest path, task scheduling, and rate limits.
Linked List | Nodes `{ value, next }` chained together. Instant insert/delete at the head.
Heap / Priority Queue | Always hands you the smallest (or largest) item quickly — powers Dijkstra and scheduling.
```

## Pattern 1: Stack (bracket matching)

Whenever items **open and close in reverse order** (`({[]})`), reach for a stack. Push every opener; on every closer, check that the top of the stack matches!

```qid live bracket-stack.qid
app BracketChecker {
    state expr = "({{[a + b] * c}})"

    fn opener-for(ch) {
        if ch == ")" { return "(" }
        else if ch == "]" { return "[" }
        else if ch == "}}" { return "{{" }
        return nil
    }

    fn check-brackets(text) {
        let stack = []
        for i in range(text.length) {
            let ch = text[i]
            let need = opener-for(ch)
            if ch == "(" or ch == "[" or ch == "{{" {
                stack.push(ch)
            } else if need != nil {
                if stack.length == 0 or stack.last != need {
                    return { ok: false, msg: "Mismatch near '{ch}' at position {i}" }
                }
                stack.pop()
            }
        }
        if stack.length > 0 {
            return { ok: false, msg: "Unclosed '{stack.last}' remaining on stack" }
        }
        return { ok: true, msg: "Balanced! Every opener matched cleanly." }
    }

    let status = check-brackets(expr)

    <window title="Stack bracket checker" width={540} height={220} background={surface} color={on-surface}>
        <col width="fill" height="fill" padding={22} gap={12} justify="center">
            <input bind={expr} width="fill" font="mono" padding="10 14" radius={10} background={surface-low} />
            <row gap={8} align="center" padding={12} radius={10} background={status.ok ? primary-container : error-container}>
                <icon name={status.ok ? "check-circle" : "error"} filled size={18} color={status.ok ? on-primary-container : on-error-container} />
                <text size={13} color={status.ok ? on-primary-container : on-error-container}>{status.msg}</text>
            </row>
            <row gap={6} wrap>
                <each ex in ["([a+b]*c)", "([)]", "((a+b)", "[(1, 2)]"] key={ex}>
                    <button class="chip" on-click={ expr = ex }><text font="mono" size={11}>{ex}</text></button>
                </each>
            </row>
        </col>
    </window>
}
style chip { padding: 4 10; radius: full; background: surface-high; :hover { background: surface-highest } }
```

## Pattern 2: Sliding window (`O(n)` instead of `O(n²)`)

To find the best sum of `k` **consecutive** items, never re-sum the whole window from scratch! Add the new item entering on the right, subtract the old item leaving on the left:

```qid live sliding-window.qid
app SlidingWindow {
    state k = 3
    let nums = [4, 2, 7, 1, 8, 3, 6, 2, 5]

    fn best-window(list, size) {
        let win = floor(size)
        let sum = 0
        for i in range(win) { sum += list[i] }
        let best = sum
        let best-at = 0
        for i in range(win, list.length - 1) {
            sum = sum + list[i] - list[i - win]
            if sum > best { best = sum; best-at = i - win + 1 }
        }
        return { sum: best, at: best-at }
    }

    let ans = best-window(nums, k)

    <window title="Sliding window max sum" width={560} height={240} background={surface} color={on-surface}>
        <col width="fill" height="fill" padding={22} gap={14} justify="center">
            <row width="fill" gap={12} align="center">
                <text width={86} size={13}>Window k = {floor(k)}</text>
                <slider bind={k} min={1} max={6} step={1} grow={1} />
                <text font="mono" size={13} color={primary} weight="bold">Best sum: {ans.sum}</text>
            </row>
            <row width="fill" gap={8} justify="center">
                <each v, i in nums key={i}>
                    <box width={46} height={54} radius={10} animate="background 180ms emphasized"
                         background={i >= ans.at and i < ans.at + floor(k) ? primary : surface-low}>
                        <text place="center" font="mono" size={18} weight="bold"
                              color={i >= ans.at and i < ans.at + floor(k) ? on-primary : on-surface}>{v}</text>
                    </box>
                </each>
            </row>
            <text text-align="center" size={12} color={on-surface-variant}>Best window starts at index {ans.at} (highlighted in primary).</text>
        </col>
    </window>
}
```

## Pattern 3: Two pointers & Prefix sums

- **Two pointers**: put `left = 0` and `right = list.length - 1` on a sorted list to find a target pair in `O(n)` instead of `O(n²)`.
- **Prefix sums**: precompute running totals once in `O(n)` so any range sum `sum(l..r)` takes `O(1)`.
- **Frequency map**: count occurrences with a record (`counts[x] = (counts[x] ?? 0) + 1`).

## Step through these in the Algorithm Lab

- [Stack & Queue](/logic-lab?lab=stack) · [Hash Map](/logic-lab?lab=hash) · [Linked List](/logic-lab?lab=linked) · [Min Heap](/logic-lab?lab=heap)
- [Two Pointers](/logic-lab?lab=pointers) · [Sliding Window](/logic-lab?lab=window) · [Prefix Sums](/logic-lab?lab=prefix-sums) · [Balanced Brackets](/logic-lab?lab=brackets) · [Next Greater](/logic-lab?lab=next-greater) · [Tortoise & Hare](/logic-lab?lab=tortoise-hare) · [LRU Cache](/logic-lab?lab=lru-cache)
