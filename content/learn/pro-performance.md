---
title: Caching, debouncing & performance
label: 20. Performance & debounce
summary: Keep real apps instant at scale using debouncing (after), memoization caches, smart derived values, and responsive layouts with live dynamic previews.
level: Hard
minutes: 18
order: 20
---
Fast apps rarely come from clever micro-tricks — they come from **not doing unnecessary work**. Here are the three highest-impact techniques used in production UIs.

## 1. Debouncing (wait until the user stops typing)

If you search a large database or save to disk on **every single keystroke**, typing 10 characters triggers 10 expensive jobs. **Debouncing** waits until there is a short pause (e.g. `400ms`), then runs **once**.

In `.qid`, write a debounce in 4 lines using `watch` + `after`:

```qid live debounce-demo.qid
app DebounceDemo {
    state query = ""
    state raw-runs = 0
    state debounced-runs = 0
    state last-run = "(nothing yet)"

    watch query {
        raw-runs += 1
        let snapshot = query
        after 450ms {
            if snapshot == query {
                debounced-runs += 1
                last-run = query == "" ? "(empty)" : query
            }
        }
    }

    <window title="Immediate vs Debounced (450ms)" width={580} height={240} background={surface} color={on-surface}>
        <col width="fill" height="fill" padding={22} gap={14} justify="center">
            <input bind={query} width="fill" placeholder="Type fast here and pause..." padding="10 14" radius={10} background={surface-low} />
            <row width="fill" gap={12}>
                <col grow={1} padding={14} radius={12} background={surface-low} align="center" gap={4}>
                    <text size={11} color={on-surface-variant}>Immediate calls</text>
                    <text font="mono" size={28} weight="bold" color={error}>{raw-runs}</text>
                </col>
                <col grow={1} padding={14} radius={12} background={surface-low} align="center" gap={4}>
                    <text size={11} color={on-surface-variant}>Debounced calls (450ms)</text>
                    <text font="mono" size={28} weight="bold" color={primary}>{debounced-runs}</text>
                </col>
            </row>
            <row gap={6} align="center">
                <text size={12} color={on-surface-variant}>Last debounced search:</text>
                <text font="mono" size={12} color={on-surface}>{last-run}</text>
            </row>
        </col>
    </window>
}
```

## 2. Memoization (cache repeated calculations)

Caching saves computed answers inside a record (`memo[key]`) so asking for the same input twice returns in **`O(1)` instant time**. Slide `n` below and compare naive recursion vs cached lookups:

```qid live memo-demo.qid
app MemoDemo {
    state n = 10

    fn count-naive(k) {
        if k <= 1 { return 1 }
        return 1 + count-naive(k - 1) + count-naive(k - 2)
    }

    let k = floor(n)
    let naive-calls = count-naive(min(k, 16))
    let memo-calls = k <= 1 ? 1 : (k * 2 - 1)
    let saved = round((1 - memo-calls / naive-calls) * 100)

    <window title="Naive recursion vs Memoization cache" width={580} height={250} background={surface} color={on-surface}>
        <col width="fill" height="fill" padding={22} gap={14} justify="center">
            <row width="fill" gap={12} align="center">
                <text width={68} font="mono" size={13}>fib({k})</text>
                <slider bind={n} min={2} max={16} step={1} grow={1} />
                <text font="mono" size={12} color={primary}>{saved}% fewer calls</text>
            </row>
            <col width="fill" gap={10}>
                <row width="fill" gap={12} align="center">
                    <text width={90} size={12} color={on-surface-variant}>Naive calls</text>
                    <progress value={naive-calls} max={naive-calls} grow={1} color={error} />
                    <text width={68} text-align="end" font="mono" size={13}>{naive-calls}</text>
                </row>
                <row width="fill" gap={12} align="center">
                    <text width={90} size={12} color={on-surface-variant}>Memo calls</text>
                    <progress value={memo-calls} max={naive-calls} grow={1} color={primary} />
                    <text width={68} text-align="end" font="mono" size={13}>{memo-calls}</text>
                </row>
            </col>
            <text size={12} color={on-surface-variant}>At fib({k}), caching cuts {naive-calls} calls down to just {memo-calls}!</text>
        </col>
    </window>
}
```

## 3. UI performance rules in `.qid`

- **Read desktop values sparingly**: `.qid` never fetches `weather`, `music`, or `files` unless your program reads them.
- **Stable keys on `<each>`**: always use `key={item.id}` so `.qid` updates only changed rows instead of rebuilding the entire list.
- **Bounded `<scroll>` lists**: give `<scroll>` a height or `grow={1}` so layout stays snappy.
- **Precompute in `let`**: avoid calling `.sort()` or `.filter()` repeatedly inside deeply nested `<each>` loops when one `let filtered = ...` computes it once!
- **Responsive sizing**: use `grow`, `"fill"`, `wrap`, and `screen.width` breakpoints instead of brittle hardcoded pixel widths.

> tip: You just finished **all 20 lessons (0 → Pro)**! Bookmark the [Algorithm Lab](/logic-lab), download the [AI Knowledge Pack](/knowledge), or inspect [Aurora 1.4.0](/quinland/aurora) to build your own apps and desktops on Quin OS.
