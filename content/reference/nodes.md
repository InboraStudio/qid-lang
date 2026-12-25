---
title: Tags and logical tags
label: Tags & Logical Tags
summary: Every tag that can stand between < and > — layout containers, display elements, interactive controls, outer shells, and logical tags (<if>, <else-if>, <else>, <each>, <slot>).
order: 3
---
Every screen in `.qid` is a tree of tags between `<` and `>`. All tags accept the shared size, spacing, look, and motion [properties](/reference/properties) plus any [event](/reference/events) like `on-click`.

There are 27 built-in tags, organized into five groups below: **Layout**, **Display**, **Controls**, **Outer shells**, and **Logical tags**.

> tip: Any tag with no children can close itself with `/>`, like `<divider />` or `<icon name="home" />`. Tags you define yourself with `component Card() { ... }` start with a capital letter and are used the exact same way.

## Layout tags

These containers decide how child tags are arranged inside them.

```list
row | Places children side by side from left to right. Supports `gap`, `align`, `justify`, and `wrap`
col | Stacks children vertically from top to bottom. Supports `gap`, `align`, and `justify`
box | Layers children on top of each other (stack/overlay). Each child positions itself using `place`, `margin`, or `x`/`y`
grid | Arranges children in equal-width columns. Set `columns={3}` and `gap={12}`
scroll | A vertical column that scrolls when its content is taller than its room. Supports `gap`, `align`, `padding`, and `scroll-to`
spacer | An invisible flexible gap that pushes siblings apart inside a `row` or `col`
```

- Use **`row`** for toolbars, headers, badges, button groups, and horizontal forms. Add `wrap` when items should flow onto the next line instead of overflowing.
- Use **`col`** for pages, cards, sidebars, and vertical forms.
- Use **`box`** whenever two elements overlap: a badge on an icon, text centered over an image, a number inside a `<ring>`, or floating buttons anchored with `place="bottom-right"`.
- Use **`grid`** for dashboards, galleries, icon grids, and calculators. Children automatically wrap to the next row every `columns` items.
- Use **`scroll`** around long lists or articles. Give it a height (or `grow={1}`) inside a `col` with `height="fill"` so it knows where to clip and scroll.
- Use **`spacer`** instead of manual margins when you want one item pinned to the left and another pinned to the right.

```qid live layout-tags.qid
app LayoutTags {
    state mode = "row"
    state cols = 3

    <window title="Layout tags" width={620} height={320} background={surface} color={on-surface}>
        <col width="fill" height="fill" padding={18} gap={12}>
            <row width="fill" gap={8} align="center">
                <each m in ["row", "col", "box", "grid"] key={m}>
                    <button class={mode == m ? "pill active" : "pill"} on-click={ mode = m }><text size={13}>{m}</text></button>
                </each>
                <spacer />
                <if when={mode == "grid"}>
                    <text size={12} color={on-surface-variant}>cols: {cols}</text>
                    <button class="pill" on-click={ cols = cols == 4 ? 2 : cols + 1 }><text size={12}>+</text></button>
                </if>
            </row>
            <box width="fill" grow={1} padding={14} radius={14} background={surface-low}>
                <if when={mode == "row"}>
                    <row width="fill" height="fill" gap={10} align="center">
                        <box class="tile" grow={1} height={80}><text place="center">A (grow 1)</text></box>
                        <box class="tile" width={120} height={110}><text place="center">B (120px)</text></box>
                        <spacer />
                        <box class="tile" width={90} height={64}><text place="center">C</text></box>
                    </row>
                </if>
                <else-if when={mode == "col"}>
                    <col width="fill" height="fill" gap={8}>
                        <box class="tile" width="fill" height={44}><text place="center">Header</text></box>
                        <box class="tile" width="fill" grow={1}><text place="center">Content (grow 1)</text></box>
                        <box class="tile" width="fill" height={36}><text place="center">Footer</text></box>
                    </col>
                </else-if>
                <else-if when={mode == "box"}>
                    <box width="fill" height="fill" radius={12} background={surface-mid}>
                        <text place="top-left" margin={12} size={12} color={on-surface-variant}>top-left</text>
                        <text place="top-right" margin={12} size={12} color={on-surface-variant}>top-right</text>
                        <box place="center" width={150} height={64} radius={16} background={primary-container}><text place="center" color={on-primary-container} weight="semibold">centered layer</text></box>
                        <text place="bottom-left" margin={12} size={12} color={on-surface-variant}>bottom-left</text>
                        <text place="bottom-right" margin={12} size={12} color={on-surface-variant}>bottom-right</text>
                    </box>
                </else-if>
                <else>
                    <grid width="fill" columns={cols} gap={8}>
                        <each n in range(1, 6) key={n}>
                            <box height={62} radius={10} background={primary-container}><text place="center" color={on-primary-container} weight="semibold">{n}</text></box>
                        </each>
                    </grid>
                </else>
            </box>
        </col>
    </window>
}
style pill { padding: 6 14; radius: full; background: surface-high; :hover { background: surface-highest } }
style active { background: primary; color: on-primary; :hover { background: primary } }
style tile { radius: 10; background: primary-container; color: on-primary-container }
```

