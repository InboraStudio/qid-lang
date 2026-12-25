---
title: Higher-order functions & pipelines
label: 18. Functional pipelines
summary: Write cleaner, bug-resistant code by passing functions as values, building reusable transforms, and chaining map/filter/sort pipelines with live previews.
level: Hard
minutes: 18
order: 18
---
Senior developers avoid deeply nested `for`/`if` spaghetti by treating **functions as data**: pass small single-purpose functions into `.filter()`, `.map()`, and `.sort()` so every transformation reads like plain English.

## Functions that return functions (factories)

A function can return another function that **remembers** the configuration it was built with (a **closure**):

```qid part
fn make-multiplier(factor) {
    return x => x * factor
}

let double = make-multiplier(2)
let triple = make-multiplier(3)
double(10)   // 20
triple(10)   // 30
```

## Pure vs impure functions

- **Pure function**: depends ONLY on its inputs and always returns the same output without modifying outside `state`. Trivial to test and reason about!
- **Impure function**: reads/writes `state`, calls `save()`, `notify()`, or reads `time`. Keep these small and pushed to the edges of your app.

## Live interactive data pipeline

Toggle each stage of a real `.qid` pipeline and watch the **item count, average, and transformed records** update instantaneously:

```qid live pipeline-demo.qid
app PipelineDemo {
    state only-active = true
    state min-score = 60
    state sort-desc = true
    state bonus = 5

    let raw = [
        { name: "Ada", role: "eng", active: true, score: 92 },
        { name: "Linus", role: "eng", active: true, score: 78 },
        { name: "Grace", role: "lead", active: true, score: 95 },
        { name: "Alan", role: "eng", active: false, score: 88 },
        { name: "Maya", role: "design", active: true, score: 54 },
        { name: "Kai", role: "design", active: true, score: 71 }
    ]

    let stage1 = only-active ? raw.filter(p => p.active) : raw
    let stage2 = stage1.filter(p => p.score >= floor(min-score))
    let stage3 = stage2.map(p => ({ name: p.name, role: p.role, score: min(100, p.score + floor(bonus)) }))
    let result = sort-desc ? stage3.sort("score").reverse() : stage3.sort("score")
    let avg = result.length == 0 ? 0 : round(result.map(p => p.score).sum() / result.length)

    <window title="Live functional pipeline" width={620} height={350} background={surface} color={on-surface}>
        <col width="fill" height="fill" padding={20} gap={12}>
            <row width="fill" gap={12} align="center" wrap>
                <row gap={6} align="center"><toggle bind={only-active} /><text size={12}>active only</text></row>
                <row gap={6} align="center"><toggle bind={sort-desc} /><text size={12}>high → low</text></row>
                <spacer />
                <text font="mono" size={12} color={primary}>avg: {avg}</text>
            </row>
            <row width="fill" gap={12} align="center">
                <text width={92} size={12} color={on-surface-variant}>min score {floor(min-score)}</text>
                <slider bind={min-score} min={0} max={95} step={5} grow={1} />
                <text width={66} size={12} color={on-surface-variant}>bonus +{floor(bonus)}</text>
                <slider bind={bonus} min={0} max={15} step={1} width={110} />
            </row>
            <row width="fill" gap={6} align="center">
                <text size={11} font="mono" color={on-surface-variant}>raw({raw.length})</text>
                <icon name="arrow-forward" size={13} color={on-surface-variant} />
                <text size={11} font="mono" color={on-surface-variant}>active({stage1.length})</text>
                <icon name="arrow-forward" size={13} color={on-surface-variant} />
                <text size={11} font="mono" color={on-surface-variant}>score({stage2.length})</text>
                <icon name="arrow-forward" size={13} color={on-surface-variant} />
                <text size={11} font="mono" color={primary} weight="bold">out({result.length})</text>
            </row>
            <scroll width="fill" grow={1} gap={6}>
                <each p in result key={p.name}>
                    <row width="fill" padding="8 12" radius={10} background={surface-low} align="center">
                        <text weight="semibold" width={88}>{p.name}</text>
                        <text size={12} color={on-surface-variant} grow={1}>{p.role}</text>
                        <text font="mono" size={14} weight="bold" color={primary}>{p.score}</text>
                    </row>
                </each>
            </scroll>
        </col>
    </window>
}
```

## Why pipelines beat imperative loops

- **No mutation bugs**: `raw` is never modified; every stage produces a fresh list.
- **Self-documenting**: you can inspect `stage1.length`, `stage2.length`, and `result.length` right in the UI.
- **Easy to extend**: adding a search filter is one extra `.filter(...)` line!
