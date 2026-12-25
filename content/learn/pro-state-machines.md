---
title: State machines & predictable flows
label: 17. State machines
summary: Eliminate impossible UI bugs by replacing tangled boolean flags with explicit finite state machines and guarded transition tables.
level: Hard
minutes: 18
order: 17
---
Beginner apps often accumulate booleans like `loading`, `error`, `saved`, and `retrying`. With 4 booleans, there are **16 possible combinations** — most of them impossible (like `loading == true` *and* `error == true` *and* `saved == true`).

A **finite state machine (FSM)** fixes that forever: your app is always in **exactly one named state**, and only **explicitly allowed events** can move it to the next state.

## The transition table pattern in `.qid`

Because `.qid` has no `switch`/`case` keyword, a **nested record** maps `current-state → event → next-state` cleanly:

```qid part
let transitions = {
    idle:    { start: "uploading" },
    uploading: { succeed: "done", fail: "error", cancel: "idle" },
    error:   { retry: "uploading", cancel: "idle" },
    done:    { reset: "idle" }
}
```

## Live interactive state machine

Click any event button — **allowed** transitions move the machine and log the step, while **invalid** transitions stay safely ignored:

```qid live fsm-demo.qid
app StateMachineDemo {
    state status = "idle"
    state progress = 0
    state history = ["Started in idle"]

    let transitions = {
        idle:      { start: "uploading" },
        uploading: { succeed: "done", fail: "error", cancel: "idle" },
        error:     { retry: "uploading", cancel: "idle" },
        done:      { reset: "idle" }
    }

    let colors = {
        idle: surface-high,
        uploading: tertiary-container,
        error: error-container,
        done: primary-container
    }

    let inks = {
        idle: on-surface,
        uploading: on-tertiary-container,
        error: on-error-container,
        done: on-primary-container
    }

    fn can-send(ev) {
        let row = transitions[status]
        return row != nil and row[ev] != nil
    }

    fn send(ev) {
        let allowed = transitions[status]
        let next = allowed == nil ? nil : allowed[ev]
        if next == nil {
            history = (["Ignored '{ev}' while in '{status}'"] + history).slice(0, 5)
            return
        }
        let prev = status
        status = next
        if next == "idle" { progress = 0 }
        else if next == "uploading" { progress = 42 }
        else if next == "done" { progress = 100 }
        history = (["{prev} --({ev})--> {next}"] + history).slice(0, 5)
    }

    <window title="Finite state machine" width={600} height={330} background={surface} color={on-surface}>
        <col width="fill" height="fill" padding={22} gap={14}>
            <row width="fill" gap={8} justify="between">
                <each st in ["idle", "uploading", "error", "done"] key={st}>
                    <box grow={1} height={46} radius={12} animate="background 200ms emphasized"
                         background={status == st ? colors[st] : surface-low}
                         border={status == st ? "2 primary" : "1 outline-variant"}>
                        <text place="center" font="mono" size={13} weight={status == st ? "bold" : "normal"}
                              color={status == st ? inks[st] : on-surface-variant}>{st}</text>
                    </box>
                </each>
            </row>
            <progress value={progress} max={100} width="fill" />
            <row gap={6} wrap>
                <each ev in ["start", "succeed", "fail", "retry", "cancel", "reset"] key={ev}>
                    <button class={can-send(ev) ? "btn valid" : "btn"} on-click={ send(ev) }>
                        <text size={12}>{ev}</text>
                    </button>
                </each>
            </row>
            <col width="fill" grow={1} padding={12} gap={4} radius={12} background={surface-low}>
                <text size={11} color={on-surface-variant}>Transition log (impossible jumps are safely rejected)</text>
                <each line, i in history key={line + text(i)}>
                    <text font="mono" size={12}>{line}</text>
                </each>
            </col>
        </col>
    </window>
}
style btn { padding: 6 12; radius: full; background: surface-high; color: on-surface-variant; :hover { background: surface-highest } }
style valid { background: primary; color: on-primary; :hover { background: primary } }
```

## When to reach for a state machine

- Network fetches (`idle` → `loading` → `ready` / `error`)
- Multi-step wizards & onboarding flows
- Media players (`stopped` → `playing` ↔ `paused` → `buffering`)
- Drag-and-drop gestures and checkout screens

> tip: **Pro rule:** Whenever you find yourself writing `if not loading and not error and started and not finished`, stop and replace those booleans with a single `state status = "..."`.