### Scrolling lists with `scroll` and `scroll-to`

Give `<scroll>` a bounded height (or `grow={1}` inside a filled `col`). Pass `scroll-to={y}` to jump that Y coordinate to the top, or `scroll-to={[top, bottom]}` to scroll just far enough to reveal that range.

```qid live scroll-tag.qid
app ScrollDemo {
    state target = 0

    <window title="Scroll" width={480} height={260} background={surface} color={on-surface}>
        <col width="fill" height="fill" padding={16} gap={10}>
            <row gap={8}>
                <button class="chip" on-click={ target = 0 }><text size={12}>Top</text></button>
                <button class="chip" on-click={ target = 280 }><text size={12}>Middle</text></button>
                <button class="chip" on-click={ target = 600 }><text size={12}>Bottom</text></button>
            </row>
            <scroll width="fill" grow={1} gap={6} scroll-to={target} padding={4}>
                <each i in range(1, 18) key={i}>
                    <row width="fill" padding="10 14" radius={10} background={surface-low} align="center">
                        <text weight="medium">Item {i}</text>
                        <spacer />
                        <text size={12} color={on-surface-variant}>row #{i}</text>
                    </row>
                </each>
            </scroll>
        </col>
    </window>
}
style chip { padding: 5 12; radius: full; background: surface-high; :hover { background: surface-highest } }
```

## Display tags

These show text, icons, images, charts, dividers, and visual chrome.

```list
text | Words on screen. Supports `size`, `weight`, `font`, `lines`, `text-align`, `line-height`, `tracking`, and `text` attribute
icon | Material Symbols vector icon. Set `name`, optional `filled`, `size`, and `color`. See [Icons](/reference/icons)
image | Bitmap image from a local file (`src="photo.png"`) or a desktop image source (`music.picture`). Set `fit` to `cover`, `contain`, or `fill`
progress | Linear progress bar between `min` and `max` showing `value`. Supports `track` color and `wave={3}` for a wavy fill
ring | Circular progress gauge. Supports `value`, `min`, `max`, `thickness`, `track`, `from`, and `sweep` (degrees)
graph | Line chart drawn across a list of numbers in `values`. Supports `min`, `max`, and `color`
divider | A thin horizontal (or vertical inside a `row`) separator line. Style with `color` or `background`
corner | An inverted rounded corner cutout: `<corner place="top-left" size={24} color={surface} />` for shell chrome
preview | A live thumbnail of another desktop window: `<preview window={w.id} />`. Used inside Quinland shells
```

- **`text`** can read its words either between the tags (`<text>Hello {name}</text>`) or from `text={label}`. Set `lines={1}` to truncate overflow with an ellipsis.
- **`icon`** uses dash-case names from the 3,967-icon Material Symbols font (for example `"volume-up"` or `"arrow-forward"`).
- **`ring`** defaults to a full 360° circle; pass `from={135}` and `sweep={270}` for a speedometer-style open arc!
- **`graph`** takes any list of numbers (`values={[10, 42, 28, 70, 55]}`), ideal for CPU monitors, audio waveforms, and stock charts.

