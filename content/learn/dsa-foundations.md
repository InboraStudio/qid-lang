---
title: Thinking in algorithms & Big-O
label: 13. Algorithms & Big-O
summary: Learn how to break down any logic problem in 5 steps and compare algorithm speed (O(1), O(log n), O(n), O(n log n), O(n²)) visually — no heavy math required.
level: Medium
minutes: 18
order: 13
---
An **algorithm** is just a clear, repeatable recipe for solving a problem. Data structures are **how you organize the ingredients** so the recipe runs fast.

## The 5-step logic-solving framework

Whenever you face a hard problem, resist jumping straight to code:

1. **Understand with tiny examples** — write down 2–3 small inputs and expected outputs (including empty list `[]` or single item `[5]`).
2. **Write the simple (brute-force) version first** — a slow solution that is 100% right beats a clever one that is wrong.
3. **Spot the wasted work** — are you scanning the whole list inside another loop? Recomputing the same answer twice?
4. **Pick the right tool/pattern** — lookup map, two pointers, sliding window, stack/queue, binary search, recursion, or DP table.
5. **Test edge cases** — empty input, duplicates, negative numbers, single item, already sorted.

## Big-O without the scary math

**Big-O** measures *how fast the number of steps grows* as your input size `n` gets bigger:

```list
O(1) — Constant | Same number of steps no matter how huge `n` is (e.g. `list[0]`, `map[key]`).
O(log n) — Logarithmic | Cuts the remaining work in half every step! 1,000,000 items takes ~20 steps (Binary Search).
O(n) — Linear | Checks each item once (e.g. finding the max in an unsorted list).
O(n log n) — Log-linear | Fast sorting sweet spot (Merge Sort, Quick Sort, Heap Sort).
O(n²) — Quadratic | A loop inside a loop comparing pairs (Bubble/Selection/Insertion Sort). Slow for large `n`!
```

## Watch growth rates diverge live

Slide `n` from `8` up to `512` and watch how **Binary Search** barely moves while **O(n²)** explodes:

```qid live big-o-compare.qid
app BigOCompare {
    state n = 64

    let size = max(2, floor(n))
    let o1 = 1
    let olog = ceil(log-approx(size))
    let on = size
    let onlog = round(size * olog)
    let on2 = size * size

    fn log-approx(x) {
        let count = 0
        let v = x
        while v > 1 { v = v / 2; count += 1 }
        return count
    }

    <window title="Big-O growth explorer" width={600} height={300} background={surface} color={on-surface}>
        <col width="fill" height="fill" padding={22} gap={14}>
            <row width="fill" gap={12} align="center">
                <text width={72} font="mono" size={13}>n = {size}</text>
                <slider bind={n} min={4} max={256} step={4} grow={1} />
            </row>
            <col width="fill" grow={1} gap={10} justify="center">
                <Bar label="O(1)" value={o1} max={on2} note="{o1} step" color={primary} />
                <Bar label="O(log n)" value={olog} max={on2} note="{olog} steps" color={primary} />
                <Bar label="O(n)" value={on} max={on2} note="{on} steps" color={tertiary} />
                <Bar label="O(n log n)" value={onlog} max={on2} note="{onlog} steps" color={secondary} />
                <Bar label="O(n²)" value={on2} max={on2} note="{on2} steps" color={error} />
            </col>
        </col>
    </window>
}

component Bar(label, value, max, note, color) {
    <row width="fill" gap={12} align="center">
        <text width={78} font="mono" size={12} color={on-surface-variant}>{label}</text>
        <progress value={value} max={max} grow={1} color={color} />
        <text width={92} text-align="end" font="mono" size={12}>{note}</text>
    </row>
}
```

## Linear search vs Binary search

In `.qid`, binary search only works when the list is **already sorted** — each comparison throws away half the list:

```qid part
fn binary-search(list, target) {
    let low = 0
    let high = list.length - 1
    while low <= high {
        let mid = floor((low + high) / 2)
        if list[mid] == target { return mid }
        else if list[mid] < target { low = mid + 1 }
        else { high = mid - 1 }
    }
    return -1
}
```

## Try them in the interactive Algorithm Lab

- [Linear Search](/logic-lab?lab=linear) — `O(n)` scan, works on unsorted data.
- [Binary Search](/logic-lab?lab=binary) — `O(log n)` halving on sorted data.
- [Bubble Sort](/logic-lab?lab=bubble) · [Selection Sort](/logic-lab?lab=selection) · [Insertion Sort](/logic-lab?lab=insertion) — classic `O(n²)` sorts.
- [Merge Sort](/logic-lab?lab=merge) · [Quick Sort](/logic-lab?lab=quick) · [Heap Sort](/logic-lab?lab=heap-sort) — fast `O(n log n)` sorts.
