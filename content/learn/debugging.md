---
title: Debugging & thinking like a programmer
label: 9. Debugging & mindset
summary: Learn how to break any app idea into small pieces, read errors calmly, use print(), and avoid the 8 most common .qid bugs.
level: Medium
minutes: 15
order: 9
---
Writing code is mostly **thinking clearly**, not memorizing syntax. Even when something breaks, a calm 4-step workflow turns any bug into a quick fix.

## How to plan any app before writing a line

1. **Data (`state`)**: What minimal facts must the app remember? (Example: a list of habits, which filter is selected.)
2. **Derived values (`let`)**: What can be computed automatically from `state`? (Example: `done-count`, `percent`, `visible`.)
3. **Actions (`fn`)**: What events change `state`? (Example: `add-habit()`, `toggle-done(id)`.)
4. **Screen (tags)**: Draw the UI strictly from `state` and `let`.

Keep data minimal and let `.qid` recompute the rest — your app will stay bug-free and tiny.

## The top 8 real `.qid` mistakes (and exact fixes)

```list
`a-b` instead of `a - b` | Dashes belong to names! Always put spaces around `-` when subtracting.
`range(5)` vs `range(1, 5)` | One number stops at `4`; two numbers **include** `5`. Check which one you meant.
Changing a list parameter | Lists are value types! Calling `list.push(x)` inside a helper edits a **copy** — `return list` and assign it back.
`key={i}` on a changing list | Removing item `0` shifts every index down and confuses animations. Use a unique `key={item.id}`.
Animating `padding` or `margin` | Neither is animatable. Use `animate="layout 220ms emphasized"` instead.
`switch` / `case` keyword | Not in `.qid`. Use `if / else if / else`, record lookup `{ ... }[k] ?? default`, or ternary `? :`.
`border="{w} primary"` | Quotes don't interpolate `{...}` on `border`. Use `border={w > 0 ? "{floor(w)} primary" : "0 transparent"}`.
Parameter hides a built-in | Naming a component prop `open` or `text` hides the built-in function of the same name. Rename the prop (e.g. `shown`, `label`).
```

## Finding sneaky bugs with `print()`

Whenever a value looks wrong, print it right where it changes:

```qid part
fn add-score(points) {
    print("before: {score}, adding: {points}")
    score += points
    print("after: {score}")
}
```

In the terminal, `qid run app.qid` shows every line printed. On this site's [Playground](/playground), output appears in the panel right below the live window!

## Defensive coding in action

Look how a few tiny habits (`trim()`, `clamp()`, `??`, value returns, stable `id` keys) make an app practically unbreakable:

```qid live safe-counter.qid
app SafeCounter {
    state step-text = "5"
    state total = 10
    state log = ["Started at 10"]

    let step = clamp(round(number(step-text.trim()) ?? 1), 1, 50)

    fn apply(sign) {
        let next = clamp(total + sign * step, 0, 100)
        if next == total {
            log = (["Clamped at {next}"] + log).slice(0, 4)
            return
        }
        total = next
        log = (["{sign > 0 ? "+" : "-"}{step} -> {total}"] + log).slice(0, 4)
    }

    <window title="Safe habits demo" width={520} height={270} background={surface} color={on-surface}>
        <col width="fill" height="fill" padding={20} gap={12}>
            <row width="fill" gap={10} align="center">
                <text size={13} color={on-surface-variant}>Step (1..50)</text>
                <input bind={step-text} width={80} padding="6 10" radius={8} background={surface-low} />
                <spacer />
                <button class="btn" on-click={ apply(-1) }><text>-{step}</text></button>
                <text width={52} text-align="center" font="mono" size={22} weight="bold">{total}</text>
                <button class="btn primary" on-click={ apply(1) }><text>+{step}</text></button>
            </row>
            <progress value={total} max={100} width="fill" />
            <col width="fill" grow={1} padding={12} gap={4} radius={10} background={surface-low}>
                <text size={11} color={on-surface-variant}>Recent log (clamped to 0..100, invalid text safely falls back to 1)</text>
                <each entry, i in log key={entry + text(i)}>
                    <text font="mono" size={12}>{entry}</text>
                </each>
            </col>
        </col>
    </window>
}
style btn { padding: 6 14; radius: 8; background: surface-high; :hover { background: surface-highest } }
style primary { background: primary; color: on-primary; :hover { background: primary } }
```

> tip: **Try changing this!** Type `"abc"` or `999` into the Step box and click `+`. Watch how `number(...) ?? 1` and `clamp(..., 1, 50)` keep the app completely safe instead of showing `NaN` or overflowing!