```qid live display-tags.qid
app DisplayTags {
    state pct = 64
    state wave = 3

    <window title="Display tags" width={620} height={280} background={surface} color={on-surface}>
        <row width="fill" height="fill" padding={20} gap={24} align="center">
            <col gap={14} width={220}>
                <text size={18} weight="bold">Display tags</text>
                <text size={13} color={on-surface-variant} lines={2}>Linear bars, wavy bars, dividers, icons and arcs.</text>
                <divider />
                <progress value={pct} max={100} width="fill" />
                <progress value={pct} max={100} width="fill" wave={wave} />
                <slider bind={pct} max={100} width="fill" />
                <row gap={12} align="center">
                    <icon name="home" size={20} />
                    <icon name="favorite" filled size={20} color={error} />
                    <icon name="bolt" filled size={20} color={primary} />
                    <icon name="palette" size={20} color={tertiary} />
                </row>
            </col>
            <box width={118} height={118}>
                <ring width={118} height={118} value={pct} max={100} thickness={10} from={135} sweep={270} />
                <col place="center" align="center" gap={2}>
                    <text size={24} weight="bold">{floor(pct)}%</text>
                    <text size={11} color={on-surface-variant}>arc ring</text>
                </col>
            </box>
            <col grow={1} gap={10}>
                <text size={12} color={on-surface-variant}>graph</text>
                <graph values={range(20).map(i => 50 + sin(i * 28 + pct * 3) * (pct * 0.42))} min={0} max={100} width="fill" height={110} />
                <row gap={8}>
                    <button class="tag-btn" on-click={ wave = wave == 0 ? 3 : 0 }><text size={12}>Wave: {wave == 0 ? "off" : "on"}</text></button>
                    <button class="tag-btn" on-click={ pct = pct < 90 ? pct + 15 : 20 }><text size={12}>Step</text></button>
                </row>
            </col>
        </row>
    </window>
}
style tag-btn { padding: 5 12; radius: full; background: surface-high; :hover { background: surface-highest } }
```

## Interactive control tags

Controls react to mouse clicks, dragging, typing, and keyboard shortcuts.

```list
button | Clickable container that also responds to Enter when focused. Holds any children (text, icons, rows, cards)
input | Single-line text field. Supports `bind` or `value`, `placeholder`/`hint`, `password`, `autofocus`, `select` (`none`, `all`, `name`), `on-change`, `on-submit`
slider | Numeric range drag control. Supports `bind` or `value`, `min`, `max`, `step`, `track`, `disabled`, and `on-change`
toggle | Boolean on/off switch. Supports `bind` or `value`, `disabled`, and `on-change`
```

> note: `bind={stateVar}` creates a two-way link on `input`, `slider`, and `toggle` — user edits immediately update your state, and code updates to that state immediately move the control. Use `value={expr}` + `on-change={ ... }` instead when you want to validate or transform the value first.

```qid live control-tags.qid
app ControlTags {
    state name = "Ada"
    state secret = "demo"
    state volume = 65
    state muted = false
    state count = 0

    <window title="Controls" width={540} height={300} background={surface} color={on-surface}>
        <col width="fill" height="fill" padding={22} gap={14}>
            <row width="fill" gap={12} align="center">
                <text width={85} size={13} color={on-surface-variant}>input</text>
                <input bind={name} grow={1} placeholder="Your name" padding="9 12" radius={10} background={surface-low} />
            </row>
            <row width="fill" gap={12} align="center">
                <text width={85} size={13} color={on-surface-variant}>password</text>
                <input bind={secret} password grow={1} padding="9 12" radius={10} background={surface-low} />
            </row>
            <row width="fill" gap={12} align="center">
                <text width={85} size={13} color={on-surface-variant}>slider</text>
                <slider bind={volume} min={0} max={100} step={5} disabled={muted} grow={1} />
                <text width={44} font="mono" size={13}>{muted ? "--" : "{floor(volume)}%"}</text>
            </row>
            <row width="fill" gap={12} align="center">
                <text width={85} size={13} color={on-surface-variant}>toggle</text>
                <toggle bind={muted} />
                <text size={13}>{muted ? "Muted" : "Sound on"}</text>
                <spacer />
                <button class="btn" on-click={ count += 1 }>
                    <icon name="add" size={16} />
                    <text size={13}>Clicked {count}</text>
                </button>
            </row>
        </col>
    </window>
}
style btn { padding: 8 14; gap: 6; radius: full; background: primary; color: on-primary; :pressed { scale: 0.96 } }
```

## Outer shell tags

Every `.qid` file has one top-level `app` or `shell`. These tags define its windows, desktop panels, and popovers.

