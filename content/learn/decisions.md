---
title: Making decisions
label: 3. Making decisions
summary: Teach your app to choose with if, else if, else, switch-case patterns, ternary shortcuts, null safety, and conditional UI tags.
level: Easy
minutes: 15
order: 3
---
Real programs react differently depending on what is true right now: show a warning when a battery is low, allow access when someone is signed in, or pick a color for a score. That is called **branching**.

## Asking yes/no questions (comparisons)

```list
== and != | Equal to (`a == 5`), and not equal to (`a != 5`)
< and <= | Less than (`a < 10`), and less than or equal (`a <= 10`)
> and >= | Greater than (`a > 0`), and greater than or equal (`a >= 0`)
and, or, not | Combine rules (`age >= 18 and has-id`, `a or b`, `not done`). `&&`, `||`, `!` mean the same
```

> careful: **One `=` sets a box; two `==` checks it!** `count = 5` stores `5`. `count == 5` asks "is `count` equal to `5`?"

## `if`, `else if`, and `else`

```qid part
fn describe-temp(c) {
    if c <= 0 {
        return "Freezing"
    } else if c < 18 {
        return "Cool"
    } else if c < 28 {
        return "Comfortable"
    } else {
        return "Warm"
    }
}
```

The computer checks each condition from top to bottom and runs **only the first block that is `true`**. If none match, it runs `else`.

## What about `switch` / `case`?

`.qid` does **not** have a `switch` or `case` keyword. Instead, use one of three clean patterns:
1. **`else if` chain** — best for ranges (`>=`) or multi-step blocks.
2. **Record lookup table + `??`** — cleanest replacement for `switch` on exact values (and `??` acts as `default`!).
3. **Chained ternary `? :`** — best inline inside tag attributes like `color={...}`.

```qid live switch-lesson.qid
app SwitchLesson {
    state day = "mon"

    let plan = {
        mon: "Plan the week",
        tue: "Build UI layouts",
        wed: "Practice loops",
        thu: "Write components",
        fri: "Ship and polish"
    }
    let summary = plan[day] ?? "Weekend — rest or explore!"

    <window title="Switch-case via lookup table" width={520} height={220} background={surface} color={on-surface}>
        <col width="fill" height="fill" padding={20} gap={14} justify="center">
            <row gap={6} wrap justify="center">
                <each d in ["mon", "tue", "wed", "thu", "fri", "sat", "sun"] key={d}>
                    <button class={day == d ? "pill on" : "pill"} on-click={ day = d }><text size={12}>{d}</text></button>
                </each>
            </row>
            <box width="fill" padding={18} radius={12} background={surface-low}>
                <text place="center" size={18} weight="semibold">{summary}</text>
            </box>
        </col>
    </window>
}
style pill { padding: 6 12; radius: full; background: surface-high }
style on { background: primary; color: on-primary }
```

See all three patterns in depth in the [Control flow reference](/reference/control-flow#switch-case-in-qid).

## The quick shortcut: ternary `? :`

Instead of a whole `if / else` just to pick between two values, write:
`condition ? value-when-true : value-when-false`

For example: `on ? "Active" : "Paused"` or `score >= 50 ? primary : error`.

## Handling "nothing" safely: `??` and `?.`

Sometimes a value does not exist yet (`nil`). Two tiny operators stop missing data from turning into bugs:
- `name ?? "Guest"` — uses `"Guest"` when `name` is `nil`.
- `user?.city` — safely returns `nil` when `user` is `nil` instead of failing.

```qid live safe-profile.qid
app SafeProfile {
    state signed-in = false
    let user = signed-in ? { name: "Ada", city: "London" } : nil

    <window title="Null safety" width={480} height={210} background={surface} color={on-surface}>
        <col width="fill" height="fill" padding={22} gap={12} justify="center" align="center">
            <text size={20} weight="semibold">{user?.name ?? "Guest"}</text>
            <text size={13} color={on-surface-variant}>City: {user?.city ?? "Not signed in"}</text>
            <button class="btn" on-click={ signed-in = not signed-in }>
                <text>{signed-in ? "Sign out" : "Sign in as Ada"}</text>
            </button>
        </col>
    </window>
}
style btn { padding: 8 16; radius: full; background: primary; color: on-primary }
```

## Choosing what appears on screen: `<if>`, `<else-if>`, `<else>`

Inside your UI markup, wrap elements in sibling logical tags:

```qid live mood-check.qid
app MoodCheck {
    state level = 72

    <window title="Battery check" width={500} height={210} background={surface} color={on-surface}>
        <col width="fill" height="fill" padding={22} gap={14} justify="center">
            <row width="fill" gap={12} align="center">
                <text width={86} size={13}>Battery {floor(level)}%</text>
                <slider bind={level} min={0} max={100} step={1} grow={1} />
            </row>
            <box width="fill" padding={16} radius={12} background={surface-low}>
                <if when={level >= 60}>
                    <row place="center" gap={8} align="center"><icon name="battery-full" color={primary} /><text weight="semibold">Plenty of charge left</text></row>
                </if>
                <else-if when={level >= 20}>
                    <row place="center" gap={8} align="center"><icon name="battery-std" color={tertiary} /><text weight="semibold">Getting moderate — save big tasks</text></row>
                </else-if>
                <else>
                    <row place="center" gap={8} align="center"><icon name="battery-alert" color={error} /><text weight="semibold" color={error}>Low battery — plug in soon!</text></row>
                </else>
            </box>
        </col>
    </window>
}
```

> tip: **Try changing this!** Add a fourth branch `<else-if when={level == 100}>` **above** `level >= 60` that says `"Fully charged!"` — remember, order matters because the first matching branch wins.
