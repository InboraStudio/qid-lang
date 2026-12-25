---
title: Loops & repeating work
label: 4. Loops & repeating
summary: Stop copy-pasting code — repeat actions with for, while, range, break, continue, nested loops, and build dynamic UIs with <each>.
level: Easy
minutes: 15
order: 4
---
Imagine writing a shopping app with 500 items or drawing a 10×10 game board. Nobody writes 500 copies of `<text>` by hand! A **loop** tells the computer: *"Do this pattern for every item."*

## `for`: visit every item in a list

A **list** holds multiple values inside square brackets `[...]`: `["Apples", "Milk", "Bread"]`.

```qid part
let total = 0
for price in [5, 12, 8] {
    total += price          // runs 3 times: 5, then 17, then 25
}
```

Need the item's position too? Add a second name after a comma — counting starts at `0`:

```qid part
for fruit, i in ["Apple", "Pear", "Mango"] {
    print("{i}: {fruit}")   // 0: Apple, 1: Pear, 2: Mango
}
```

## Making number lists with `range()`

```list
range(5) | `[0, 1, 2, 3, 4]` — stops **before** 5 (5 items total)
range(1, 5) | `[1, 2, 3, 4, 5]` — **includes** both 1 and 5!
```

> careful: `range(n)` excludes `n`, while `range(a, b)` **includes** `b`. Always double-check which one you need!

## `while`, `break`, and `continue`

Use `while` when you want to repeat **as long as** a condition stays `true` (like doubling a number until it crosses 100):
- **`continue`** skips the rest of the current round and jumps to the next one.
- **`break`** exits the loop immediately.

```qid live countdown-stop.qid
app LoopControls {
    state skip = 3
    state stop = 8

    fn run-seq(s, st) {
        let out = []
        for n in range(1, 10) {
            if n == floor(s) { continue }
            if n > floor(st) { break }
            out.push(n)
        }
        return out
    }

    let result = run-seq(skip, stop)

    <window title="continue and break" width={520} height={240} background={surface} color={on-surface}>
        <col width="fill" height="fill" padding={20} gap={14} justify="center">
            <row width="fill" gap={12} align="center">
                <text width={86} size={13}>skip {floor(skip)}</text>
                <slider bind={skip} min={1} max={10} step={1} grow={1} />
            </row>
            <row width="fill" gap={12} align="center">
                <text width={86} size={13}>stop at {floor(stop)}</text>
                <slider bind={stop} min={1} max={10} step={1} grow={1} />
            </row>
            <row gap={8} wrap padding={14} radius={12} background={surface-low}>
                <each v in result key={v}>
                    <box width={36} height={36} radius={10} background={primary-container}>
                        <text place="center" weight="bold" color={on-primary-container}>{v}</text>
                    </box>
                </each>
            </row>
        </col>
    </window>
}
```

## Nested loops (a loop inside a loop)

Putting one loop inside another builds **rows and columns** — spreadsheets, calendars, chessboards, pixel grids:

```qid live times-table.qid
app TimesTable {
    state size = 5

    <window title="Nested loops — times table" width={500} height={320} background={surface} color={on-surface}>
        <col width="fill" height="fill" padding={18} gap={12}>
            <row width="fill" gap={12} align="center">
                <text width={72} size={13}>{floor(size)} × {floor(size)}</text>
                <slider bind={size} min={2} max={7} step={1} grow={1} />
            </row>
            <col width="fill" grow={1} gap={4} justify="center">
                <each r in range(1, floor(size)) key={r}>
                    <row width="fill" gap={4} justify="center">
                        <each c in range(1, floor(size)) key={c}>
                            <box width={44} height={32} radius={8} background={r == c ? primary-container : surface-low}>
                                <text place="center" font="mono" size={13} color={r == c ? on-primary-container : on-surface}>{r * c}</text>
                            </box>
                        </each>
                    </row>
                </each>
            </col>
        </col>
    </window>
}
```

## Repeating UI tags with `<each>` and `key`

In your UI, `<each>` draws its child tags once for every item in a list. Give each item a stable **`key`** (like `key={item.id}`) so `.qid` knows which row is which when you add, remove, or reorder items:

```qid live tag-list.qid
app TagList {
    state draft = ""
    state next-id = 4
    state tags = [
        { id: 1, label: "Learn loops" },
        { id: 2, label: "Build UI" },
        { id: 3, label: "Have fun" }
    ]

    fn add-tag() {
        let t = draft.trim()
        if t != "" {
            tags.push({ id: next-id, label: t })
            next-id += 1
            draft = ""
        }
    }

    <window title="Dynamic list with <each>" width={500} height={240} background={surface} color={on-surface}>
        <col width="fill" height="fill" padding={20} gap={14}>
            <row width="fill" gap={8}>
                <input bind={draft} placeholder="Add a tag and press Add..." grow={1} padding="8 12" radius={10} background={surface-low} on-submit={ add-tag() } />
                <button class="add" on-click={ add-tag() }><text>Add</text></button>
            </row>
            <row gap={8} wrap width="fill">
                <each item in tags key={item.id}>
                    <button class="chip" on-click={ tags = tags.filter(x => x.id != item.id) } enter="pop 180ms" animate="layout 200ms emphasized">
                        <text size={13}>{item.label}</text>
                        <icon name="close" size={14} color={on-surface-variant} />
                    </button>
                </each>
            </row>
            <text size={12} color={on-surface-variant}>Click any chip to remove it. Notice the smooth layout shift!</text>
        </col>
    </window>
}
style add { padding: 8 16; radius: 10; background: primary; color: on-primary }
style chip { padding: 6 12; gap: 6; radius: full; background: surface-high; :hover { background: surface-highest } }
```

> tip: **Try changing this!** In `times-table.qid`, change `r == c` to `(r + c) % 2 == 0` to turn the diagonal highlight into a checkerboard!