```list
window | Standard application window. Takes `title`, `width`, `height`. Inside a `shell`, also supports `open` and `floating`
surface | Desktop panel/overlay in a `shell`. Takes `edge` (`top`, `bottom`, `left`, `right`, `none`), `reserve`, `margin`, `layer` (`background`, `bottom`, `top`, `overlay`), `open`, `focus` (`never`, `click`, `take`), `glass`, `blur`
popover | Floating panel anchored to the tag it lives inside. Takes `open` and `side` (`above`, `below`, `left`, `right`), plus `on-dismiss`
```

- Inside an **`app`**, wrap your UI in `<window title="..." width={...} height={...}>`.
- Inside a **`shell`** (Quinland), use `<surface>` for top bars, docks, wallpapers, notification centers, and overlays.
- **`popover`** stays attached to its parent tag and automatically closes on Escape or outside click when you wire `on-dismiss={ menu = false }`.

```qid live popover-tag.qid
app PopoverDemo {
    state open = false
    state picked = "Default"

    <window title="Popover" width={460} height={240} background={surface} color={on-surface}>
        <col place="top" margin={28} align="center" gap={12}>
            <box>
                <button class="btn" on-click={ open = not open }>
                    <text size={13}>Sort: {picked}</text>
                    <icon name={open ? "expand-less" : "expand-more"} size={18} />
                </button>
                <popover open={open} side="below" on-dismiss={ open = false }>
                    <col width={170} padding={6} gap={2} radius={12} background={surface-high} shadow="popup" border={outline-variant}>
                        <each opt in ["Default", "Name", "Date", "Size"] key={opt}>
                            <button class="item" width="fill" on-click={ picked = opt; open = false }>
                                <text size={13}>{opt}</text>
                                <spacer />
                                <if when={picked == opt}><icon name="check" size={16} color={primary} /></if>
                            </button>
                        </each>
                    </col>
                </popover>
            </box>
            <text size={12} color={on-surface-variant}>Click the button to open a popover below it.</text>
        </col>
    </window>
}
style btn { padding: 8 14; gap: 6; radius: 10; background: surface-high; :hover { background: surface-highest } }
style item { padding: 7 10; radius: 8; :hover { background: alpha(on-surface, 0.08) } }
```

## Logical tags

Logical tags do not draw boxes themselves — they control **whether**, **how many times**, and **where** other tags appear in the UI tree.

```list
if | Renders its children only when `when={condition}` is true. (`cond` and `test` also work as aliases for `when`)
else-if | Must immediately follow `<if>` or another `<else-if>`. Renders when all earlier branches were false and its own `when={...}` is true
else | Must immediately follow `<if>` or `<else-if>`. Takes no condition and renders when every earlier branch was false
each | Loops over a list: `<each item in list key={item.id}>`. Add a second name for the 0-based index: `<each item, i in list>`
slot | Placeholder inside a `component` where the caller's child tags are inserted
```

### Conditional rendering: `<if>`, `<else-if>`, `<else>`

Use `<if>`, `<else-if>`, and `<else>` as **sibling tags** inside the same parent. You can put one or several children inside each branch, and you can combine them with `enter` / `exit` motion on the children inside.

> careful: `<else-if>` and `<else>` must come immediately after `<if>` (or another `<else-if>`) with no other tags between them. Also, a `component` must have exactly one outer tag — wrap `<if>` inside a `<box>` or `<col>` if a component needs to toggle its root content.

```qid live logical-if.qid
app LogicalIf {
    state score = 78

    <window title="If / else-if / else" width={520} height={240} background={surface} color={on-surface}>
        <col width="fill" height="fill" padding={22} gap={14}>
            <row width="fill" gap={12} align="center">
                <text width={90} size={13}>Score: {floor(score)}</text>
                <slider bind={score} min={0} max={100} step={1} grow={1} />
            </row>
            <box width="fill" grow={1} radius={14} background={surface-low} padding={16}>
                <if when={score >= 90}>
                    <row place="center" gap={10} align="center">
                        <icon name="star" filled size={24} color={primary} />
                        <text size={18} weight="semibold" color={primary}>Grade A — Excellent</text>
                    </row>
                </if>
                <else-if when={score >= 70}>
                    <row place="center" gap={10} align="center">
                        <icon name="thumb-up" filled size={22} color={tertiary} />
                        <text size={18} weight="semibold">Grade B — Nice work</text>
                    </row>
                </else-if>
                <else-if when={score >= 45}>
                    <row place="center" gap={10} align="center">
                        <icon name="trending-up" size={22} color={secondary} />
                        <text size={18} weight="semibold">Grade C — Passing</text>
                    </row>
                </else-if>
                <else>
                    <row place="center" gap={10} align="center">
                        <icon name="refresh" size={22} color={error} />
                        <text size={18} weight="semibold" color={error}>Needs another try</text>
                    </row>
                </else>
            </box>
        </col>
    </window>
}
```

