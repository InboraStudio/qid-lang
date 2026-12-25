---
title: "Capstone: build a full app"
label: 10. Capstone: full app
summary: Put everything together — state, derived let, persistence, timers, custom components, <slot />, <ring>, filtering, and smooth motion — in one polished Focus & Habit Tracker.
level: Hard
minutes: 25
order: 10
---
Let's combine every idea from Lessons 1–9 into a real, polished application: a **Focus & Habit Tracker** with:
- A live **countdown focus timer** (`every 1s`) with circular `<ring>` progress gauge.
- **Add, toggle, filter, and delete habits** with stable `key={h.id}` and smooth `enter` / `layout` animations.
- **Live derived completion percentage** (`let done`, `let pct`).
- **Automatic persistence** with `save()` and `load()`.
- A reusable **`Card` component** using `<slot />`.
- **Theme-aware colors** so it looks crisp in both light and dark modes.

## Play with the finished app

```qid live focus-habits.qid
app FocusHabits {
    state seconds-left = 25 * 60
    state running = false
    state filter = "all"
    state draft = ""
    state next-id = 4
    state habits = load("capstone-habits", [
        { id: 1, title: "Read one lesson", done: true },
        { id: 2, title: "Build a live demo", done: false },
        { id: 3, title: "Review shortcuts", done: false }
    ])

    let total-time = 25 * 60
    let mins = floor(seconds-left / 60)
    let secs = seconds-left % 60
    let done-count = habits.filter(h => h.done).length
    let pct = habits.length == 0 ? 0 : round(done-count * 100 / habits.length)
    let visible = filter == "open" ? habits.filter(h => not h.done)
        : filter == "done" ? habits.filter(h => h.done)
        : habits

    every 1s {
        if running and seconds-left > 0 { seconds-left -= 1 }
        if running and seconds-left == 0 {
            running = false
            notify("Focus complete", "Take a short break!")
        }
    }

    watch habits { save("capstone-habits", habits) }

    fn add-habit() {
        let t = draft.trim()
        if t == "" { return }
        habits.push({ id: next-id, title: t, done: false })
        next-id += 1
        draft = ""
    }

    fn toggle-habit(id) {
        habits = habits.map(h => h.id == id ? { id: h.id, title: h.title, done: not h.done } : h)
    }

    fn remove-habit(id) {
        habits = habits.filter(h => h.id != id)
    }

    <window title="Focus & Habits" width={720} height={380} background={surface} color={on-surface}>
        <row width="fill" height="fill" padding={18} gap={16}>
            <Card title="Focus Timer" icon="timer" width={235}>
                <box width={136} height={136} place="center">
                    <ring width={136} height={136} value={total-time - seconds-left} max={total-time} thickness={10} />
                    <col place="center" align="center" gap={2}>
                        <text font="mono" size={26} weight="bold">{pad(mins, 2)}:{pad(secs, 2)}</text>
                        <text size={11} color={on-surface-variant}>{running ? "Focusing" : "Paused"}</text>
                    </col>
                </box>
                <row width="fill" gap={8} justify="center">
                    <button class={running ? "btn" : "btn primary"} on-click={ running = not running }>
                        <icon name={running ? "pause" : "play-arrow"} size={16} />
                        <text size={12}>{running ? "Pause" : "Start"}</text>
                    </button>
                    <button class="btn" on-click={ running = false; seconds-left = total-time }>
                        <icon name="refresh" size={16} />
                    </button>
                </row>
                <divider />
                <row width="fill" justify="between" align="center">
                    <text size={12} color={on-surface-variant}>Habits done</text>
                    <text font="mono" size={13} weight="semibold">{done-count}/{habits.length} ({pct}%)</text>
                </row>
                <progress value={pct} max={100} width="fill" />
            </Card>

            <Card title="Daily Habits" icon="check-circle" grow={1}>
                <row width="fill" gap={8}>
                    <input bind={draft} grow={1} placeholder="Add a habit..." padding="8 12" radius={10} background={surface-mid} on-submit={ add-habit() } />
                    <button class="btn primary" on-click={ add-habit() }><text size={12}>Add</text></button>
                </row>
                <row width="fill" gap={6} align="center">
                    <each f in ["all", "open", "done"] key={f}>
                        <button class={filter == f ? "tab active" : "tab"} on-click={ filter = f }><text size={11}>{f}</text></button>
                    </each>
                    <spacer />
                    <text size={11} color={on-surface-variant}>{visible.length} shown</text>
                </row>
                <scroll width="fill" grow={1} gap={6}>
                    <if when={visible.length == 0}>
                        <box width="fill" padding={24} radius={10} background={surface-mid}>
                            <text place="center" size={12} color={on-surface-variant}>No habits in "{filter}".</text>
                        </box>
                    </if>
                    <else>
                        <each h in visible key={h.id}>
                            <row width="fill" padding="8 10" gap={10} radius={10} background={surface-mid} align="center" enter="fade 180ms" animate="layout 200ms emphasized">
                                <button class="icon-btn" on-click={ toggle-habit(h.id) }>
                                    <icon name={h.done ? "check-circle" : "radio-button-unchecked"} filled={h.done} size={18} color={h.done ? primary : on-surface-variant} />
                                </button>
                                <text grow={1} size={13} color={h.done ? on-surface-variant : on-surface} lines={1}>{h.title}</text>
                                <button class="icon-btn" on-click={ remove-habit(h.id) }>
                                    <icon name="close" size={15} color={on-surface-variant} />
                                </button>
                            </row>
                        </each>
                    </else>
                </scroll>
            </Card>
        </row>
    </window>
}

component Card(title, icon) {
    <col height="fill" padding={16} gap={12} radius={16} background={surface-low} border={outline-variant}>
        <row gap={8} align="center">
            <icon name={icon} size={18} color={primary} />
            <text size={14} weight="semibold">{title}</text>
        </row>
        <slot />
    </col>
}

style btn { padding: 7 14; gap: 6; radius: full; background: surface-high; :hover { background: surface-highest } :pressed { scale: 0.96 } }
style primary { background: primary; color: on-primary; :hover { background: primary } }
style tab { padding: 4 12; radius: full; background: surface-high }
style active { background: on-surface; color: surface }
style icon-btn { padding: 4; radius: full; :hover { background: alpha(on-surface, 0.08) } }
```

## Why this architecture scales

- **Single source of truth**: `habits`, `filter`, `seconds-left`, and `running` are the only mutable `state` variables. Every percentage, filtered list, and clock string is a reactive `let`.
- **Pure-feeling updates**: `toggle-habit` uses `.map()` and `remove-habit` uses `.filter()`, never mutating by fragile list index.
- **Reusable shell**: `Card` wraps `<slot />` so both columns share identical border, padding, radius, and header spacing.
- **Persistence in 1 line**: `watch habits { save("capstone-habits", habits) }` automatically saves every change without manual Save buttons.

> tip: **Next-level challenges:**
> 1. Add a 5-minute **Break** preset button alongside the 25-minute timer.
> 2. Add a search `<input>` that filters `visible` with `search(habits, q, "title")`.
> 3. Split `Card` into `parts.qid` and import it with `use "parts.qid"`.
