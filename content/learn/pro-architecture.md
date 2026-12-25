---
title: Immutability, undo/redo & architecture
label: 19. Undo/redo & architecture
summary: Turn .qid's copy-on-assign value semantics into effortless time-travel Undo/Redo, command logs, and clean multi-file app architecture.
level: Hard
minutes: 20
order: 19
---
In most languages, building Undo/Redo requires tedious cloning libraries to stop old snapshots from mutating when you edit the current state. In `.qid`, **lists and records are already value types** — pushing `items` onto a `past` list saves an immutable snapshot automatically!

## Time-travel Undo/Redo in 12 lines

Keep three variables:
- `past`: list of previous snapshots
- `present`: current state
- `future`: snapshots popped by Undo (cleared on any new edit)

```qid live undo-redo.qid
app UndoRedoDemo {
    state past = []
    state present = ["Sketch layout", "Wire state"]
    state future = []
    state draft = ""

    fn commit(next) {
        past = past + [present]
        present = next
        future = []
    }

    fn undo() {
        if past.length == 0 { return }
        future = [present] + future
        present = past.last
        past = past.slice(0, past.length - 1)
    }

    fn redo() {
        if future.length == 0 { return }
        past = past + [present]
        present = future.first
        future = future.slice(1)
    }

    fn add() {
        let t = draft.trim()
        if t == "" { return }
        commit(present + [t])
        draft = ""
    }

    <window title="Time-travel Undo / Redo" width={580} height={310} background={surface} color={on-surface}>
        <col width="fill" height="fill" padding={20} gap={12}>
            <row width="fill" gap={8}>
                <input bind={draft} grow={1} placeholder="Add an item..." padding="8 12" radius={10} background={surface-low} on-submit={ add() } />
                <button class="btn primary" on-click={ add() }><text size={12}>Add</text></button>
                <button class="btn" disabled={past.length == 0} on-click={ undo() }><icon name="undo" size={16} /><text size={12}>Undo</text></button>
                <button class="btn" disabled={future.length == 0} on-click={ redo() }><icon name="redo" size={16} /><text size={12}>Redo</text></button>
            </row>
            <row width="fill" gap={12} align="center">
                <text font="mono" size={11} color={on-surface-variant}>past: {past.length}</text>
                <text font="mono" size={11} color={primary}>present: {present.length} items</text>
                <text font="mono" size={11} color={on-surface-variant}>future: {future.length}</text>
                <spacer />
                <button class="btn" disabled={present.length == 0} on-click={ commit([]) }><text size={11}>Clear all</text></button>
            </row>
            <scroll width="fill" grow={1} gap={6}>
                <if when={present.length == 0}>
                    <box width="fill" padding={20} radius={10} background={surface-low}><text place="center" size={12} color={on-surface-variant}>Empty — hit Undo to travel back in time!</text></box>
                </if>
                <else>
                    <each item, i in present key={item + text(i)}>
                        <row width="fill" padding="8 12" radius={10} background={surface-low} align="center">
                            <text grow={1} size={13}>{item}</text>
                            <button class="icon-btn" on-click={ commit(present.filter((x, j) => j != i)) }>
                                <icon name="close" size={15} color={on-surface-variant} />
                            </button>
                        </row>
                    </each>
                </else>
            </scroll>
        </col>
    </window>
}
style btn { padding: 7 12; gap: 5; radius: 10; background: surface-high; :hover { background: surface-highest } :disabled { opacity: 0.4 } }
style primary { background: primary; color: on-primary; :hover { background: primary } }
style icon-btn { padding: 4; radius: full; :hover { background: alpha(on-surface, 0.08) } }
```

## Structuring large multi-file `.qid` apps

Once a file grows past ~250 lines, split it cleanly inside the same folder and import with `use`:

```text
my-app/
├── app.qid          // top-level `app`, state, derived `let`, and main window
├── components.qid   // reusable `<Card>`, `<Sidebar>`, `<Row>` components
├── logic.qid        // pure helper functions (filters, sorting, math, validation)
└── styles.qid       // shared `style` definitions
```

At the top of `app.qid`:

```qid part
use "styles.qid"
use "logic.qid"
use "components.qid"
```

That exact architecture powers Quin OS's own **Aurora 1.4.0** desktop theme (14 focused `.qid` files sharing `parts.qid`).