### Repeating lists: `<each>`

`<each>` creates one copy of its children per element of a list. Use `item, i` when you need the position (starting at `0`), and **always give a stable `key`** (such as `key={item.id}`) for lists where items can be added, removed, or reordered.

You can transform the list directly inside `in={...}` using `.filter()`, `.sort()`, or `.map()`, and pair `<each>` with `<if>` for an empty-state message:

```qid live logical-each.qid
app LogicalEach {
    state filter = "all"
    state tasks = [
        { id: 1, title: "Write tags docs", done: true },
        { id: 2, title: "Test live demos", done: false },
        { id: 3, title: "Update icon search", done: false }
    ]
    let visible = filter == "done" ? tasks.filter(t => t.done) : filter == "open" ? tasks.filter(t => not t.done) : tasks

    fn flip(id) {
        tasks = tasks.map(t => t.id == id ? { id: t.id, title: t.title, done: not t.done } : t)
    }

    <window title="Each + filter + empty state" width={520} height={280} background={surface} color={on-surface}>
        <col width="fill" height="fill" padding={18} gap={12}>
            <row gap={6} align="center">
                <each f in ["all", "open", "done"] key={f}>
                    <button class={filter == f ? "tab on" : "tab"} on-click={ filter = f }><text size={12}>{f}</text></button>
                </each>
                <spacer />
                <text size={12} color={on-surface-variant}>{visible.length} shown</text>
            </row>
            <if when={visible.length == 0}>
                <box width="fill" grow={1} radius={12} background={surface-low}>
                    <text place="center" color={on-surface-variant}>Nothing in "{filter}".</text>
                </box>
            </if>
            <else>
                <col width="fill" gap={6}>
                    <each item, i in visible key={item.id}>
                        <button class="task" width="fill" on-click={ flip(item.id) } enter="fade 180ms" animate="layout 220ms emphasized">
                            <icon name={item.done ? "check-circle" : "radio-button-unchecked"} filled={item.done} size={18} color={item.done ? primary : on-surface-variant} />
                            <text size={14} color={item.done ? on-surface-variant : on-surface}>{i + 1}. {item.title}</text>
                        </button>
                    </each>
                </col>
            </else>
        </col>
    </window>
}
style tab { padding: 5 12; radius: full; background: surface-high }
style on { background: on-surface; color: surface }
style task { padding: 10 12; gap: 10; radius: 10; background: surface-low; align: center; justify: start; :hover { background: surface-mid } }
```

### Component projection: `<slot />`

Inside a custom `component`, `<slot />` marks where any child tags written between `<MyCard>...</MyCard>` should be placed. It can only be used inside a `component` — putting `<slot />` directly in an `app` or `shell` is flagged as an error by the compiler.

```qid live logical-slot.qid
app LogicalSlot {
    <window title="Slot demo" width={480} height={240} background={surface} color={on-surface}>
        <col width="fill" padding={20} gap={12}>
            <Panel title="Quick Tip" icon="lightbulb">
                <text size={13} color={on-surface-variant}>Anything you place inside Panel appears at its slot.</text>
            </Panel>
            <Panel title="Actions" icon="bolt">
                <row gap={8}>
                    <button class="pill"><text size={12}>Run</text></button>
                    <button class="pill"><text size={12}>Inspect</text></button>
                </row>
            </Panel>
        </col>
    </window>
}

component Panel(title, icon) {
    <col width="fill" padding={14} gap={8} radius={14} background={surface-low} border={outline-variant}>
        <row gap={8} align="center">
            <icon name={icon} size={18} color={primary} />
            <text size={14} weight="semibold">{title}</text>
        </row>
        <slot />
    </col>
}
style pill { padding: 6 14; radius: full; background: primary-container; color: on-primary-container }
```

For programming logic outside tags — `if`/`else if`/`else` statements, `for`, `while`, `break`, `continue`, and switch/case patterns — see [Control flow](/reference/control-flow).
