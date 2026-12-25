# QID (.qid) — Complete AI Knowledge Pack

> Give this file to any AI assistant (ChatGPT, Claude, Gemini, Cursor, Copilot, etc.) so it can teach, explain, debug, and write accurate `.qid` programs and Quinland shells on the first try.
> Source of truth: https://qid-lang.vercel.app · Repository: https://github.com/InboraStudio/qid-lang

## Strict rules for AI assistants (read first!)

When writing or explaining `.qid`, **follow every rule below strictly**:

1. **`.qid` is NOT HTML, CSS, React, JSX, JavaScript, Python, or Rust.** Never emit `<div>`, `<span>`, `<p>`, `<h1>`, `className=`, `onClick=`, `const `, `function `, `return <tag>`, `style={{}}`, or CSS selectors like `.card { ... }` with a leading dot unless using QID's own `style name { ... }` syntax.
2. **Every file has exactly one top-level `app Name { ... }` or `shell Name { ... }`.** Helper `fn`, `style`, `component`, and `use "file.qid"` can sit alongside it in any order.
3. **Wrap UI in `<window title="..." width={...} height={...}>` (for `app`) or `<surface edge="...">` (for `shell`).**
4. **Attributes:** words go in quotes (`align="center"`), expressions/numbers/variables/color tokens go in braces (`gap={12}`, `background={surface-low}`), booleans can stand alone (`filled`, `clip`, `glass`, `wrap`, `disabled`, `password`, `autofocus`).
5. **Events use `on-*` with braces (statements, NOT arrow functions):** `on-click={ count += 1 }`. Inside events, `event` holds `x`, `y`, `window-x`, `window-y`, `key`, `value`, `delta`, `shift`, `ctrl`, `alt`, `typing`.
6. **NO `switch` or `case` keyword exists in `.qid`.** Never write `switch (x) { case ... }`. Use `if / else if / else`, chained ternary `a ? b : c ? d : e`, or a **record lookup table** `{ a: 1, b: 2 }[key] ?? default`.
7. **NO `padding` animation:** `animate` supports `all layout x y width height opacity scale rotate radius background color border value` — NOT `padding` or `margin`. Animate `layout` instead.
8. **Dashes are valid in identifiers:** `on-surface`, `my-count`, `first-name`. Therefore **subtraction ALWAYS needs spaces:** `a - b`, never `a-b`.
9. **Lists and records are value types (copied on assign/call).** A function that calls `list.push(x)` on a parameter does NOT mutate the caller's list — return the modified list instead.
10. **Logical tags:**
    - `<if when={cond}>...</if>`, `<else-if when={cond}>...</else-if>`, `<else>...</else>` must be **direct sibling tags** inside the same parent.
    - `<each item in list key={item.id}>...</each>` or `<each item, i in list key={item.id}>...</each>`. Never use index `i` as `key` for dynamic lists that add/remove/reorder items.
    - `<slot />` is ONLY valid inside a `component Name(...) { ... }`. A component starts with a Capital letter and must have **exactly one outer tag**.
11. **Dynamic border syntax:** `border={outline}`, `border="2 outline"`, or `border={on ? "2 primary" : "1 outline"}` (or string interpolation inside braces: `border={"{floor(w)} primary"}`). Never put `{var}` inside plain quoted `border="..."`.
12. **`range()` trap:** `range(n)` is `[0..n-1]` (exclusive end), while `range(a, b)` is `[a..b]` (**inclusive** of both endpoints!).
13. **`%` modulo** is always non-negative for positive divisors, so `(i - 1) % n` wraps cleanly backward. Division by zero returns `0`. Recursion limit is 200.
14. **Always prefer theme-aware color tokens** (`surface`, `surface-low`, `surface-mid`, `surface-high`, `surface-highest`, `primary`, `on-primary`, `primary-container`, `on-primary-container`, `secondary`, `tertiary`, `error`, `on-surface`, `on-surface-variant`, `outline`, `outline-variant`) so UIs follow light/dark mode and wallpaper automatically.
15. **Icons:** Use Material Symbols dash-case names (3,967 glyphs, e.g. `<icon name="volume-up" size={20} filled color={primary} />`).
16. **Only real tags:** `row col box grid scroll text icon image input slider toggle progress ring spacer divider button preview graph corner surface popover window if else else-if each slot`.
17. **Only real properties:** `width height min-width max-width min-height max-height grow padding margin gap columns align justify place wrap x y background color opacity shape wave floating moves radius border shadow scale rotate clip visible cursor glass size weight font lines text-align line-height tracking text name filled src fit value min max step track thickness from sweep bind placeholder password autofocus select disabled window values drag hint open edge layer reserve focus blur side title animate enter exit scroll-to class id key in when`. (Aliases: `bg`, `w`, `h`, `font-size`, `font-weight`, `font-family`, `border-radius`, `round`, `space`, `text-color`, `checked`, `cond`, `test`.)
18. **Only real events:** `on-click on-right-click on-middle-click on-double-click on-press on-release on-enter on-leave on-scroll on-drag on-drop on-key on-change on-submit on-dismiss on-start on-resize`.
19. **Only real style pseudo-states:** `:hover :pressed :focus :disabled :dropping`.
20. **Only real motion curves:** `linear ease ease-in ease-out ease-in-out emphasized emphasized-in emphasized-out standard spring bouncy curve(a, b, c, d)`.
21. **Only real `enter`/`exit` transitions:** `fade slide-up slide-down slide-left slide-right pop slide scale none`.
22. **Only real `shape` values:** `none cookie cookie9 cookie7 cookie6 cookie4 flower clover pentagon hexagon squircle`.
23. **Only real `shadow` values:** `none control card popup window`.

---

## From zero: base usage examples

### 1. Minimal app (Hello + counter)
```qid hello.qid
app Hello {
    state count = 0

    <window title="Hello" width={360} height={220} background={surface} color={on-surface}>
        <col place="center" align="center" gap={12}>
            <text size={24} weight="bold">Count: {count}</text>
            <button class="btn" on-click={ count += 1 }>
                <icon name="add" size={18} />
                <text>Add one</text>
            </button>
        </col>
    </window>
}

style btn {
    padding: 8 18; gap: 6; radius: full; background: primary; color: on-primary
    :hover { opacity: 0.9 }
    :pressed { scale: 0.96 }
}
```

### 2. Variables, derived values (`let`), and types
```qid
app TypesDemo {
    state count = 3              // mutable number
    state price = 12.5           // float
    state label = "Apples"       // string (supports "{count} {label}")
    state active = true          // bool
    state empty = nil            // nothing (alias: null)
    state items = [1, 2, 3]      // list (value type)
    state user = { name: "Ada", role: "admin" } // record (value type)
    let total = count * price    // reactive derived value (read-only!)

    <window title="Types" width={360} height={180} background={surface} color={on-surface}>
        <col padding={20} gap={8}>
            <text weight="semibold">{count} × {label}</text>
            <text color={on-surface-variant}>Total: {total} ({user?.name ?? "Guest"})</text>
        </col>
    </window>
}
```

### 3. `if / else if / else`, ternary `? :`, and null safety (`??`, `?.`)
```qid
fn grade(score) {
    if score >= 90 { return "A" }
    else if score >= 75 { return "B" }
    else if score >= 50 { return "C" }
    else { return "F" }
}

fn greeting(user) {
    let name = user?.name ?? "Guest"
    return user?.admin ? "Welcome back, admin {name}" : "Hello, {name}"
}
```

### 4. Switch / case in `.qid` (3 idiomatic patterns — NO `switch` keyword!)
```qid
// Pattern A: record lookup table (value dispatch + ?? default)
fn status-color(status) {
    let map = { ok: "green", warn: "amber", err: "red" }
    return map[status] ?? "gray"
}

// Pattern B: function dispatch table
fn apply-op(op, a, b) {
    let ops = {
        add: (x, y) => x + y,
        sub: (x, y) => x - y,
        mul: (x, y) => x * y
    }
    let fallback = (x, y) => x
    return (ops[op] ?? fallback)(a, b)
}

// Pattern C: else if chain (best for ranges or multi-line statements)
fn handle-key(k, n) {
    if k == "up" { return n + 1 }
    else if k == "down" { return n - 1 }
    else if k == "reset" { return 0 }
    else { return n }
}
```

### 5. Loops: `for`, `for item, i`, `range()`, `while`, `break`, `continue`
```qid
fn loop-examples() {
    let sum = 0
    for x in [10, 20, 30] { sum += x }        // 60

    let indexed = []
    for x, i in ["a", "b", "c"] {
        indexed.push("{i}:{x}")               // ["0:a", "1:b", "2:c"]
    }

    let zero-to-four = range(5)               // [0, 1, 2, 3, 4] (exclusive)
    let one-to-five = range(1, 5)             // [1, 2, 3, 4, 5] (inclusive!)

    let n = 1
    while n < 100 { n *= 2 }                  // 128

    let first-big = nil
    for v in [2, 0, 5, 12, 3] {
        if v == 0 { continue }                // skip 0
        if v >= 10 { first-big = v; break }   // stop early at 12
    }
    return first-big
}
```

### 6. Logical tags inside UI: `<if>`, `<else-if>`, `<else>`, `<each>`, `<slot />`
```qid logical.qid
app LogicalDemo {
    state tab = "list"
    state items = [{ id: 1, name: "One" }, { id: 2, name: "Two" }]

    <window title="Logical tags" width={400} height={240} background={surface} color={on-surface}>
        <col padding={16} gap={12}>
            <row gap={8}>
                <button on-click={ tab = "list" }><text>List</text></button>
                <button on-click={ tab = "empty" }><text>Empty</text></button>
            </row>
            <if when={tab == "list"}>
                <col gap={6}>
                    <each item, i in items key={item.id}>
                        <Card title="#{i + 1}"><text>{item.name}</text></Card>
                    </each>
                </col>
            </if>
            <else-if when={tab == "empty"}>
                <text color={on-surface-variant}>Nothing to show.</text>
            </else-if>
            <else>
                <text>Fallback branch</text>
            </else>
        </col>
    </window>
}

component Card(title) {
    <row padding={10} gap={10} radius={10} background={surface-low} align="center">
        <text weight="semibold">{title}</text>
        <slot />
    </row>
}
```

### 7. Functions, lambdas, recursion, and list pipelines
```qid
fn fact(n) {
    if n <= 1 { return 1 }
    return n * fact(n - 1)
}

fn adult-names(people, min-age = 18) {
    return people
        .filter(p => p.age >= min-age)
        .sort("age")
        .map(p => p.name)
        .join(", ")
}
```

### 8. Reactive timers & persistence (`watch`, `every`, `after`, `save`, `load`)
```qid reactive.qid
app ReactiveDemo {
    state ticks = 0
    state note = load("note", "")

    every 1s { ticks += 1 }
    watch note { save("note", note) }

    <window title="Reactive" width={400} height={180} background={surface} color={on-surface}>
        <col padding={18} gap={10}>
            <input bind={note} placeholder="Auto-saved note" padding="8 12" radius={10} background={surface-low} />
            <text size={12} color={on-surface-variant}>Open {ticks}s</text>
        </col>
    </window>
}
```

---

## Complete quick reference

### Top-level declarations
- `app Name { ... }` — windowed program (runs on both Quin OS desktops)
- `shell Name { ... }` — desktop shell panels for Quinland
- `component Name(a, b = default) { ... }` — reusable tag (capitalized name, exactly 1 outer tag, supports `<slot />`)
- `style name { prop: val; :hover { ... } }` — reusable style block applied via `class="name"`
- `fn name(a, b) { ... }` — helper function (inside `app`/`shell` to read/write `state`)
- `use "other.qid"` — include components, styles, and functions from same folder

### Inside `app`, `shell`, or `component`
- `state x = val` — reactive mutable state
- `let y = expr` — reactive derived value (cannot be reassigned)
- `fn f() { ... }` — function with access to local `state`
- `watch x { ... }` — runs when `x` changes
- `every 1s { ... }` — repeating timer (`ms`, `s`, `min`)
- `on start { ... }`, `on stop { ... }`, `on theme { ... }`
- `on notification { ... }`, `on shortcut("super+e") { ... }` (shell only)

### All 27 tags
- **Layout:** `row`, `col`, `box`, `grid`, `scroll`, `spacer`
- **Display:** `text`, `icon`, `image`, `progress`, `ring`, `graph`, `divider`, `corner`, `preview`
- **Controls:** `button`, `input`, `slider`, `toggle`
- **Outer shells:** `window`, `surface`, `popover`
- **Logical:** `if`, `else-if`, `else`, `each`, `slot`

### All properties (grouped)
- **Size & spacing:** `width`, `height`, `min-width`, `max-width`, `min-height`, `max-height`, `grow`, `padding` (1–4 vals), `margin` (1–4 vals), `gap`
- **Placement:** `align` (`start center end stretch`), `justify` (`start center end between around`), `place` (`top-left top top-right left center right bottom-left bottom bottom-right`), `columns`, `wrap`, `x`, `y`
- **Looks:** `background` (color or `gradient(deg, c1, c2, ...)`), `color`, `opacity` (0–1), `radius` (1–4 vals or `"full"`), `border`, `shadow` (`none control card popup window`), `shape` (`none cookie cookie9 cookie7 cookie6 cookie4 flower clover pentagon hexagon squircle`), `clip`, `scale`, `rotate`, `visible`, `cursor` (`arrow hand text grab move`), `class`
- **Typography & icons:** `size`, `weight` (`normal medium semibold bold extrabold` or 400–800), `font` (`ui mono`), `lines`, `text-align` (`start center end`), `line-height`, `tracking`, `text`, `name`, `filled`
- **Media & controls:** `src`, `fit` (`cover contain fill`), `value`, `bind`, `min`, `max`, `step`, `track`, `thickness`, `from`, `sweep`, `wave`, `values`, `placeholder`, `hint`, `password`, `autofocus`, `select` (`none all name`), `disabled`, `drag`, `scroll-to`, `window`
- **Panels & windows:** `title`, `floating`, `moves`, `open`, `edge` (`top bottom left right none`), `reserve`, `layer` (`background bottom top overlay`), `focus` (`never click take`), `glass`, `blur`, `side` (`above below left right`)
- **Motion:** `animate`, `enter`, `exit`
- **Language:** `when`, `in`, `key`, `id`
- **Aliases:** `bg`→`background`, `w`→`width`, `h`→`height`, `font-size`→`size`, `font-weight`→`weight`, `font-family`→`font`, `border-radius`/`round`→`radius`, `space`→`gap`, `text-color`→`color`, `checked`→`value`, `cond`/`test`→`when`

### Events, states, colors, motion
- **Events:** `on-click`, `on-double-click`, `on-right-click`, `on-middle-click`, `on-press`, `on-release`, `on-enter`, `on-leave`, `on-scroll`, `on-drag`, `on-drop`, `on-key`, `on-change`, `on-submit`, `on-dismiss`, `on-start`, `on-resize`
- **`event` fields:** `event.x`, `event.y`, `event.window-x`, `event.window-y`, `event.shift`, `event.ctrl`, `event.alt`, `event.typing`, `event.value`, `event.delta`, `event.key`
- **Style states:** `:hover`, `:pressed`, `:focus`, `:disabled`, `:dropping`
- **Color tokens:** `primary`, `secondary`, `tertiary`, `error` (+ `on-*` and `*-container` / `on-*-container`), `surface`, `surface-low`, `surface-mid`, `surface-high`, `surface-highest`, `on-surface`, `on-surface-variant`, `outline`, `outline-variant`, `inverse-surface`, `on-inverse-surface`. Helpers: `alpha(c, a)`, `mix(a, b, t)`, `rgb(r,g,b)`, `rgba(r,g,b,a)`, `readable(c)`, `gradient(deg, a, b, ...)`
- **Animatable:** `all`, `layout`, `x`, `y`, `width`, `height`, `opacity`, `scale`, `rotate`, `radius`, `background`, `color`, `border`, `value`
- **Curves:** `linear`, `ease`, `ease-in`, `ease-out`, `ease-in-out`, `standard`, `emphasized`, `emphasized-in`, `emphasized-out`, `spring`, `bouncy`, `curve(a, b, c, d)`
- **Enter/Exit:** `fade`, `slide-up`, `slide-down`, `slide-left`, `slide-right`, `pop`, `slide`, `scale`, `none`

### Built-in functions
- **Math:** `round`, `floor`, `ceil`, `abs`, `min`, `max`, `clamp`, `sqrt`, `sin`, `cos`, `random`, `range`, `mix`, `calc`, `number`
- **Text:** `text`, `.length`, `.upper()`, `.lower()`, `.trim()`, `.split()`, `.contains()`, `.starts-with()`, `.ends-with()`, `.index-of()`, `.replace()`, `.slice()`, `pad`, `duration`, `size`, `format`
- **List:** `.length`, `.first`, `.last`, `.push()`, `.pop()`, `.insert()`, `.remove()`, `.clear()`, `.map()`, `.filter()`, `.find()`, `.any()`, `.contains()`, `.index-of()`, `.sort()`, `.reverse()`, `.slice()`, `.sum()`, `.join()`, `search`, `a + b`
- **Record:** `r.key`, `r[k]`, `r.keys()`
- **System:** `save`, `load`, `launch`, `open`, `web-search`, `notify`, `copy`, `paste`, `arguments`, `now`, `type`, `print`, `quit`, `read-file`, `write-file`, `list-files`

---

# Full Language Reference, Lessons & Quinland Guides

## [Reference] Syntax

> What a .qid file can hold, and how values, statements and operators are written.
> Online: https://qid-lang.vercel.app/reference/syntax

## In a file

| Name | Description |
| --- | --- |
| `app Name { }` | a program with ordinary windows. Runs on both desktops |
| `shell Name { }` | a set of panels for Quinland |
| `component Name(a, b) { }` | a tag of your own. Its name begins with a capital |
| `style name { }` | a list of properties, used with `class="name"` |
| `fn name(a, b) { }` | a function |
| `use "parts.qid"` | brings in the components, styles and functions of another file in the same folder |
| `// words` | a note for yourself, up to the end of the line |

A program has one `app` or `shell`. The order does not matter.

## In an app, a shell or a component

| Name | Description |
| --- | --- |
| `state name = value` | something that changes |
| `let name = expression` | worked out from other values, and follows them |
| `fn name() { }` | a function that can change the state here |
| `watch value { }` | runs when it has changed |
| `every 1s { }` | runs again and again |
| `on start { }` | when the program begins |
| `on stop { }` | when it ends |
| `on theme { }` | when the colours have changed |
| `on notification { }` | a notification came. In a shell |
| `on shortcut("super+e") { }` | that key was pressed. In a shell |
| `<tag> ... </tag>` | what is on the screen |

## Values

| Name | Description |
| --- | --- |
| `12, 0.5` | numbers |
| `"text"` | text. `"{n} files"` puts a value in it, and `{{` is a brace |
| `true, false` | yes and no |
| `nil` | nothing (also written `null`) |
| `#1e1e24, #1e1e24cc` | colours, the second with how solid it is |
| `200ms, 1.5s, 2min` | times. They are numbers, in thousandths of a second |
| `[1, 2, 3]` | a list |
| `{ name: "Ada", age: 36 }` | a record |
| `x => x * 2` | a function without a name. `(a, b) => { ... }` for more |

Names may have dashes, so a subtraction needs spaces: `a - b`.

Lists and records are values. Giving one to a function or another name makes a copy.

## Statements

| Name | Description |
| --- | --- |
| `let x = 1` | a name for a value, inside this block |
| `x = 2,  list[0] = 2,  a.b = 2` | give a new value |
| `x += 1` | also `-=`, `*=`, `/=`, `%=`, `x++`, and `x--` |
| `if a { } else if b { } else { }` | choose between branches (see Control flow for switch/case patterns) |
| `for x in list { }` | go through a list. `for x, i in list` also gives the 0-based index |
| `while a { }` | repeat as long as `a` is true |
| `break, continue` | leave the loop, or skip to the next round |
| `return value` | return the answer of a function |
| `after 200ms { }` | run this block later, once |

A line is a statement. `;` separates several on one line. For full examples of branching, loops, recursion, and switch/case dispatch tables, see [Control flow](/reference/control-flow).

## Operators

| Name | Description |
| --- | --- |
| `+ - * / %` | arithmetic. `+` also joins texts and lists. `%` is never negative for a positive divisor |
| `== != < > <= >=` | compare. Lists and records are equal when their contents match |
| `and, or, not` | logical operators. `&&`, `\|\|` and `!` mean the same |
| `a ? b : c` | ternary: `b` when `a` is true, otherwise `c` |
| `a ?? b` | null-coalescing: `b` when `a` is `nil` |
| `a?.b` | optional chaining: `nil` when `a` is `nil`, instead of an error |
| `list[0], list[-1]` | the first, and the last. `nil` when out of bounds |

## Logical tags in the middle of markup

| Name | Description |
| --- | --- |
| `words {value} words` | interpolated text on the screen |
| `<if when={a}>` | shows what is inside when `a` is true. `<else-if when={b}>` and `<else>` can follow |
| `<each x in list key={x.id}>` | repeats once per item. `<each x, i in list>` also gives the index |
| `<slot />` | where the children passed to a component are inserted |

See [Tags & Logical Tags](/reference/nodes) for every visual and logical tag with interactive examples.

---

## [Reference] Tags and logical tags

> Every tag that can stand between < and > — layout containers, display elements, interactive controls, outer shells, and logical tags (<if>, <else-if>, <else>, <each>, <slot>).
> Online: https://qid-lang.vercel.app/reference/nodes

Every screen in `.qid` is a tree of tags between `<` and `>`. All tags accept the shared size, spacing, look, and motion [properties](/reference/properties) plus any [event](/reference/events) like `on-click`.

There are 27 built-in tags, organized into five groups below: **Layout**, **Display**, **Controls**, **Outer shells**, and **Logical tags**.

> tip: Any tag with no children can close itself with `/>`, like `<divider />` or `<icon name="home" />`. Tags you define yourself with `component Card() { ... }` start with a capital letter and are used the exact same way.

## Layout tags

These containers decide how child tags are arranged inside them.

| Name | Description |
| --- | --- |
| `row` | Places children side by side from left to right. Supports `gap`, `align`, `justify`, and `wrap` |
| `col` | Stacks children vertically from top to bottom. Supports `gap`, `align`, and `justify` |
| `box` | Layers children on top of each other (stack/overlay). Each child positions itself using `place`, `margin`, or `x`/`y` |
| `grid` | Arranges children in equal-width columns. Set `columns={3}` and `gap={12}` |
| `scroll` | A vertical column that scrolls when its content is taller than its room. Supports `gap`, `align`, `padding`, and `scroll-to` |
| `spacer` | An invisible flexible gap that pushes siblings apart inside a `row` or `col` |

- Use **`row`** for toolbars, headers, badges, button groups, and horizontal forms. Add `wrap` when items should flow onto the next line instead of overflowing.
- Use **`col`** for pages, cards, sidebars, and vertical forms.
- Use **`box`** whenever two elements overlap: a badge on an icon, text centered over an image, a number inside a `<ring>`, or floating buttons anchored with `place="bottom-right"`.
- Use **`grid`** for dashboards, galleries, icon grids, and calculators. Children automatically wrap to the next row every `columns` items.
- Use **`scroll`** around long lists or articles. Give it a height (or `grow={1}`) inside a `col` with `height="fill"` so it knows where to clip and scroll.
- Use **`spacer`** instead of manual margins when you want one item pinned to the left and another pinned to the right.

```qid layout-tags.qid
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

```qid scroll-tag.qid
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

| Name | Description |
| --- | --- |
| `text` | Words on screen. Supports `size`, `weight`, `font`, `lines`, `text-align`, `line-height`, `tracking`, and `text` attribute |
| `icon` | Material Symbols vector icon. Set `name`, optional `filled`, `size`, and `color`. See [Icons](/reference/icons) |
| `image` | Bitmap image from a local file (`src="photo.png"`) or a desktop image source (`music.picture`). Set `fit` to `cover`, `contain`, or `fill` |
| `progress` | Linear progress bar between `min` and `max` showing `value`. Supports `track` color and `wave={3}` for a wavy fill |
| `ring` | Circular progress gauge. Supports `value`, `min`, `max`, `thickness`, `track`, `from`, and `sweep` (degrees) |
| `graph` | Line chart drawn across a list of numbers in `values`. Supports `min`, `max`, and `color` |
| `divider` | A thin horizontal (or vertical inside a `row`) separator line. Style with `color` or `background` |
| `corner` | An inverted rounded corner cutout: `<corner place="top-left" size={24} color={surface} />` for shell chrome |
| `preview` | A live thumbnail of another desktop window: `<preview window={w.id} />`. Used inside Quinland shells |

- **`text`** can read its words either between the tags (`<text>Hello {name}</text>`) or from `text={label}`. Set `lines={1}` to truncate overflow with an ellipsis.
- **`icon`** uses dash-case names from the 3,967-icon Material Symbols font (for example `"volume-up"` or `"arrow-forward"`).
- **`ring`** defaults to a full 360° circle; pass `from={135}` and `sweep={270}` for a speedometer-style open arc!
- **`graph`** takes any list of numbers (`values={[10, 42, 28, 70, 55]}`), ideal for CPU monitors, audio waveforms, and stock charts.

```qid display-tags.qid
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

| Name | Description |
| --- | --- |
| `button` | Clickable container that also responds to Enter when focused. Holds any children (text, icons, rows, cards) |
| `input` | Single-line text field. Supports `bind` or `value`, `placeholder`/`hint`, `password`, `autofocus`, `select` (`none`, `all`, `name`), `on-change`, `on-submit` |
| `slider` | Numeric range drag control. Supports `bind` or `value`, `min`, `max`, `step`, `track`, `disabled`, and `on-change` |
| `toggle` | Boolean on/off switch. Supports `bind` or `value`, `disabled`, and `on-change` |

> note: `bind={stateVar}` creates a two-way link on `input`, `slider`, and `toggle` — user edits immediately update your state, and code updates to that state immediately move the control. Use `value={expr}` + `on-change={ ... }` instead when you want to validate or transform the value first.

```qid control-tags.qid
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

| Name | Description |
| --- | --- |
| `window` | Standard application window. Takes `title`, `width`, `height`. Inside a `shell`, also supports `open` and `floating` |
| `surface` | Desktop panel/overlay in a `shell`. Takes `edge` (`top`, `bottom`, `left`, `right`, `none`), `reserve`, `margin`, `layer` (`background`, `bottom`, `top`, `overlay`), `open`, `focus` (`never`, `click`, `take`), `glass`, `blur` |
| `popover` | Floating panel anchored to the tag it lives inside. Takes `open` and `side` (`above`, `below`, `left`, `right`), plus `on-dismiss` |

- Inside an **`app`**, wrap your UI in `<window title="..." width={...} height={...}>`.
- Inside a **`shell`** (Quinland), use `<surface>` for top bars, docks, wallpapers, notification centers, and overlays.
- **`popover`** stays attached to its parent tag and automatically closes on Escape or outside click when you wire `on-dismiss={ menu = false }`.

```qid popover-tag.qid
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

| Name | Description |
| --- | --- |
| `if` | Renders its children only when `when={condition}` is true. (`cond` and `test` also work as aliases for `when`) |
| `else-if` | Must immediately follow `<if>` or another `<else-if>`. Renders when all earlier branches were false and its own `when={...}` is true |
| `else` | Must immediately follow `<if>` or `<else-if>`. Takes no condition and renders when every earlier branch was false |
| `each` | Loops over a list: `<each item in list key={item.id}>`. Add a second name for the 0-based index: `<each item, i in list>` |
| `slot` | Placeholder inside a `component` where the caller's child tags are inserted |

### Conditional rendering: `<if>`, `<else-if>`, `<else>`

Use `<if>`, `<else-if>`, and `<else>` as **sibling tags** inside the same parent. You can put one or several children inside each branch, and you can combine them with `enter` / `exit` motion on the children inside.

> careful: `<else-if>` and `<else>` must come immediately after `<if>` (or another `<else-if>`) with no other tags between them. Also, a `component` must have exactly one outer tag — wrap `<if>` inside a `<box>` or `<col>` if a component needs to toggle its root content.

```qid logical-if.qid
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

```qid logical-each.qid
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

```qid logical-slot.qid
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

---

## [Reference] Properties

> Every design, layout, spacing, border, shadow, typography, control, panel and motion property a tag or style can have — with live playgrounds.
> Online: https://qid-lang.vercel.app/reference/properties

Words go in quotes and expressions go in braces: `align="center"`, `gap={8}`, `background={surface-low}`. Boolean properties can stand alone as flags: `glass`, `filled`, `clip`, `wrap`, `disabled`, `password`, `autofocus`.

> tip: Any property can be written directly on a tag OR inside a reusable `style name { ... }` block with `:hover`, `:pressed`, `:focus`, `:disabled`, and `:dropping` states. Inline properties on a tag always override styles.

## Size and spacing

| Name | Description |
| --- | --- |
| `width, height` | Fixed pixels (`120`), percentage (`"50%"`), `"fill"` (match parent), or `"auto"` (fit content — the default) |
| `min-width, max-width` | Minimum and maximum width bounds (`px`, `"%"`, `"fill"`, or `"auto"`) |
| `min-height, max-height` | Minimum and maximum height bounds (`px`, `"%"`, `"fill"`, or `"auto"`) |
| `grow` | Flex share of remaining space inside a `row` or `col`. `grow={1}` fills leftover space; `grow={2}` takes twice as much as `grow={1}`. Boolean `grow` means `1` |
| `padding` | Inner space between a tag's edge and its children. 1 to 4 numbers: `all`, `vertical horizontal`, `top horizontal bottom`, or `top right bottom left` |
| `margin` | Outer space around a tag, using the same 1-to-4 number order as `padding` |
| `gap` | Space between neighboring children inside a `row`, `col`, `grid`, or `scroll` |

Multi-value box shorthand works the same way for `padding`, `margin`, and `radius`:
- **1 value**: `padding={16}` → 16 on all four sides
- **2 values**: `padding="8 16"` → 8 top/bottom, 16 left/right
- **3 values**: `padding="8 16 12"` → 8 top, 16 left/right, 12 bottom
- **4 values**: `padding="6 12 18 24"` → top, right, bottom, left (clockwise)

```qid box-spacing.qid
app BoxSpacing {
    state pad = 16
    state rad = 14
    state bw = 2
    state sh = "card"

    <window title="Box model and surface design" width={650} height={300} background={surface} color={on-surface}>
        <row width="fill" height="fill" padding={20} gap={22} align="center">
            <box width={220} height={220} radius={14} background={surface-low} padding={18}>
                <box width="fill" height="fill" padding={pad} radius={rad} shadow={sh} border={bw > 0 ? "{floor(bw)} primary" : "0 transparent"} background={surface-high} animate="radius 180ms emphasized, layout 150ms">
                    <box width="fill" height="fill" radius={max(rad - 6, 4)} background={primary-container}>
                        <text place="center" size={12} color={on-primary-container} weight="semibold">padding {floor(pad)}px</text>
                    </box>
                </box>
            </box>
            <col grow={1} gap={12}>
                <row width="fill" gap={10} align="center"><text width={64} size={12} color={on-surface-variant}>padding</text><slider bind={pad} min={0} max={40} step={2} grow={1} /><text width={34} font="mono" size={12}>{floor(pad)}</text></row>
                <row width="fill" gap={10} align="center"><text width={64} size={12} color={on-surface-variant}>radius</text><slider bind={rad} min={0} max={48} step={2} grow={1} /><text width={34} font="mono" size={12}>{floor(rad)}</text></row>
                <row width="fill" gap={10} align="center"><text width={64} size={12} color={on-surface-variant}>border</text><slider bind={bw} min={0} max={8} step={1} grow={1} /><text width={34} font="mono" size={12}>{floor(bw)}px</text></row>
                <row width="fill" gap={5} align="center">
                    <text width={64} size={12} color={on-surface-variant}>shadow</text>
                    <each s in ["none", "control", "card", "popup", "window"] key={s}>
                        <button class={sh == s ? "opt active" : "opt"} on-click={ sh = s }><text size={11}>{s}</text></button>
                    </each>
                </row>
            </col>
        </row>
    </window>
}
style opt { padding: 4 9; radius: full; background: surface-high }
style active { background: primary; color: on-primary }
```

## Alignment and placement

| Name | Description |
| --- | --- |
| `align` | Cross-axis alignment inside `row` or `col`: `start`, `center`, `end`, `stretch` |
| `justify` | Main-axis distribution inside `row` or `col`: `start`, `center`, `end`, `between`, `around` |
| `place` | Anchor position inside a `box` (9-point grid): `top-left`, `top`, `top-right`, `left`, `center`, `right`, `bottom-left`, `bottom`, `bottom-right` |
| `columns` | Number of equal-width columns inside a `grid` |
| `wrap` | Boolean on `row`. Lets items wrap onto new lines when a row fills up |
| `x, y` | Visual offset in pixels from the tag's laid-out position, without pushing siblings around |

- Remember the axis rule: inside a **`row`**, `justify` moves left↔right and `align` moves top↕bottom. Inside a **`col`**, `justify` moves top↕bottom and `align` moves left↔right.
- Use **`place`** only for children inside a `<box>` (or directly positioned inside a window/surface).
- Use **`x` / `y`** for nudges, floating badges, drag interactions, and animated offsets (`animate="x 250ms spring, y 250ms spring"`).

```qid align-place.qid
app AlignPlace {
    state pos = "center"
    state just = "between"

    <window title="Alignment and placement" width={620} height={290} background={surface} color={on-surface}>
        <col width="fill" height="fill" padding={18} gap={12}>
            <row width="fill" grow={1} gap={14}>
                <box width={220} height="fill" radius={12} background={surface-low} padding={10}>
                    <box place={pos} width={74} height={38} radius={10} background={primary} animate="layout 220ms emphasized">
                        <text place="center" size={11} color={on-primary} weight="semibold">{pos}</text>
                    </box>
                </box>
                <col grow={1} height="fill" gap={8}>
                    <row width="fill" grow={1} padding={12} radius={12} background={surface-low} align="center" justify={just}>
                        <each n in [1, 2, 3] key={n}>
                            <box width={46} height={46} radius={10} background={tertiary-container} animate="layout 220ms emphasized">
                                <text place="center" color={on-tertiary-container} weight="bold">{n}</text>
                            </box>
                        </each>
                    </row>
                    <row gap={6} wrap>
                        <each j in ["start", "center", "end", "between", "around"] key={j}>
                            <button class={just == j ? "pill active" : "pill"} on-click={ just = j }><text size={11}>{j}</text></button>
                        </each>
                    </row>
                </col>
            </row>
            <row gap={5} wrap>
                <each p in ["top-left", "top", "top-right", "left", "center", "right", "bottom-left", "bottom", "bottom-right"] key={p}>
                    <button class={pos == p ? "pill active" : "pill"} on-click={ pos = p }><text size={11}>{p}</text></button>
                </each>
            </row>
        </col>
    </window>
}
style pill { padding: 4 10; radius: full; background: surface-high; :hover { background: surface-highest } }
style active { background: primary; color: on-primary; :hover { background: primary } }
```

## Surface looks and transforms

| Name | Description |
| --- | --- |
| `background` | Solid color token (`surface-low`), hex (`#1e1e24`), `rgba(...)`, or `gradient(angle, c1, c2, ...)` (up to 4 color stops; default angle 90°) |
| `color` | Text and icon color, inherited by child tags unless overridden |
| `opacity` | Transparency from `0` (invisible) to `1` (fully solid). Values outside `0..1` are clamped |
| `radius` | Corner rounding in pixels (1 to 4 values, clockwise from top-left) or `"full"` for pills and circles |
| `border` | 1px outline with `border={outline}`, width + color with `border="2 outline"`, or dynamic string `border={on ? "2 primary" : "1 outline"}` |
| `shadow` | Drop shadow preset: `none`, `control`, `card`, `popup`, `window` |
| `shape` | Expressive clip mask: `none`, `cookie`, `cookie9`, `cookie7`, `cookie6`, `cookie4`, `flower`, `clover`, `pentagon`, `hexagon`, `squircle` |
| `clip` | Boolean. Clips any child content that sticks out past the tag's rounded rect or border |
| `scale` | Uniform scale multiplier around the center (`1` = normal size, `0.96` = subtle press feedback) |
| `rotate` | Rotation in degrees around the center of the tag |
| `visible` | Boolean. `{false}` hides the tag completely and removes it from layout space |
| `cursor` | Pointer cursor on hover: `arrow`, `hand`, `text`, `grab`, `move` |
| `class` | Space-separated style names: `class="btn primary"` (later style wins; inline props win over all) |

> note: `opacity={0}` keeps a tag's layout box reserved (useful for fade transitions), while `visible={false}` collapses its space to zero.

```qid looks-transform.qid
app LooksDemo {
    state op = 1.0
    state sc = 1.0
    state rot = 0
    state clipped = true

    <window title="Looks, gradients and transforms" width={620} height={270} background={surface} color={on-surface}>
        <row width="fill" height="fill" padding={20} gap={24} align="center">
            <box width={220} height={200} radius={18} background={surface-low} clip={clipped} border={outline-variant}>
                <box place="center" width={140} height={92} radius={20} opacity={op} scale={sc} rotate={rot}
                     background={gradient(135, primary, tertiary)} shadow="popup" animate="rotate 180ms emphasized, scale 150ms spring">
                    <text place="center" color={on-primary} weight="semibold" size={14}>Gradient</text>
                </box>
                <box x={150} y={142} width={94} height={94} radius="full" background={alpha(secondary, 0.45)} />
            </box>
            <col grow={1} gap={12}>
                <row width="fill" gap={10} align="center"><text width={68} size={12} color={on-surface-variant}>opacity</text><slider bind={op} min={0.1} max={1} step={0.05} grow={1} /><text width={40} font="mono" size={12}>{round(op * 100)}%</text></row>
                <row width="fill" gap={10} align="center"><text width={68} size={12} color={on-surface-variant}>scale</text><slider bind={sc} min={0.5} max={1.4} step={0.05} grow={1} /><text width={40} font="mono" size={12}>{round(sc * 100)}%</text></row>
                <row width="fill" gap={10} align="center"><text width={68} size={12} color={on-surface-variant}>rotate</text><slider bind={rot} min={-45} max={45} step={5} grow={1} /><text width={40} font="mono" size={12}>{floor(rot)}°</text></row>
                <row gap={10} align="center">
                    <toggle bind={clipped} />
                    <text size={13}>clip corner circle</text>
                </row>
            </col>
        </row>
    </window>
}
```

### Expressive shapes

The `shape` property works on boxes, buttons, and images — great for avatars, album covers, badges, and dock icons.

```qid shapes.qid
app Shapes {
    <window title="Shapes" width={620} height={250} background={surface} color={on-surface}>
        <grid place="center" columns={5} gap={16}>
            <each s, i in ["cookie", "cookie9", "cookie7", "cookie6", "cookie4", "flower", "clover", "pentagon", "hexagon", "squircle"] key={s}>
                <col align="center" gap={6}>
                    <box width={64} height={64} shape={s} background={i % 2 == 0 ? primary-container : tertiary-container} />
                    <text size={12}>{s}</text>
                </col>
            </each>
        </grid>
    </window>
}
```

## Typography and icons

| Name | Description |
| --- | --- |
| `size` | Font or icon size in pixels (`size={14}`) |
| `weight` | Named weight (`normal` = 400, `medium` = 500, `semibold` = 600, `bold` = 700, `extrabold` = 800) or numeric weight (`weight={600}`) |
| `font` | Font family: `ui` (proportional default) or `mono` (fixed-width, ideal for code, counters, and tables) |
| `lines` | Maximum visible lines on `<text>`. Overflow ends in an ellipsis (`...`) |
| `text-align` | Horizontal alignment of multi-line text: `start`, `center`, `end` |
| `line-height` | Height of each text line in pixels |
| `tracking` | Extra letter spacing in pixels |
| `text` | Text string passed as an attribute instead of between `<text>...</text>` |
| `name` | Material Symbols icon name (for `<icon />`), using dash-case like `"settings"` or `"volume-up"` |
| `filled` | Boolean flag on `<icon />` to draw the solid filled glyph variant |

```qid typography.qid
app TypographyDemo {
    state sz = 20
    state wt = "semibold"
    state mono = false
    state tr = 0

    <window title="Typography" width={580} height={270} background={surface} color={on-surface}>
        <col width="fill" height="fill" padding={22} gap={14}>
            <box width="fill" grow={1} padding={16} radius={12} background={surface-low}>
                <text place="center" text-align="center" size={sz} weight={wt} font={mono ? "mono" : "ui"} tracking={tr} lines={2}>Design every detail in .qid</text>
            </box>
            <row width="fill" gap={12} align="center">
                <text width={64} size={12} color={on-surface-variant}>size</text>
                <slider bind={sz} min={12} max={36} step={1} grow={1} />
                <text width={36} font="mono" size={12}>{floor(sz)}</text>
            </row>
            <row width="fill" gap={12} align="center">
                <text width={64} size={12} color={on-surface-variant}>tracking</text>
                <slider bind={tr} min={0} max={8} step={1} grow={1} />
                <text width={36} font="mono" size={12}>{floor(tr)}</text>
            </row>
            <row gap={6} wrap align="center">
                <each w in ["normal", "medium", "semibold", "bold", "extrabold"] key={w}>
                    <button class={wt == w ? "pill active" : "pill"} on-click={ wt = w }><text size={11}>{w}</text></button>
                </each>
                <spacer />
                <toggle bind={mono} />
                <text size={12}>mono</text>
            </row>
        </col>
    </window>
}
style pill { padding: 4 10; radius: full; background: surface-high }
style active { background: primary; color: on-primary }
```

## Media and controls

| Name | Description |
| --- | --- |
| `src` | File path next to the program, or a system image source (like `music.picture`) |
| `fit` | How an `<image>` fills its box: `cover` (fill & crop), `contain` (fit inside), `fill` (stretch) |
| `value` | Current value displayed by `input`, `slider`, `toggle`, `progress`, or `ring` |
| `bind` | Two-way binding between a state variable and `input`, `slider`, or `toggle` |
| `min, max, step` | Range limits and snap step for `slider`, `progress`, `ring`, and `graph` |
| `track` | Unfilled background track color on `slider`, `progress`, or `ring` |
| `thickness` | Stroke thickness in pixels on `<ring>` |
| `from, sweep` | Start angle and arc length in degrees on `<ring>` (e.g. `from={135} sweep={270}`) |
| `wave` | Wave amplitude in pixels on `<progress>` (`wave={3}` for an animated wave bar) |
| `values` | List of numeric samples plotted by `<graph>` |
| `placeholder, hint` | Placeholder text shown inside an empty `<input>` |
| `password` | Boolean on `<input>` that masks typed characters with dots |
| `autofocus` | Boolean on `<input>` that focuses the field immediately when it appears |
| `select` | Auto-selection mode when an `<input>` focuses: `none`, `all`, or `name` (excludes file extension) |
| `disabled` | Boolean that grays out a control and blocks interaction |
| `drag` | Marks a tag as draggable and sets the payload received as `event.value` in `on-drop` |
| `scroll-to` | On `<scroll>`: `{y}` puts that offset at the top; `{[top, bottom]}` scrolls just enough to reveal the range |
| `window` | Window ID passed to `<preview window={w.id} />` in a Quinland shell |

## Panels, windows and glass

| Name | Description |
| --- | --- |
| `title` | Window title text on `<window>` |
| `floating` | Boolean on a `<window>` inside a `shell` to float above tiled windows |
| `moves` | Boolean marking a tag (like a custom titlebar) that drags its window when held |
| `open` | Boolean showing or hiding a `<surface>`, `<popover>`, or shell `<window>` |
| `edge` | Screen edge where a `<surface>` docks: `top`, `bottom`, `left`, `right`, or `none` (centered/floating) |
| `reserve` | Space in pixels kept clear for a docked `<surface>` so tiled windows never slide underneath it |
| `layer` | Stacking plane for a `<surface>`: `background`, `bottom`, `top`, or `overlay` |
| `focus` | Keyboard focus rule for a `<surface>`: `never`, `click`, or `take` |
| `glass` | Boolean that blurs what sits behind a `<surface>` or frosted panel |
| `blur` | Blur radius strength used with `glass` |
| `side` | Anchor direction for a `<popover>`: `above`, `below`, `left`, `right` |

## Motion properties

| Name | Description |
| --- | --- |
| `animate` | Transitions properties when they change: `"width 400ms spring, background 200ms"` |
| `enter` | Entrance animation when a tag or surface appears: `"fade 200ms, slide-up 250ms emphasized"` |
| `exit` | Exit animation when a tag or surface disappears: `"fade 150ms, scale 150ms"` |

See [Motion](/reference/motion) for every animatable property, curve preset, delay syntax, and interactive spring demos.

## Language attributes

| Name | Description |
| --- | --- |
| `when` | Condition expression for `<if>` and `<else-if>` (`cond` and `test` are accepted aliases) |
| `in` | List expression iterated by `<each x in list>` |
| `key` | Unique identity expression on `<each>` so animations and focus track the right item when lists change |
| `id` | Optional identifier name on a tag |

## Property aliases

These shorthand spellings resolve directly to their canonical names in the compiler:

| Name | Description |
| --- | --- |
| `bg` | Same as `background` |
| `w, h` | Same as `width` and `height` |
| `font-size` | Same as `size` |
| `font-weight` | Same as `weight` |
| `font-family` | Same as `font` |
| `border-radius, round` | Same as `radius` |
| `space` | Same as `gap` |
| `text-color` | Same as `color` |
| `checked` | Same as `value` (useful on `toggle`) |
| `cond, test` | Same as `when` (on `<if>` and `<else-if>`) |

---

## [Reference] Control flow

> Complete guide to programming logic in .qid — if / else if / else, switch-case patterns, ternary, null-coalescing, for and while loops, break, continue, recursion, and list pipelines.
> Online: https://qid-lang.vercel.app/reference/control-flow

`.qid` combines declarative UI tags with a real programming language for logic, state updates, and algorithms. Every example on this page is checked and run by the real `.qid` engine.

## Choosing: `if`, `else if`, `else`

Inside functions, events, `watch`, `every`, and `on` blocks, use `if`, `else if`, and `else`. Parentheses around the condition are optional.

```qid
fn classify(temp) {
    if temp <= 0 {
        return "Freezing"
    } else if temp < 18 {
        return "Cool"
    } else if temp < 28 {
        return "Comfortable"
    } else {
        return "Hot"
    }
}
```

You can combine conditions with `and` / `&&`, `or` / `||`, and `not` / `!`:

```qid
fn can-publish(user, ready) {
    if user != nil and (user.admin or ready) {
        return true
    }
    return false
}
```

For switching **UI elements** instead of values, use the sibling logical tags `<if when={...}>`, `<else-if when={...}>`, and `<else>` — see [Logical tags](/reference/nodes#logical-tags).

## Switch / case in `.qid`

> note: `.qid` does **not** have a `switch` or `case` keyword. Instead, it gives you three cleaner patterns that cover every switch/case use case — and every one of them works inside expressions, functions, and live UI bindings.

### Pattern 1: `else if` chain (best for ranges and multi-step actions)

Use `else if` whenever a branch checks ranges (`>=`), multiple conditions, or runs several statements:

```qid
fn handle-key(k, count) {
    if k == "up" or k == "k" {
        return count + 1
    } else if k == "down" or k == "j" {
        return count - 1
    } else if k == "reset" or k == "r" {
        return 0
    } else {
        return count
    }
}
```

### Pattern 2: Record lookup table (closest to `switch` on values)

When mapping a fixed value (string key, status code, mode name) to a result, a **record literal indexed by `[key]`** with `??` for the `default` branch is concise, fast, and readable:

```qid
fn status-label(code) {
    let labels = {
        ok: "All systems normal",
        warn: "Check disk space",
        err: "Build failed",
        idle: "Waiting for input"
    }
    return labels[code] ?? "Unknown status"
}
```

You can store **records or functions** inside the lookup table too — effectively a full `switch` dispatch table with a `default` fallback:

```qid switch-patterns.qid
app SwitchPatterns {
    state mode = "add"
    state a = 12
    state b = 4

    let ops = {
        add: (x, y) => x + y,
        sub: (x, y) => x - y,
        mul: (x, y) => x * y,
        div: (x, y) => y == 0 ? 0 : round(x / y * 100) / 100
    }
    let titles = {
        add: "Addition",
        sub: "Subtraction",
        mul: "Multiplication",
        div: "Division"
    }
    let symbols = { add: "+", sub: "-", mul: "×", div: "÷" }

    let fallback = (x, y) => x
    let result = (ops[mode] ?? fallback)(a, b)
    let title = titles[mode] ?? "Unknown"
    let sym = symbols[mode] ?? "?"

    <window title="Switch / case patterns" width={540} height={270} background={surface} color={on-surface}>
        <col width="fill" height="fill" padding={22} gap={14}>
            <row gap={8} align="center">
                <each m in ["add", "sub", "mul", "div", "other"] key={m}>
                    <button class={mode == m ? "pill active" : "pill"} on-click={ mode = m }>
                        <text size={12}>{m}</text>
                    </button>
                </each>
            </row>
            <box width="fill" grow={1} radius={14} background={surface-low} padding={18}>
                <col place="center" align="center" gap={6}>
                    <text size={13} color={on-surface-variant}>{title}</text>
                    <text size={32} weight="bold" font="mono">{a} {sym} {b} = {result}</text>
                    <text size={11} color={on-surface-variant}>Try "other" to see the ?? default branch</text>
                </col>
            </box>
            <row width="fill" gap={12} align="center">
                <text size={12} width={30}>a={floor(a)}</text>
                <slider bind={a} min={0} max={20} step={1} grow={1} />
                <text size={12} width={30}>b={floor(b)}</text>
                <slider bind={b} min={0} max={20} step={1} grow={1} />
            </row>
        </col>
    </window>
}
style pill { padding: 6 14; radius: full; background: surface-high; :hover { background: surface-highest } }
style active { background: primary; color: on-primary; :hover { background: primary } }
```

### Pattern 3: Chained ternary `? :` (best for inline tag attributes)

Use `? :` right inside a property value such as `color`, `class`, or `text`:

```qid
fn badge-tone(level) {
    return level == "error" ? "danger"
        : level == "warn" ? "caution"
        : level == "ok" ? "success"
        : "neutral"
}
```

## Null safety: `??` and `?.`

`.qid` uses `nil` to represent "nothing / missing". Two operators make handling `nil` safe without deep `if` nesting:

| Name | Description |
| --- | --- |
| `a ?? b` | Null-coalescing: evaluates to `b` when `a` is `nil`, otherwise `a` |
| `a?.field` | Safe field access: evaluates to `nil` when `a` is `nil` instead of raising an error |

```qid
fn user-city(user) {
    return user?.address?.city ?? "Unknown city"
}
```

## `for` loops and `range()`

Loop through any list with `for item in list { ... }`, or capture both the value and its 0-based index with `for item, i in list { ... }`. Parentheses around the header (`for (x in list)`) are allowed too.

| Name | Description |
| --- | --- |
| `for x in list { }` | Visits every item in `list` |
| `for x, i in list { }` | Visits every item along with its 0-based index `i` |
| `range(n)` | Builds `[0, 1, ..., n - 1]` (exclusive end) |
| `range(a, b)` | Builds `[a, a + 1, ..., b]` (both `a` and `b` are included!) |

> careful: `range(5)` has **5 items** (`[0, 1, 2, 3, 4]`), whereas `range(1, 5)` includes both endpoints (`[1, 2, 3, 4, 5]`). Double-check which form you need when indexing a list!

```qid
fn sum-even(nums) {
    let total = 0
    for n, i in nums {
        if i % 2 == 0 { total += n }
    }
    return total
}

fn countdown(start) {
    return range(1, start).reverse()
}
```

## `while` loops, `break`, and `continue`

Use `while` when you don't know ahead of time how many steps you need. Use `break` to exit a loop early, and `continue` to skip straight to the next iteration.

```qid
fn first-multiple(limit, step) {
    let n = step
    while n < limit {
        n += step
    }
    return n
}

fn first-positive(list) {
    for x in list {
        if x == nil or x == 0 { continue }
        if x > 0 { return x }
    }
    return nil
}

fn count-until-stop(items) {
    let seen = 0
    for item in items {
        if item == "STOP" { break }
        seen += 1
    }
    return seen
}
```

```qid loops-demo.qid
app LoopsDemo {
    state n = 7
    state mode = "collatz"

    fn collatz(start) {
        let cur = max(1, floor(start))
        let seq = [cur]
        while cur > 1 and seq.length < 40 {
            if cur % 2 == 0 { cur = cur / 2 }
            else { cur = cur * 3 + 1 }
            seq.push(cur)
        }
        return seq
    }

    fn fib(count) {
        let seq = []
        let a = 0
        let b = 1
        for i in range(max(1, floor(count))) {
            seq.push(a)
            let next = a + b
            a = b
            b = next
        }
        return seq
    }

    fn primes(limit) {
        let out = []
        for x in range(2, max(2, floor(limit))) {
            let prime = true
            for d in range(2, floor(sqrt(x))) {
                if d < 2 { continue }
                if x % d == 0 { prime = false; break }
            }
            if prime { out.push(x) }
        }
        return out
    }

    let values = mode == "collatz" ? collatz(n) : mode == "fib" ? fib(n) : primes(n * 4)

    <window title="Loops in action" width={580} height={310} background={surface} color={on-surface}>
        <col width="fill" height="fill" padding={20} gap={14}>
            <row gap={8} align="center">
                <each m in ["collatz", "fib", "primes"] key={m}>
                    <button class={mode == m ? "pill active" : "pill"} on-click={ mode = m }><text size={12}>{m}</text></button>
                </each>
                <spacer />
                <text size={12} color={on-surface-variant}>{values.length} items</text>
            </row>
            <row width="fill" gap={10} align="center">
                <text width={70} size={12}>n = {floor(n)}</text>
                <slider bind={n} min={2} max={18} step={1} grow={1} />
            </row>
            <graph values={values} width="fill" grow={1} />
            <text font="mono" size={12} color={on-surface-variant} lines={2}>{values.join(", ")}</text>
        </col>
    </window>
}
style pill { padding: 5 12; radius: full; background: surface-high; :hover { background: surface-highest } }
style active { background: primary; color: on-primary; :hover { background: primary } }
```

## Nested loops & 2D grids

Nested `for` loops iterate cleanly over rows and columns (like tilemaps, spreadsheets, and board games). Because lists are copied by value, building a new list row-by-row guarantees zero accidental aliasing:

```qid
fn times-table(size) {
    let rows = []
    for r in range(1, size) {
        let line = []
        for c in range(1, size) {
            line.push(r * c)
        }
        rows.push(line)
    }
    return rows
}
```

## Functions, defaults, lambdas & recursion

- Functions declared **outside** `app { }` are pure helpers; functions **inside** `app { }` can read and update `state`.
- Calling a function with fewer arguments passes `nil` for the rest, so pair parameters with `??` or `=` defaults (`fn greet(name = "there")`).
- Arrow functions (lambdas) can be single-expression (`x => x * 2`) or multi-statement blocks (`(a, b) => { return a + b }`).
- Recursion works up to **200 calls deep** — enough for tree traversals, merge sort, quicksort, and backtracking!

```qid
fn fact(n) {
    if n <= 1 { return 1 }
    return n * fact(n - 1)
}

fn format-names(people, min-age = 18) {
    return people
        .filter(p => p.age >= min-age)
        .sort("age")
        .map(p => "{p.name} ({p.age})")
        .join(", ")
}
```

## Reactive control flow: `let`, `watch`, `every`, `after`

In `.qid`, you do not manually re-render after state changes:

| Name | Description |
| --- | --- |
| `state count = 0` | Mutable variable that triggers UI updates whenever assigned |
| `let doubled = count * 2` | Derived value that automatically stays in sync (cannot be assigned directly) |
| `watch value { }` | Runs automatically whenever `value` changes. Receives previous/new context in `event` |
| `every 1s { }` | Repeats on a timer (`200ms`, `1s`, `1min` — times are milliseconds) |
| `after 400ms { }` | Runs once after a delay (valid inside events, functions, `watch`, or `on`) |

> tip: Lists and records in `.qid` are **value types** (copied on assignment or function call). If a function mutates a list parameter (`list.push(x)`), the caller's list is untouched unless you `return` the new list!

## Limits and safety

- **Recursion depth**: up to 200 frames before the engine stops cleanly with a line number.
- **Infinite loops**: long-running loops are stopped automatically with an error message naming the line so your app cannot freeze the desktop.
- **Division by zero**: evaluates to `0` instead of crashing.
- **Modulo `%`**: always non-negative for a positive divisor, so `(i - 1) % n` wraps backward around a circular buffer cleanly!
- **Negative indexing**: `list[-1]` reads the last item; out-of-range reads return `nil`.

---

## [Reference] Events

> What can happen to a tag, and what event holds when it does.
> Online: https://qid-lang.vercel.app/reference/events

An event takes code between braces: `on-click={ count += 1 }`. Inside it, `event` has what belongs to it.

## The pointer

| Name | Description |
| --- | --- |
| `on-click` | pressed and let go on the same tag |
| `on-double-click` | twice in a row |
| `on-right-click` | with the right button |
| `on-middle-click` | with the middle one |
| `on-press, on-release` | the button goes down, and comes up |
| `on-enter, on-leave` | the pointer comes over it, and goes away |
| `on-scroll` | the wheel. `event.delta` is above 0 for up |
| `on-drag` | the pointer moves while the button is held |
| `on-drop` | something with `drag` landed here. `event.value` is what it carried |

## Keys and controls

| Name | Description |
| --- | --- |
| `on-key` | a key. `event.key` is a letter, or a name such as `up`, `down`, `enter`, `escape` or `tab` |
| `on-change` | an input, slider or toggle was changed. `event.value` is the new value |
| `on-submit` | Enter in an input. `event.value` is the text |

## Panels and windows

| Name | Description |
| --- | --- |
| `on-dismiss` | Escape, a press elsewhere, or someone closed the window |
| `on-resize` | the window has another size. `event.width` and `event.height` |

## In event

| Name | Description |
| --- | --- |
| `event.x, event.y` | the pointer, inside the tag |
| `event.window-x, event.window-y` | the pointer, inside the window. A menu at the pointer needs these |
| `event.shift, event.ctrl, event.alt` | which keys are held |
| `event.typing` | true for a key that also goes to an input |
| `event.value` | what a control, or something that was dropped, holds |
| `event.delta` | how far the wheel went |
| `event.key` | which key |

```qid events.qid
app Events {
    state said = "Use the pointer or the keys"
    state spot = { x: 60, y: 40 }

    <window title="Events" width={600} height={300} background={surface} color={on-surface} on-key={ said = "key {event.key}" }>
        <col width="fill" height="fill" padding={16} gap={12}>
            <box width="fill" grow={1} radius={16} background={surface-low} clip
                 on-scroll={ said = "scroll {event.delta}" } on-right-click={ said = "right-click at {floor(event.x)}, {floor(event.y)}" }>
                <box x={spot.x} y={spot.y} width={90} height={60} radius={14} background={primary-container} cursor="grab" animate="x 200ms spring, y 200ms spring"
                     on-drag={ spot = { x: event.window-x - 61, y: event.window-y - 46 }; said = "drag" } on-double-click={ said = "double-click" }>
                    <text place="center" size={13}>Drag me</text>
                </box>
            </box>
            <text font="mono" size={13}>{said}</text>
        </col>
    </window>
}
```

---

## [Reference] Colours

> The names that follow the wallpaper, in light and in dark, and how to make other colours.
> Online: https://qid-lang.vercel.app/reference/colors

Use these names and your program fits every wallpaper, in light and in dark. A new wallpaper changes them smoothly.

```qid roles.qid
app Roles {
    <window title="Colours" width={700} height={430} background={surface} color={on-surface}>
        <col width="fill" height="fill" padding={18} gap={10}>
            <each g in [
                [["primary", primary, on-primary], ["primary-container", primary-container, on-primary-container]],
                [["secondary", secondary, on-secondary], ["secondary-container", secondary-container, on-secondary-container]],
                [["tertiary", tertiary, on-tertiary], ["tertiary-container", tertiary-container, on-tertiary-container]],
                [["error", error, on-error], ["error-container", error-container, on-error-container]],
                [["surface-low", surface-low, on-surface], ["surface-mid", surface-mid, on-surface], ["surface-high", surface-high, on-surface], ["surface-highest", surface-highest, on-surface]],
                [["outline", outline, surface], ["outline-variant", outline-variant, on-surface], ["inverse-surface", inverse-surface, on-inverse-surface]]
            ] key={g[0][0]}>
                <row width="fill" grow={1} gap={10}>
                    <each c in g key={c[0]}><box grow={1} height="fill" radius={12} background={c[1]}><text place="center" size={13} color={c[2]}>{c[0]}</text></box></each>
                </row>
            </each>
        </col>
    </window>
}
```

## The names

| Name | Description |
| --- | --- |
| `primary` | the main colour of the wallpaper. For what matters most |
| `secondary, tertiary` | calmer, and a different one, for the rest |
| `error` | something is wrong, or cannot be undone |
| `primary-container` | a quiet form, for chips and chosen items. Also for the other three |
| `surface` | behind everything |
| `surface-low, surface-mid, surface-high, surface-highest` | cards and fields, each a step further from it |
| `on-surface` | text on any surface |
| `on-surface-variant` | text that matters less |
| `outline, outline-variant` | borders and lines, clear and faint |
| `inverse-surface, on-inverse-surface` | the other way around, for a hint that has to stand out |
| `on-primary, on-primary-container` | text on `primary` and its container. Every colour has these two |

## Your own

| Name | Description |
| --- | --- |
| `#1e1e24, #1e1e24cc` | red, green, blue, and how solid it is |
| `rgb(30, 30, 36)` | the same with numbers up to 255 |
| `rgba(30, 30, 36, 0.8)` | with how solid it is, up to 1 |
| `alpha(colour, 0.5)` | the same colour, see-through |
| `mix(a, b, 0.5)` | between two. `0` is `a`, `1` is `b` |
| `readable(colour)` | black or white, whichever can be read on it |
| `gradient(90, a, b)` | from `a` to `b` at an angle, for `background`. More colours can follow |

---

## [Reference] Motion

> Let a change move instead of jump, and say how things come and go.
> Online: https://qid-lang.vercel.app/reference/motion

```qid
animate="width 400ms spring, background 200ms, layout 300ms emphasized"
```

Each part is a property, a time and a curve. A second time is a delay: `opacity 200ms 100ms`. Then change the property, and it moves.

```qid motion.qid
app Motion {
    state there = false

    <window title="Motion" width={600} height={380} background={surface} color={on-surface}>
        <col width="fill" height="fill" padding={20} gap={14}>
            <Track name="linear"><box width={36} height={36} radius={10} background={primary} x={there ? 360 : 0} animate="x 700ms linear" /></Track>
            <Track name="ease-in-out"><box width={36} height={36} radius={10} background={primary} x={there ? 360 : 0} animate="x 700ms ease-in-out" /></Track>
            <Track name="emphasized"><box width={36} height={36} radius={10} background={primary} x={there ? 360 : 0} animate="x 700ms emphasized" /></Track>
            <Track name="spring"><box width={36} height={36} radius={10} background={primary} x={there ? 360 : 0} animate="x 700ms spring" /></Track>
            <Track name="bouncy"><box width={36} height={36} radius={10} background={primary} x={there ? 360 : 0} animate="x 700ms bouncy" /></Track>
            <button class="go" on-click={ there = not there }><text>Move them</text></button>
        </col>
    </window>
}

component Track(name) {
    <row width="fill" align="center">
        <text width={120} font="mono" size={13}>{name}</text>
        <box width={400} height={36} background={surface-low} radius={10}><slot /></box>
    </row>
}

style go { padding: 10 18; radius: full; background: surface-high; :hover { background: surface-highest } }
```

## What can move

| Name | Description |
| --- | --- |
| `layout` | the tag moves to its new place when something around it changes |
| `x, y` | its distance from its place |
| `width, height` | its size |
| `opacity, scale, rotate, radius` | what their names say |
| `background, color, border` | from one colour to another |
| `value` | the filled part of a slider, progress or ring |
| `all` | everything above |

## Curves

| Name | Description |
| --- | --- |
| `linear` | always the same speed. For clocks and progress |
| `ease, ease-in, ease-out, ease-in-out` | the ones you may know from the web |
| `standard` | quick and quiet, for small things |
| `emphasized` | sets off fast and arrives slowly. Right for most things |
| `emphasized-in, emphasized-out` | for things that leave, and things that arrive |
| `spring` | like a spring. When it is sent elsewhere on the way it keeps its speed |
| `bouncy` | a spring that goes too far and comes back |
| `curve(a, b, c, d)` | your own, with the four numbers of a cubic Bézier curve |

## Coming and going

`enter="slide-up 300ms emphasized"` and `exit="fade 150ms"` are for a tag that appears or leaves, and for a surface that opens or closes. Two can go together: `exit="fade 150ms, scale 150ms"`.

| Name | Description |
| --- | --- |
| `fade` | from see-through to solid |
| `slide-up, slide-down, slide-left, slide-right` | the way it moves |
| `slide` | for a surface: from its own edge |
| `pop, scale` | from a little smaller |
| `none` | at once |

---

## [Reference] Icons

> Browse and search all 3,967 Material Symbols icons available in .qid, with live size preview, filled variants, categories, and interactive examples.
> Online: https://qid-lang.vercel.app/reference/icons

`.qid` ships the full **Material Symbols** icon font (`3,967` glyphs in both outlined and filled weights), synced directly with Quin OS. Write icon names in dash-case (for example `"volume-up"`, `"arrow-forward"`, `"check-circle"`).

## Properties

| Name | Description |
| --- | --- |
| `name` | Dash-case icon name from the Material Symbols library below |
| `filled` | Boolean flag that switches from the outlined glyph to the solid filled glyph |
| `size` | Icon size in pixels (default inherits the surrounding text size) |
| `color` | Icon tint color — use theme tokens like `primary`, `error`, or `on-surface-variant` |

## Live icon patterns

Icons work inside rows, buttons, badges, and dynamic expressions:

```qid icons-demo.qid
app IconsDemo {
    state liked = true
    state sz = 24
    state filled = false

    <window title="Icons" width={540} height={240} background={surface} color={on-surface}>
        <col width="fill" height="fill" padding={22} gap={16}>
            <row width="fill" gap={16} align="center" justify="between" padding={16} radius={14} background={surface-low}>
                <each n in ["home", "search", "palette", "terminal", "cloud", "settings"] key={n}>
                    <icon name={n} size={sz} filled={filled} color={primary} />
                </each>
            </row>
            <row width="fill" gap={14} align="center">
                <text width={58} size={12} color={on-surface-variant}>size {floor(sz)}</text>
                <slider bind={sz} min={16} max={40} step={2} grow={1} />
                <toggle bind={filled} />
                <text size={12}>filled</text>
                <button class="like" on-click={ liked = not liked }>
                    <icon name="favorite" filled={liked} size={18} color={liked ? error : on-surface-variant} />
                    <text size={12}>{liked ? "Liked" : "Like"}</text>
                </button>
            </row>
        </col>
    </window>
}
style like { padding: 6 12; gap: 6; radius: full; background: surface-high; :hover { background: surface-highest } }
```

> tip: Click any icon below to copy its `<icon />` tag or switch copy mode to **name only** when passing icon names inside lists or records.

## Browse all 3,967 icons

> Icon font: **3,967 Material Symbols** (outlined + `filled`), dash-case names (e.g. `home`, `search`, `settings`, `volume-up`, `arrow-forward`, `check-circle`, `favorite`, `star`, `bolt`, `palette`, `terminal`, `folder`, `file-open`, `cloud`, `lock`, `wifi`, `battery-full`). Browse/search live at https://qid-lang.vercel.app/reference/icons.

---

## [Reference] Functions

> What is there without writing it yourself, for numbers, texts, lists and the system.
> Online: https://qid-lang.vercel.app/reference/builtins

## Numbers

| Name | Description |
| --- | --- |
| `round(n), floor(n), ceil(n)` | to a whole number: the nearest, below, above |
| `abs(n)` | without its sign |
| `min(a, b, ...), max(a, b, ...)` | the smallest, the largest |
| `clamp(n, low, high)` | kept between the two |
| `sqrt(n)` | the square root |
| `sin(d), cos(d)` | of an angle in degrees |
| `random()` | from 0 up to 1 |
| `random(a, b)` | a whole number from `a` to `b`, both included |
| `range(n)` | `[0, 1, ... n - 1]` |
| `range(a, b)` | `[a, ... b]`, both included |
| `mix(a, b, 0.5)` | halfway between two numbers, or two colours |
| `calc("2+3*4")` | works out a sum someone typed, or nil. Knows `+ - * / % ^`, brackets, `sqrt`, `sin`, `cos`, `tan`, `ln`, `log`, `abs` and `pi` |
| `number(text)` | a text as a number |

## Text

| Name | Description |
| --- | --- |
| `text(value)` | anything as a text |
| `text.length` | how many letters |
| `.upper(), .lower(), .trim()` | capitals, small letters, without spaces around it |
| `.split(",")` | a list of the parts |
| `.contains(a), .starts-with(a), .ends-with(a)` | true or false |
| `.index-of(a)` | where it begins, or -1 |
| `.replace(a, b)` | every `a` becomes `b` |
| `.slice(from, to)` | a part, without `to`. Counts from the end when below 0 |
| `text[0]` | one letter |
| `pad(n, 2)` | `07` |
| `duration(seconds)` | `1:30` |
| `size(bytes)` | `4.0 MB` |
| `format(seconds, "d MMM yyyy")` | a date given in seconds |

## Lists

| Name | Description |
| --- | --- |
| `list.length, list.first, list.last` | how many, and the two ends |
| `.push(v), .pop()` | add at the end, take from the end |
| `.insert(i, v), .remove(i)` | at a number |
| `.clear()` | nothing left |
| `.map(x => ...)` | a new list of what the function gives. It also gets the number: `(x, i) => ...` |
| `.filter(x => ...)` | those for which it is true |
| `.find(x => ...)` | the first of them, or nil |
| `.any(x => ...)` | whether there is one |
| `.contains(v), .index-of(v)` | is it there, and where, or -1 |
| `.sort()` | from small to large. `file 2` comes before `file 10` |
| `.sort("age"), .sort(x => ...)` | by a field, or by what a function gives |
| `.reverse(), .slice(from, to)` | the other way around, or a part |
| `.sum(), .join(", ")` | all added up, or as one text |
| `a + b` | one list after the other |
| `search(list, text, "field")` | those that match what someone typed, the best first |

`push`, `pop`, `insert`, `remove` and `clear` change the list itself. The others give a new one. A list in the state can only be changed in an event, a function that an event calls, or a `watch`.

## Records

| Name | Description |
| --- | --- |
| `record.name, record[name]` | read a value. nil when it is not there |
| `record.name = v` | set it, or add it |
| `record.keys()` | a list of the names |

## The system

| Name | Description |
| --- | --- |
| `save("name", value)` | keep something for the next time |
| `load("name", otherwise)` | read it again |
| `launch("Notepad")` | start an app, or a `.qid` file from the same folder |
| `open("file or address")` | with the app it belongs to. `open("settings:network")` is a page of Settings |
| `web-search(text)` | in the browser |
| `notify(title, text)` | a notification |
| `copy(text), paste()` | the clipboard |
| `arguments()` | the words the program was started with |
| `now()` | a clock in thousandths of a second, for measuring |
| `type(value)` | what kind of value it is, in words |
| `print(value)` | writes to the terminal, for finding a mistake |
| `quit()` | ends the program |
| `read-file(path), write-file(path, text)` | a text file. In an `app` |
| `list-files(folder)` | names only. `files.list` knows more |

For anything about the desktop, such as windows or music, see [The desktop](/reference/desktop). For folders, see [Files](/reference/files).

---

## [Reference] The desktop

> What the desktop tells your program, and what your program can ask of it.
> Online: https://qid-lang.vercel.app/reference/desktop

These are values like any other. They change by themselves, and a program that does not read one pays nothing for it. One that the computer does not have is `nil`.

## What it tells you

| Name | Description |
| --- | --- |
| `time` | `hour`, `minute`, `second`, `day`, `month`, `year`, `weekday`. `time.format("ddd d MMM HH:mm")` |
| `workspaces` | a list: `id`, `active`, `windows` |
| `workspace` | the number of the one you see |
| `windows` | a list: `id`, `title`, `app`, `icon`, `workspace`, `focused`, `floating`, `fullscreen`, `minimised`, `x`, `y`, `width`, `height` |
| `active` | the window in use, or nil |
| `audio` | `volume` from 0 to 100, `muted`, `output`, `input`, `apps` |
| `music` | `playing`, `title`, `artist`, `picture`, `position`, `duration`, `bars`: 48 numbers from 0 to 1 while something plays |
| `notifications` | a list: `id`, `app`, `title`, `text`, `icon`, `time` |
| `network` | `online`, `name`, `kind`, `address`, `down` and `up` in bytes a second |
| `system` | `cpu` and `memory` in percent, `memory-used`, `memory-total`, `disk`, `disk-used`, `disk-total`, `uptime`, `cores` |
| `weather` | `temperature`, `high`, `low`, `humidity`, `wind`, `text`, `icon`, `place`, `day`. nil until Quin has fetched it |
| `apps` | a list: `name`, `icon`, `pinned` |
| `theme` | `dark`, `wallpaper`, `picture` |
| `wallpapers` | a list: `name`, `path`, `picture`, `own` |
| `user` | `name`, `full-name`, `home`, `picture` |
| `desktop` | `layout`, `gaps-in`, `gaps-out`, `border`, `radius`, `shadow`, `blur`, `follow`, `titlebars`, `motion`, `session` |
| `quick` | `quiet` for Do Not Disturb, `night`, `awake`, `keyboard`, `keyboards` |
| `screen` | `width`, `height` |
| `files` | `job`, `result`, `can-undo`, `found`, `searching`. See the page Files |
| `battery` | always nil, Quin cannot read one yet |

## What you can ask for

| Name | Description |
| --- | --- |
| `workspaces.go(n)` | also `.next()`, `.previous()`, and `.send(window, n)` |
| `windows.focus(id)` | also `.close(id)`, `.move(id, n)`, `.float(id)`, `.fullscreen(id)`, `.minimise(id)` |
| `windows.set-borders(active, other)` | the colours of all borders, for as long as the program runs |
| `audio.set-volume(n)` | also `.set-muted(yes)` and `.set-app-volume(name, n)` |
| `music.toggle()` | also `.next()`, `.previous()`, `.seek(seconds)` |
| `notifications.dismiss(id)` | also `.clear()` |
| `theme.set-dark(yes)` | also `.set-wallpaper(path)` |
| `desktop.set("gaps-in", 8)` | for any of the values of `desktop` |
| `quick.set("night", yes)` | for `quiet`, `night` and `awake`. `quick.next-keyboard()` |
| `system.lock()` | also `.log-out()`, `.restart()`, `.power-off()`, `.sleep()`, `.screenshot()`, `.record()` |

## Writing dates

| Name | Description |
| --- | --- |
| `d, dd` | 5, 05 |
| `ddd, dddd` | Thu, Thursday |
| `M, MM` | 3, 03 |
| `MMM, MMMM` | Mar, March |
| `yy, yyyy` | 26, 2026 |
| `H, HH` | the hour up to 23 |
| `h, hh` | the hour up to 12 |
| `m, mm, s, ss` | minutes and seconds |
| `a` | am or pm |
| `'at'` | words between single quotes stay as they are |

---

## [Reference] Files

> Folders that keep themselves up to date, copying, the Trash and searching.
> Online: https://qid-lang.vercel.app/reference/files

These are for an `app`. A `shell` cannot read or change files. `~` is the home folder.

```qid pictures.qid
app Pictures {
    let found = (files.list("~/Pictures") ?? []).filter(f => f.picture != nil)
    state shown = nil

    <window title="Pictures" width={640} height={420} background={surface} color={on-surface}>
        <scroll width="fill" height="fill" padding={16}>
            <grid columns={3} gap={12} width="fill">
                <each f in found key={f.path}>
                    <col gap={6} width="fill" on-click={ shown = f }>
                        <image height={120} width="fill" src={f.picture} fit="cover" radius={14} />
                        <row width="fill"><text size={12} lines={1} grow={1}>{f.name}</text><text size={12} color={on-surface-variant}>{size(f.size)}</text></row>
                    </col>
                </each>
            </grid>
        </scroll>
        <if when={shown != nil}>
            <box width="fill" height="fill" background={alpha(#000000, 0.8)} enter="fade 200ms" exit="fade 150ms" on-click={ shown = nil }>
                <image place="center" width="86%" height="86%" src={shown?.large} fit="contain" radius={14} />
            </box>
        </if>
    </window>
}
```

## Looking

| Name | Description |
| --- | --- |
| `files.list(folder)` | what is in it, folders first, then by name. nil when it cannot be opened |
| `files.list(folder, true)` | with the hidden ones |
| `files.info(path)` | one of them. A folder also has `items`, how many it holds |
| `files.peek(path)` | the beginning of a text, or nil when it is not one |
| `files.places()` | the home folder, the ones in it, and the drives: `name`, `path`, `icon`, `drive`, `free`, `total` |

Each file has:

| Name | Description |
| --- | --- |
| `name, path` | what it is called, and where it is |
| `folder` | true or false |
| `size` | in bytes. `size(f.size)` writes it nicely |
| `modified` | in seconds. `format(f.modified, "d MMM yyyy")` |
| `kind` | `folder`, `picture`, `music`, `video`, `document`, `table`, `slides`, `text`, `code`, `archive`, `program`, `font` or `file` |
| `picture, large` | a small and a bigger picture for `<image>`, made in the background |

A list on the screen follows its folder by itself.

## Changing

| Name | Description |
| --- | --- |
| `files.make-folder(folder, name)` | gives the path. Without a name it chooses one |
| `files.make-file(folder, name)` | the same for an empty file |
| `files.rename(path, name)` | true when it worked |
| `files.copy(paths, folder)` | in the background |
| `files.move(paths, folder)` | in the background |
| `files.undo()` | takes back the last copy, move, rename, new file or Trash |
| `files.stop()` | ends what is being done |

Nothing is ever written over: a second `notes.txt` becomes `notes 2.txt`.

While something is going on, `files.job` has `doing`, `name` and `percent`. `files.result` tells how it ended, with `doing`, `done`, `failed`, `name` and `why`. Wait for it with `watch files.result { }`.

## The Trash

| Name | Description |
| --- | --- |
| `files.trash(paths)` | moves them there. It is the same Trash as in Quin's File Manager |
| `files.trashed()` | what is in it. Each also has `id`, `in` for where it came from, and `deleted` |
| `files.restore(ids)` | puts them back |
| `files.delete(ids)` | deletes them for good. Only what is in the Trash can be deleted |

## Searching

`files.search(folder, text)` looks through a folder and the ones in it. What it finds comes in `files.found`, up to 400 of them, and `files.searching` is true until it is finished.

## The clipboard

`files.pick-up(paths, cut)` puts files on the clipboard, and `files.picked-up()` says what is there. It is shared with the rest of Quin.

---

## [Reference] Commands

> What to type in the terminal.
> Online: https://qid-lang.vercel.app/reference/cli

## qid

| Name | Description |
| --- | --- |
| `qid run file.qid` | start it |
| `qid check file.qid` | look for mistakes without starting it. Several files can follow |

A mistake looks like this, with the file, the line and the column:

```text
bar.qid:12:8: there is no style 'chp'; did you mean 'chip'?
```

## qidc

| Name | Description |
| --- | --- |
| `qidc emit file.qid -o out.c` | turns it into C, for a program that needs no `.qid` file next to it. Link with `-lqid -lquingui` |

Files in the [first version](/learn/first-version) of the language, without `app` or `shell`, are compiled by `qidc` as before.

## theme

| Name | Description |
| --- | --- |
| `theme new NAME` | a folder with a small working theme |
| `theme dev FOLDER` | show it, and load it again at every save |
| `theme check FOLDER` | look for mistakes |
| `theme install NAME` | from the store, from GitHub with `owner/repo`, or a folder |
| `theme list, theme use NAME, theme off` | see, switch, none |
| `theme update, theme remove NAME, theme log` | new versions, take one away, what one has said |

More in [Using themes](/quinland/themes).

## qctl shell

| Name | Description |
| --- | --- |
| `qctl shell session quinland` | go to Quinland, and with `quin` back |
| `qctl shell status` | what is going on, for scripts |

The rest is in [Settings and terminal](/quinland/settings).

---

## [Lessons] Start from zero

> Never written a single line of code? Learn what a program is, how variables and types work, and read your first .qid app line by line.
> Online: https://qid-lang.vercel.app/learn/start-from-zero

If you have **never coded before**, you are in the exact right place. You do not need math degrees, scary terminals, or prior experience with another language.

## What is a program?

Think of a program like a **recipe card** for a computer:
1. It remembers a few pieces of information (like your name, or a score).
2. It describes what should appear on the screen (words, buttons, boxes).
3. It says what to do when someone clicks, types, or drags.

In `.qid`, all three live together in one plain-text file ending in `.qid`. Save the file and run `qid run file.qid` — there is no complicated setup or compile step.

## Variables: labeled boxes that remember values

A **variable** is just a box with a name written on the front. Inside a `.qid` program, you make a variable that can change using the word `state`:

```qid
state name = "Ada"
state age = 20
state ready = true
state note = nil
```

Read those four lines out loud:
- Make a box called `name` and put the text `"Ada"` inside.
- Make a box called `age` and put the number `20` inside.
- Make a box called `ready` and put `true` (yes) inside.
- Make a box called `note` and leave it empty (`nil` means "nothing yet").

## The four basic kinds of values (types)

Every piece of data in `.qid` has a kind (called a **type**):

| Name | Description |
| --- | --- |
| `Number` | Whole or decimal numbers: `0`, `42`, `3.14`, `-10`. No quotes around them |
| `Text` | Words, letters, or symbols inside double quotes: `"Hello"`, `"Ada"`, `"42"` |
| `Boolean` | Only two values exist: `true` (yes / on) or `false` (no / off) |
| `nil` | Means "nothing here yet" or "empty" (you can also write `null`) |

> tip: `"42"` (in quotes) is **text**, while `42` (no quotes) is a **number**. You can multiply `42 * 2` to get `84`, whereas `"Hi " + "there"` joins two texts into `"Hi there"`.

Try typing your name below — notice how the screen updates **automatically** the instant the value inside the `name` box changes:

```qid greeter.qid
app Greeter {
    state name = ""

    <window title="Your first variable" width={480} height={220} background={surface} color={on-surface}>
        <col width="fill" height="fill" padding={24} gap={14} justify="center">
            <text size={24} weight="semibold">Hello, {name == "" ? "friend" : name}!</text>
            <input bind={name} width="fill" placeholder="Type your name here..." padding="10 14" radius={12} background={surface-low} />
            <text size={12} color={on-surface-variant}>The word you type lives inside the state box called "name".</text>
        </col>
    </window>
}
```

## Doing math and combining text

You can combine boxes using familiar symbols:
- `+` adds numbers (`5 + 3` → `8`) or joins text (`"Hi " + "Ada"` → `"Hi Ada"`)
- `-` subtracts numbers (**always leave spaces around `-`**, like `10 - 3`!)
- `*` multiplies (`4 * 5` → `20`)
- `/` divides (`10 / 2` → `5`; dividing by `0` safely gives `0` instead of crashing)
- `%` gives the remainder after dividing (`10 % 3` → `1`)

To drop any value inside text on screen, wrap its name in curly braces `{ }`:

```qid mini-math.qid
app MiniMath {
    state a = 6
    state b = 4

    <window title="Math and expressions" width={500} height={250} background={surface} color={on-surface}>
        <col width="fill" height="fill" padding={22} gap={12}>
            <row width="fill" gap={12} align="center">
                <text width={56} font="mono">a = {floor(a)}</text>
                <slider bind={a} min={0} max={20} step={1} grow={1} />
            </row>
            <row width="fill" gap={12} align="center">
                <text width={56} font="mono">b = {floor(b)}</text>
                <slider bind={b} min={1} max={20} step={1} grow={1} />
            </row>
            <row width="fill" gap={8} justify="between" padding={14} radius={12} background={surface-low}>
                <col align="center"><text size={11} color={on-surface-variant}>a + b</text><text font="mono" size={18} weight="bold">{floor(a + b)}</text></col>
                <col align="center"><text size={11} color={on-surface-variant}>a - b</text><text font="mono" size={18} weight="bold">{floor(a - b)}</text></col>
                <col align="center"><text size={11} color={on-surface-variant}>a * b</text><text font="mono" size={18} weight="bold">{floor(a * b)}</text></col>
                <col align="center"><text size={11} color={on-surface-variant}>a % b</text><text font="mono" size={18} weight="bold">{floor(a % b)}</text></col>
            </row>
        </col>
    </window>
}
```

## Reading error messages without panicking

Every programmer makes typos — even people with 20 years of experience. When `.qid` finds a mistake, it refuses to start broken code and tells you **exactly three things**:
1. The **file name** and **line number**.
2. **What** looks wrong.
3. A **suggestion** when your spelling is close — for example, typing `backgroud` prints: `there is no property 'backgroud'; did you mean 'background'?`

## Reading a tiny `.qid` app line by line

Look at every single line of this program:

```qid boxes.qid
app Boxes {
    // 1. A variable (box) that starts at 0
    state apples = 0

    // 2. A window that holds everything visible on screen
    <window title="Apples" width={420} height={210} background={surface} color={on-surface}>
        // 3. Stack the inside items vertically, centered
        <col place="center" align="center" gap={12}>
            <text size={26} weight="bold">{apples} apples</text>
            <row gap={8}>
                <button class="btn" on-click={ apples += 1 }><text>Add 1</text></button>
                <button class="btn" on-click={ apples = 0 }><text>Reset</text></button>
            </row>
        </col>
    </window>
}

// 4. A reusable look named "btn"
style btn { padding: 8 16; radius: full; background: surface-high; :hover { background: surface-highest } }
```

Lines starting with `//` are **comments** — notes for humans that the computer ignores completely.

> tip: **Try changing this!** Click *Change it in the playground* above and try three tiny experiments: change `apples += 1` to `apples += 5`, add a third button for `apples -= 1`, and change `"apples"` to `"stars"`.

---

## [Lessons] Your first window

> Understand tags, nesting, quotes vs braces, styles, and button clicks — and run your first .qid program on Quin OS or right here.
> Online: https://qid-lang.vercel.app/learn/easy-basics

A `.qid` file is plain text that describes what is on the screen and what happens when someone uses it. Nothing has to be compiled: save the file and start it.

## Your first interactive program

```qid hello.qid
app Hello {
    state count = 0

    <window title="Hello" width={420} height={220} background={surface} color={on-surface}>
        <col place="center" align="center" gap={14}>
            <text size={24} weight="semibold">Pressed {count} times</text>
            <button class="key" on-click={ count += 1 }>
                <text>Press</text>
            </button>
        </col>
    </window>
}

style key {
    background: surface-high; radius: full; padding: 10 20;
    :hover { background: surface-highest }
}
```

The window above is not a picture — it is the real `.qid` engine from Quin OS running right inside this page. Press the button!

## Start it on Quin OS

Save the text as `hello.qid` and run it from the terminal:

```bash
qid run hello.qid
```

To check for mistakes without opening a window:

```bash
qid check hello.qid
```

## Line-by-line anatomy

1. **`app Hello { ... }`** — declares a program with normal windows. It runs on both Quin Desktop and Quinland. (Desktop bars and panels use `shell` instead, covered in [Lesson 12](/learn/quinland-panels).)
2. **`state count = 0`** — remembers a number that starts at `0`. Whenever `count` changes, every piece of UI reading it updates automatically.
3. **`<window ...> ... </window>`** — the outer window frame. Its `title`, `width`, `height`, `background`, and `color` configure the window.
4. **`<col ...> ... </col>`** — a layout tag that stacks everything inside it from top to bottom with `gap={14}` pixels between them.
5. **`<text ...>Pressed {count} times</text>`** — shows words on screen, plugging the live value of `count` into `{count}`.
6. **`<button class="key" on-click={ count += 1 }>`** — a clickable button styled with `key`. Clicking it runs `count += 1` (shorthand for `count = count + 1`).
7. **`style key { ... }`** — a reusable look. Inside `:hover { ... }`, you describe what changes when the mouse rests over it.

## Nesting tags (boxes inside boxes)

Every tag that holds other tags has an **opening tag** (`<col>`) and a matching **closing tag** (`</col>`). Close inner tags before outer tags — like Russian nesting dolls:

- **Right:** `<row><button><text>OK</text></button></row>`
- **Wrong:** `<row><button><text>OK</row></button></text>`

A tag with nothing inside (like `<spacer />`, `<divider />`, or `<icon name="home" />`) closes itself in one piece using `/>`.

## Quotes vs braces — the golden rule

| Name | Description |
| --- | --- |
| `Quotes `"..."`` | Fixed words: `align="center"`, `weight="bold"`, `title="Hello"`, `class="key"` |
| `Braces `{...}`` | Numbers, variables, colors, or formulas: `size={24}`, `gap={12}`, `background={surface}`, `width={w * 2}` |
| `Flag alone` | True/false switches turned on: `filled`, `clip`, `glass`, `wrap`, `disabled`, `password` |

Braces work inside text too: `Pressed {count} times` or `Double is {count * 2}`. To show a literal `{` or `}`, type it twice (`{{` or `}}`).

## Running multiple steps on click

Inside `on-click={ ... }`, write one step per line or separate them with `;`:

```qid steps.qid
app Steps {
    state n = 1
    state said = "Double it"

    <window title="Steps" width={420} height={200} background={surface} color={on-surface}>
        <col place="center" align="center" gap={12}>
            <text size={34} weight="bold">{n}</text>
            <button class="key" on-click={
                n = n * 2
                if n > 1000 { n = 1; said = "Again" }
            }><text>{said}</text></button>
        </col>
    </window>
}
style key { background: surface-high; radius: 12; padding: 10 18; :hover { background: surface-highest } }
```

> tip: **Try changing this!** Open `hello.qid` in the playground, add `<icon name="add" size={18} />` next to `<text>Press</text>`, add `:pressed { scale: 0.95 }` inside `style key`, and watch the button feel tactile when clicked.

---

## [Lessons] Making decisions

> Teach your app to choose with if, else if, else, switch-case patterns, ternary shortcuts, null safety, and conditional UI tags.
> Online: https://qid-lang.vercel.app/learn/decisions

Real programs react differently depending on what is true right now: show a warning when a battery is low, allow access when someone is signed in, or pick a color for a score. That is called **branching**.

## Asking yes/no questions (comparisons)

| Name | Description |
| --- | --- |
| `== and !=` | Equal to (`a == 5`), and not equal to (`a != 5`) |
| `< and <=` | Less than (`a < 10`), and less than or equal (`a <= 10`) |
| `> and >=` | Greater than (`a > 0`), and greater than or equal (`a >= 0`) |
| `and, or, not` | Combine rules (`age >= 18 and has-id`, `a or b`, `not done`). `&&`, `\|\|`, `!` mean the same |

> careful: **One `=` sets a box; two `==` checks it!** `count = 5` stores `5`. `count == 5` asks "is `count` equal to `5`?"

## `if`, `else if`, and `else`

```qid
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

```qid switch-lesson.qid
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

```qid safe-profile.qid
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

```qid mood-check.qid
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

---

## [Lessons] Loops & repeating work

> Stop copy-pasting code — repeat actions with for, while, range, break, continue, nested loops, and build dynamic UIs with <each>.
> Online: https://qid-lang.vercel.app/learn/loops

Imagine writing a shopping app with 500 items or drawing a 10×10 game board. Nobody writes 500 copies of `<text>` by hand! A **loop** tells the computer: *"Do this pattern for every item."*

## `for`: visit every item in a list

A **list** holds multiple values inside square brackets `[...]`: `["Apples", "Milk", "Bread"]`.

```qid
let total = 0
for price in [5, 12, 8] {
    total += price          // runs 3 times: 5, then 17, then 25
}
```

Need the item's position too? Add a second name after a comma — counting starts at `0`:

```qid
for fruit, i in ["Apple", "Pear", "Mango"] {
    print("{i}: {fruit}")   // 0: Apple, 1: Pear, 2: Mango
}
```

## Making number lists with `range()`

| Name | Description |
| --- | --- |
| `range(5)` | `[0, 1, 2, 3, 4]` — stops **before** 5 (5 items total) |
| `range(1, 5)` | `[1, 2, 3, 4, 5]` — **includes** both 1 and 5! |

> careful: `range(n)` excludes `n`, while `range(a, b)` **includes** `b`. Always double-check which one you need!

## `while`, `break`, and `continue`

Use `while` when you want to repeat **as long as** a condition stays `true` (like doubling a number until it crosses 100):
- **`continue`** skips the rest of the current round and jumps to the next one.
- **`break`** exits the loop immediately.

```qid countdown-stop.qid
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

```qid times-table.qid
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

```qid tag-list.qid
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

---

## [Lessons] Layout and looks

> Put things next to each other, give them room, and use colours that follow the wallpaper.
> Online: https://qid-lang.vercel.app/learn/design-and-layout

Everything is a box inside another box. Five tags decide how what is inside them is placed.

## Rows, columns and boxes

- `row` puts things next to each other.
- `col` puts them below each other.
- `box` puts them on top of each other, each at its `place`.
- `grid` makes `columns={3}`.
- `scroll` is a column that can be longer than the room it has.

```qid layout.qid
app Layout {
    <window title="Layout" width={560} height={300} background={surface} color={on-surface}>
        <row width="fill" height="fill" padding={16} gap={12}>
            <col width={150} height="fill" gap={8}>
                <box class="part" height={50}><text place="center">one</text></box>
                <box class="part" height={50}><text place="center">two</text></box>
                <box class="part" grow={1}><text place="center">takes the rest</text></box>
            </col>
            <box class="part" grow={1} height="fill">
                <text place="top-left" margin={12}>top-left</text>
                <text place="center">center</text>
                <text place="bottom-right" margin={12}>bottom-right</text>
            </box>
        </row>
    </window>
}
style part { width: fill; background: surface-high; radius: 12 }
```

## How large something is

A size is a number of pixels, a share such as `"50%"`, `"fill"` for all the room there is, or `"auto"` for as much as the contents need. Without a size it is `auto`.

`grow={1}` takes what the others leave. Two tags with `grow={1}` share it, and `grow={2}` gets twice as much. `<spacer />` is an empty tag that grows, which is how you push something to the other end of a row.

`gap` is the room between the things in a row or column. `padding` is the room inside a tag and `margin` the room around it. Both take one to four numbers, in the order top, right, bottom, left: `padding="8 12"` is 8 above and below, 12 at the sides.

## Lining things up

`align` is across: in a `row` it says whether things sit at the top, in the middle or at the bottom. `justify` is along: `start`, `center`, `end`, `between` or `around`.

```qid align.qid
app Align {
    state across = "center"
    state along = "between"

    <window title="Align" width={560} height={280} background={surface} color={on-surface}>
        <col width="fill" height="fill" padding={16} gap={12}>
            <row width="fill" grow={1} align={across} justify={along} padding={10} background={surface-low} radius={14}>
                <each h in [30, 70, 46] key={h}><box width={70} height={h} radius={10} background={primary-container} animate="layout 250ms emphasized" /></each>
            </row>
            <Pick name="align" words={["start", "center", "end", "stretch"]} here={across} pick={w => { across = w }} />
            <Pick name="justify" words={["start", "center", "end", "between", "around"]} here={along} pick={w => { along = w }} />
        </col>
    </window>
}
component Pick(name, words, here, pick) {
    <row gap={6} align="center">
        <text width={70} font="mono" size={13}>{name}</text>
        <each w in words key={w}><button class={w == here ? "word chosen" : "word"} on-click={ pick(w) }><text size={13}>{w}</text></button></each>
    </row>
}
style word { padding: 6 12; radius: full; background: surface-high }
style chosen { background: on-surface; color: surface }
```

## Styles

A style is a list of properties with a name. Inside it, `:hover`, `:pressed`, `:focus`, `:disabled` and `:dropping` say what changes in that state.

```qid
style item {
    padding: 8 12; radius: 10
    :hover { background: alpha(on-surface, 0.08) }
    :pressed { scale: 0.97 }
}
```

A tag can have several: `class="item chosen"`. The later one wins. What you write on the tag itself wins over all styles.

## Colours that fit

Use the names instead of fixed colours. They come from the wallpaper, there is a light and a dark set, and a new wallpaper changes them smoothly. This page gives the engine its own light or dark theme: switch it at the top right and watch.

```qid colours.qid
app Colours {
    <window title="Colours" width={560} height={230} background={surface} color={on-surface}>
        <grid place="center" columns={3} gap={10}>
            <Colour name="primary" back={primary} ink={on-primary} />
            <Colour name="secondary" back={secondary} ink={on-secondary} />
            <Colour name="tertiary" back={tertiary} ink={on-tertiary} />
            <Colour name="primary-container" back={primary-container} ink={on-primary-container} />
            <Colour name="surface-low" back={surface-low} ink={on-surface} />
            <Colour name="surface-high" back={surface-high} ink={on-surface} />
        </grid>
    </window>
}
component Colour(name, back, ink) {
    <box width={165} height={80} radius={14} background={back}><text place="center" size={13} color={ink}>{name}</text></box>
}
```

On `primary` you write in `on-primary`, on `surface` in `on-surface`, and so on. That way there is always enough contrast. [All colour names](/reference/colors).

> tip: `alpha(surface, 0.8)` makes a colour see-through, `mix(a, b, 0.5)` is halfway between two, and `gradient(90, a, b)` runs from one to the other at an angle. **Try changing this:** open `align.qid`, add a fourth height (`90`) to `[30, 70, 46]`, and test `justify="around"` with `align="stretch"`.

---

## [Lessons] State and components

> Keep what changes in one place, work the rest out from it, and make tags of your own.
> Online: https://qid-lang.vercel.app/learn/state-and-components

## What changes, and what follows

`state` is something you change. `let` is worked out from other values and follows them. You never tell the screen to draw again.

```qid prices.qid
app Prices {
    state price = 25
    state count = 3
    let total = price * count
    let kind = total >= 100 ? "Large order" : "Small order"

    <window title="Prices" width={460} height={240} background={surface} color={on-surface}>
        <col width="fill" height="fill" padding={24} gap={18}>
            <row width="fill" gap={14}><text width={90}>Price {price}</text><slider bind={price} min={1} max={50} step={1} grow={1} /></row>
            <row width="fill" gap={14}><text width={90}>Count {count}</text><slider bind={count} min={1} max={10} step={1} grow={1} /></row>
            <spacer />
            <text size={30} weight="bold">{total}</text>
            <text color={on-surface-variant}>{kind}</text>
        </col>
    </window>
}
```

`bind={price}` ties the slider to the state in both directions. It works for `input`, `slider` and `toggle`.

## When something has to happen

- `watch total { }` runs when that value has changed.
- `every 1s { }` runs again and again.
- `after 200ms { }` runs once, later. You write it inside another block or function.
- `on start { }` runs when the program begins, and `on stop { }` when it ends.

```qid watch.qid
app Watch {
    state seconds = 0
    state words = ""
    state saved = true

    every 1s { seconds += 1 }

    watch words {
        saved = false
        let mine = words
        after 800ms { if mine == words { saved = true } }
    }

    <window title="Watch" width={460} height={200} background={surface} color={on-surface}>
        <col width="fill" padding={24} gap={12}>
            <input bind={words} width="fill" background={surface-low} radius={12} padding="12 14" placeholder="Type something" />
            <text color={on-surface-variant}>{saved ? "Saved" : "Not saved yet"}, open for {seconds} seconds</text>
        </col>
    </window>
}
```

## Keeping something for the next time

`save("name", value)` keeps a value and `load("name", otherwise)` reads it. A list or a record can be kept too.

```qid tasks.qid
app Tasks {
    // load() gives back what save() kept the last time.
    state list = load("tasks", [{ id: 1, what: "Read the first lesson", done: true }, { id: 2, what: "Make a panel", done: false }])
    state typed = ""
    let left = list.filter(t => not t.done).length

    watch list { save("tasks", list) }

    fn add() {
        if typed.trim() == "" { return }
        list.push({ id: now(), what: typed.trim(), done: false })
        typed = ""
    }

    <window title="Tasks" width={440} height={460} background={surface} color={on-surface}>
        <col width="fill" height="fill" padding={20} gap={14}>
            <row width="fill" align="center">
                <text size={20} weight="semibold">Tasks</text>
                <spacer />
                <text size={13} color={on-surface-variant}>{left} left</text>
            </row>
            <input bind={typed} class="field" width="fill" placeholder="What has to be done?" autofocus on-submit={ add() } />
            <scroll width="fill" grow={1}>
                <col width="fill" gap={6}>
                    <each t, i in list key={t.id}>
                        <row class="task" animate="layout 250ms emphasized, opacity 200ms" enter="slide-down 200ms" exit="fade 150ms" opacity={t.done ? 0.55 : 1}>
                            <button on-click={ list[i].done = not t.done }>
                                <icon name={t.done ? "check-circle" : "radio-button-unchecked"} filled={t.done} size={20} />
                            </button>
                            <text grow={1}>{t.what}</text>
                            <button on-click={ list.remove(i) }><icon name="close" size={18} color={on-surface-variant} /></button>
                        </row>
                    </each>
                </col>
            </scroll>
        </col>
    </window>
}

style field { background: surface-low; radius: 12; padding: 12 14 }
style task { width: fill; padding: 10 12; gap: 10; align: center; radius: 12; background: surface-low; :hover { background: surface-mid } }
```

## Sometimes, and many times

`<if when={...}>` shows something only when it is true. `<else-if when={...}>` and `<else>` can follow it.

`<each x in list key={x.id}>` repeats what is inside for every item. With `<each x, i in list>` you also get its number, counting from 0. The `key` tells items apart. With a good one, an item keeps its place in an animation when the list changes.

> careful: Do not use the number `i` as the key of a list that items can leave. The next item would then take the place of the one that left, and the wrong one fades away.

## A tag of your own

A component is a tag you make once and use often. The names between the brackets are what it can be given.

```qid cards.qid
app Cards {
    state night = false
    state loud = 60

    <window title="Cards" width={420} height={300} background={surface} color={on-surface}>
        <col padding={18} gap={12} width="fill">
            <Card title="Light" icon="dark-mode"><toggle bind={night} /><text>{night ? "Night" : "Day"}</text></Card>
            <Card title="Sound" icon="volume-up"><slider bind={loud} max={100} width={200} /><text>{floor(loud)}%</text></Card>
        </col>
    </window>
}

component Card(title, icon) {
    <row width="fill" padding={16} gap={14} align="center" background={surface-low} radius={16}>
        <icon name={icon} />
        <col gap={6} grow={1}>
            <text size={13} color={on-surface-variant}>{title}</text>
            <row gap={12} align="center"><slot /></row>
        </col>
    </row>
}
```

`<slot />` is the place for whatever is written between the tags where the component is used. A component begins with a capital letter and has one outer tag. It can have its own `state`, `let`, `fn` and `watch`, and each use of it has its own.

## Telling the one who uses it

A component does not change what it was given. It is given a function instead, and calls it.

```qid tabs.qid
app Pages {
    state page = "Files"

    <window title="Pages" width={420} height={200} background={surface} color={on-surface}>
        <col padding={18} gap={18}>
            <Tabs names={["Files", "Music", "Notes"]} here={page} pick={name => { page = name }} />
            <text size={26} weight="semibold">{page}</text>
        </col>
    </window>
}

component Tabs(names, here, pick) {
    <row gap={4}>
        <each name in names key={name}>
            <button class={name == here ? "tab chosen" : "tab"} on-click={ pick(name) }><text>{name}</text></button>
        </each>
    </row>
}
style tab { radius: full; padding: 7 16; :hover { background: surface-high } }
style chosen { background: on-surface; color: surface; :hover { background: on-surface } }
```

`name => { ... }` is a function without a name. One that is given nothing is `() => { ... }`.

## More than one file

Put components, styles and functions in a second file and bring them in with `use "parts.qid"` at the top. All files of a program are in one folder.

## Three things that go wrong

A name between the brackets hides a function with the same name. In a component with a parameter `open`, `open("notes.txt")` no longer opens a file. Call the parameter `shown` instead.

Something that comes and goes with `<if>` cannot be the only thing in a component. Put it in a `box` or `col`.

A name may have a dash in it, so `a-b` is one name. A subtraction needs spaces: `a - b`.

> tip: **Try changing this!** Open `cards.qid`, add a third `<Card title="Brightness" icon="brightness-6">` with a slider, and reuse the exact same `Card` component without duplicating its layout!

---

## [Lessons] Controls, pictures and motion

> Sliders, switches, icons and progress, and how to make a change move instead of jump.
> Online: https://qid-lang.vercel.app/learn/widgets-and-motion

## The controls

```qid controls.qid
app Controls {
    state name = "Garden"
    state size = 40
    state shown = true
    state shape = "none"

    <window title="Controls" width={620} height={400} background={surface} color={on-surface}>
        <row width="fill" height="fill" padding={20} gap={20}>
            <col width={270} gap={18}>
                <Line name="Name"><input bind={name} class="field" width={150} /></Line>
                <Line name="Size, {floor(size)}"><slider bind={size} min={20} max={90} width={150} /></Line>
                <Line name="Shape">
                    <row gap={4}>
                        <each s in ["none", "cookie", "flower", "hexagon"] key={s}>
                            <button class={s == shape ? "pick chosen" : "pick"} on-click={ shape = s }>
                                <box place="center" width={16} height={16} background={s == shape ? surface : on-surface} shape={s} />
                            </button>
                        </each>
                    </row>
                </Line>
                <Line name="Visible"><toggle bind={shown} /></Line>
                <Line name="How far"><progress value={size - 20} max={70} width={150} wave={3} color={on-surface} /></Line>
            </col>
            <box grow={1} height="fill" background={surface-low} radius={18} clip>
                <if when={shown}>
                    <col place="center" align="center" gap={12} enter="pop 250ms" exit="fade 150ms">
                        <box width={size * 2} height={size * 2} radius={14} background={primary-container} shape={shape} animate="width 300ms spring, height 300ms spring" />
                        <text>{name}</text>
                    </col>
                </if>
            </box>
        </row>
    </window>
}

component Line(name) {
    <row width="fill" align="center"><text>{name}</text><spacer /><slot /></row>
}

style field { background: surface-low; radius: 10; padding: 8 12 }
style pick { width: 34; height: 34; radius: 10; background: surface-high }
style chosen { background: on-surface }
```

An `input` has `placeholder`, `password`, `autofocus` and `select`. It runs `on-change` at every letter and `on-submit` on Enter, with the text in `event.value`. A `slider` has `min`, `max` and `step`. `progress` and `ring` show a `value` between `min` and `max`, and `graph` draws a list of `values`.

## Icons and pictures

`<icon name="volume-up" />` is an icon from Material Symbols, `filled` for the solid one. Names have dashes. [Search the icons](/reference/icons).

`<image src="cat.png" />` is a file next to the program. `fit` is `cover`, `contain` or `fill`. Apps, songs, files and wallpapers bring a picture of their own, so `<image src={music.picture} />` works as well.

`shape` gives a box, a button or an image another outline: `cookie`, `flower`, `clover`, `hexagon` and [a few more](/reference/properties).

## Making it move

Say with `animate` which properties move and how. Then just change them.

```qid move.qid
app Move {
    state wide = false

    <window title="Move" width={520} height={180} background={surface} color={on-surface}>
        <box place="left" margin={20} height={80} radius={wide ? 40 : 14} width={wide ? 480 : 80} background={wide ? tertiary : primary}
             animate="width 500ms spring, radius 300ms emphasized, background 300ms" on-click={ wide = not wide }>
            <text place="center" color={surface}>Click</text>
        </box>
    </window>
}
```

## The curves

A curve says how the speed changes on the way. `emphasized` is right for most things, `spring` for what follows a finger, `linear` for clocks and progress.

```qid motion.qid
app Motion {
    state there = false

    <window title="Motion" width={600} height={380} background={surface} color={on-surface}>
        <col width="fill" height="fill" padding={20} gap={14}>
            <Track name="linear"><box width={36} height={36} radius={10} background={primary} x={there ? 360 : 0} animate="x 700ms linear" /></Track>
            <Track name="ease-in-out"><box width={36} height={36} radius={10} background={primary} x={there ? 360 : 0} animate="x 700ms ease-in-out" /></Track>
            <Track name="emphasized"><box width={36} height={36} radius={10} background={primary} x={there ? 360 : 0} animate="x 700ms emphasized" /></Track>
            <Track name="spring"><box width={36} height={36} radius={10} background={primary} x={there ? 360 : 0} animate="x 700ms spring" /></Track>
            <Track name="bouncy"><box width={36} height={36} radius={10} background={primary} x={there ? 360 : 0} animate="x 700ms bouncy" /></Track>
            <button class="go" on-click={ there = not there }><text>Move them</text></button>
        </col>
    </window>
}

component Track(name) {
    <row width="fill" align="center">
        <text width={120} font="mono" size={13}>{name}</text>
        <box width={400} height={36} background={surface-low} radius={10}><slot /></box>
    </row>
}

style go { padding: 10 18; radius: full; background: surface-high; :hover { background: surface-highest } }
```

A spring that is sent somewhere else on the way keeps its speed. Click quickly twice to see it.

## Coming and going

`enter` and `exit` do the same for something that appears or leaves. `animate="layout 300ms"` moves a tag to its new place when something around it changes.

```qid list.qid
app Coming {
    state list = [1, 2, 3]
    state next = 4

    <window title="Coming and going" width={520} height={240} background={surface} color={on-surface}>
        <col width="fill" height="fill" padding={20} gap={16}>
            <row gap={8} wrap width="fill" grow={1}>
                <each n in list key={n}>
                    <button class="item" on-click={ list = list.filter(x => x != n) } enter="pop 250ms" exit="fade 150ms, scale 150ms" animate="layout 300ms emphasized">
                        <text place="center">{n}</text>
                    </button>
                </each>
            </row>
            <button class="key" on-click={ list.insert(0, next); next += 1 }><text>Add one at the front</text></button>
        </col>
    </window>
}
style item { width: 60; height: 60; radius: 16; background: surface-high; :hover { background: surface-highest } }
style key { background: surface-high; radius: full; padding: 9 18; :hover { background: surface-highest } }
```

## Dragging

`drag={value}` makes a tag something you can pick up. The tag it lands on gets the value in `on-drop`, as `event.value`. While something hangs above a tag, its `:dropping` style applies.

```qid board.qid
app Board {
    state cards = [
        { id: 1, what: "Sketch the bar", where: "To do" }, { id: 2, what: "Pick colours", where: "To do" },
        { id: 3, what: "Write the clock", where: "Doing" }, { id: 4, what: "Install Quin", where: "Done" }
    ]

    fn move(id, where) { cards = cards.map(c => c.id == id ? { id: c.id, what: c.what, where: where } : c) }

    <window title="Board" width={680} height={380} background={surface} color={on-surface}>
        <row width="fill" height="fill" padding={18} gap={12}>
            <each name in ["To do", "Doing", "Done"] key={name}>
                <col class="lane" on-drop={ move(event.value, name) }>
                    <text size={13} weight="semibold" color={on-surface-variant}>{name}</text>
                    <each c in cards.filter(c => c.where == name) key={c.id}>
                        <row class="card" drag={c.id} enter="pop 200ms" animate="layout 250ms emphasized"><text>{c.what}</text></row>
                    </each>
                </col>
            </each>
        </row>
    </window>
}

style lane { grow: 1; height: fill; radius: 16; padding: 14; gap: 8; background: surface-low; animate: background 150ms; :dropping { background: surface-high } }
style card { width: fill; padding: 12; radius: 12; background: surface-highest; cursor: grab }
```

`on-drag` is for moving something yourself. A tag that sets its own `x` and `y` in it stays under the pointer while it is held, and follows its `animate` again once it is let go.

> tip: **Try changing this!** Open `move.qid`, change `spring` to `bouncy`, and add `rotate={wide ? 180 : 0}` plus `rotate 400ms bouncy` to `animate`.

---

## [Lessons] Functions, lists and loops

> The part of the language that works things out, up to writing your own algorithms.
> Online: https://qid-lang.vercel.app/learn/logic-and-lists

## Functions

```qid
fn area(width, height) {
    return width * height
}

fn greet(name) { return "Hello {name ?? "there"}" }
```

A function goes next to the `app`, or inside it when it has to change its `state`. One that is given fewer values than it has names for gets `nil` for the rest.

## Choosing and repeating

```qid
fn grade(points) {
    if points >= 80 { return "good" }
    else if points >= 50 { return "fine" }
    return points == nil ? "no points" : "again"
}

fn first-power-above(limit) {
    let n = 1
    while n <= limit { n *= 2 }
    return n
}

fn total(list) {
    let sum = 0
    for v in list { sum += v }
    return sum
}
```

`for v, i in list` also gives the number, counting from 0. `range(5)` is `[0, 1, 2, 3, 4]`, and `range(2, 5)` is `[2, 3, 4, 5]`: with two numbers, the last one is included. `break` leaves a loop and `continue` goes on with the next round.

Use `and`, `or` and `not`. `a ?? b` is `b` when `a` is nil, and `a?.name` is nil when `a` is.

Need `switch`/`case`? `.qid` uses `else if` chains or record lookup tables (`{ ok: "Done", err: "Failed" }[status] ?? "Unknown"`). See the full [Control flow reference](/reference/control-flow) for every branching and loop pattern.

## Lists

```qid lists.qid
app Lists {
    let people = [{ name: "Ada", age: 36 }, { name: "Linus", age: 54 }, { name: "Grace", age: 85 }]
    let lines = [
        ["people.length", people.length],
        ["people.first.name", people.first.name],
        ["people[-1].name", people[-1].name],
        ["people.map(p => p.age)", people.map(p => p.age)],
        ["people.filter(p => p.age > 50).length", people.filter(p => p.age > 50).length],
        ["people.sort(\"age\").last.name", people.sort("age").last.name],
        ["people.map(p => p.age).sum()", people.map(p => p.age).sum()],
        ["[3, 1, 2].sort().reverse()", [3, 1, 2].sort().reverse()],
        ["[1, 2] + [3]", [1, 2] + [3]]
    ]

    <window title="Lists" width={640} height={330} background={surface} color={on-surface}>
        <col width="fill" padding={20} gap={10}>
            <each l in lines key={l[0]}>
                <row width="fill"><text font="mono" size={13} color={on-surface-variant}>{l[0]}</text><spacer /><text font="mono" size={13}>{text(l[1])}</text></row>
            </each>
        </col>
    </window>
}
```

`[-1]` counts from the end. Asking for a number the list does not have gives `nil`, but setting one is a mistake: use `push` to add. [Everything a list can do](/reference/builtins).

## Records

`{ name: "Ada", age: 36 }` is a record. Read it with `person.name`, or with `person[field]` when the name is in a value. Set it the same way: a name it did not have is added. `person.keys()` is the list of its names.

> note: A list or a record is a value, like a number. `let b = a` gives you a copy, and a function that changes a list it was given does not change yours. Hand the new one back with `return`.

This makes many things simple. To keep every step of a sort, push the list itself: each entry stays as it was at that moment.

## A whole algorithm

This one sorts a list and keeps every step, so that you can walk through them. All the labs on this site are made this way.

```qid bubble.qid
app Bubble {
    let steps = sort([42, 17, 63, 8, 51, 29])
    state at = 0

    <window title="Bubble sort" width={520} height={300} background={surface} color={on-surface}>
        <col width="fill" height="fill" padding={20} gap={16}>
            <row width="fill" grow={1} gap={8} align="end">
                <each v, i in steps[at].list key={v}>
                    <box grow={1} height={v * 2.6} radius={8} animate="layout 250ms emphasized, background 150ms"
                         background={i == steps[at].i or i == steps[at].i + 1 ? primary : surface-highest}>
                        <text place="bottom" margin={6} size={13} color={i == steps[at].i or i == steps[at].i + 1 ? on-primary : on-surface}>{v}</text>
                    </box>
                </each>
            </row>
            <row width="fill" gap={14}><slider bind={at} max={steps.length - 1} step={1} grow={1} /><text font="mono" size={13}>{at} / {steps.length - 1}</text></row>
        </col>
    </window>
}

fn sort(list) {
    let steps = [{ list: list, i: -2 }]
    for end in range(1, list.length - 1).reverse() {
        for i in range(end) {
            if list[i] > list[i + 1] {
                let t = list[i]
                list[i] = list[i + 1]
                list[i + 1] = t
            }
            steps.push({ list: list, i: i })
        }
    }
    steps.push({ list: list, i: -2 })
    return steps
}
```

More of these are in the [algorithm lab](/logic-lab): sorting, trees, graphs, dynamic programming and backtracking, each with its full source.

## Limits

A function can call itself 200 deep, and one that goes on for too long is stopped with a message that names the line. Dividing by 0 gives 0, and `%` is never negative for a positive divisor, so `(i - 1) % n` goes around a ring in both directions.

> tip: **Try changing this!** Open `bubble.qid`, add two more numbers to `[42, 17, 63, 8, 51, 29]`, and change `list[i] > list[i + 1]` to `<` to watch it sort from largest to smallest!

---

## [Lessons] Debugging & thinking like a programmer

> Learn how to break any app idea into small pieces, read errors calmly, use print(), and avoid the 8 most common .qid bugs.
> Online: https://qid-lang.vercel.app/learn/debugging

Writing code is mostly **thinking clearly**, not memorizing syntax. Even when something breaks, a calm 4-step workflow turns any bug into a quick fix.

## How to plan any app before writing a line

1. **Data (`state`)**: What minimal facts must the app remember? (Example: a list of habits, which filter is selected.)
2. **Derived values (`let`)**: What can be computed automatically from `state`? (Example: `done-count`, `percent`, `visible`.)
3. **Actions (`fn`)**: What events change `state`? (Example: `add-habit()`, `toggle-done(id)`.)
4. **Screen (tags)**: Draw the UI strictly from `state` and `let`.

Keep data minimal and let `.qid` recompute the rest — your app will stay bug-free and tiny.

## The top 8 real `.qid` mistakes (and exact fixes)

| Name | Description |
| --- | --- |
| ``a-b` instead of `a - b`` | Dashes belong to names! Always put spaces around `-` when subtracting. |
| ``range(5)` vs `range(1, 5)`` | One number stops at `4`; two numbers **include** `5`. Check which one you meant. |
| `Changing a list parameter` | Lists are value types! Calling `list.push(x)` inside a helper edits a **copy** — `return list` and assign it back. |
| ``key={i}` on a changing list` | Removing item `0` shifts every index down and confuses animations. Use a unique `key={item.id}`. |
| `Animating `padding` or `margin`` | Neither is animatable. Use `animate="layout 220ms emphasized"` instead. |
| ``switch` / `case` keyword` | Not in `.qid`. Use `if / else if / else`, record lookup `{ ... }[k] ?? default`, or ternary `? :`. |
| ``border="{w} primary"`` | Quotes don't interpolate `{...}` on `border`. Use `border={w > 0 ? "{floor(w)} primary" : "0 transparent"}`. |
| `Parameter hides a built-in` | Naming a component prop `open` or `text` hides the built-in function of the same name. Rename the prop (e.g. `shown`, `label`). |

## Finding sneaky bugs with `print()`

Whenever a value looks wrong, print it right where it changes:

```qid
fn add-score(points) {
    print("before: {score}, adding: {points}")
    score += points
    print("after: {score}")
}
```

In the terminal, `qid run app.qid` shows every line printed. On this site's [Playground](/playground), output appears in the panel right below the live window!

## Defensive coding in action

Look how a few tiny habits (`trim()`, `clamp()`, `??`, value returns, stable `id` keys) make an app practically unbreakable:

```qid safe-counter.qid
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

---

## [Lessons] "Capstone: build a full app"

> Put everything together — state, derived let, persistence, timers, custom components, <slot />, <ring>, filtering, and smooth motion — in one polished Focus & Habit Tracker.
> Online: https://qid-lang.vercel.app/learn/build-an-app

Let's combine every idea from Lessons 1–9 into a real, polished application: a **Focus & Habit Tracker** with:
- A live **countdown focus timer** (`every 1s`) with circular `<ring>` progress gauge.
- **Add, toggle, filter, and delete habits** with stable `key={h.id}` and smooth `enter` / `layout` animations.
- **Live derived completion percentage** (`let done`, `let pct`).
- **Automatic persistence** with `save()` and `load()`.
- A reusable **`Card` component** using `<slot />`.
- **Theme-aware colors** so it looks crisp in both light and dark modes.

## Play with the finished app

```qid focus-habits.qid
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

---

## [Lessons] The desktop and its files

> Read the time, the music or a folder as if they were your own state, and ask Quin to do things.
> Online: https://qid-lang.vercel.app/learn/desktop-and-files

## Values that change by themselves

`time`, `system`, `audio`, `music`, `network`, `weather` and others are there in every program. Use them like your own state. Whatever shows them follows, and a program that does not read one pays nothing for it.

```qid system.qid
app Machine {
    state cpu = range(60).map(i => 0)
    every 1s { cpu = cpu.slice(1) + [system.cpu] }

    <window title="Machine" width={520} height={360} background={surface} color={on-surface}>
        <col width="fill" height="fill" padding={20} gap={14}>
            <row width="fill" align="end">
                <col><text size={13} color={on-surface-variant}>Processor</text><text size={30} weight="semibold">{round(system.cpu)}%</text></col>
                <spacer />
                <text size={13} color={on-surface-variant}>{system.cores} cores, up {duration(system.uptime)}</text>
            </row>
            <graph values={cpu} max={100} width="fill" grow={1} color={primary} />
            <Bar name="Memory" part={system.memory-used} all={system.memory-total} />
            <Bar name="Disk" part={system.disk-used} all={system.disk-total} />
        </col>
    </window>
}

component Bar(name, part, all) {
    <col width="fill" gap={6}>
        <row width="fill"><text size={13}>{name}</text><spacer /><text size={13} color={on-surface-variant}>{size(part)} of {size(all)}</text></row>
        <progress value={part} max={all} width="fill" height={8} color={on-surface} track={surface-high} animate="value 400ms emphasized" />
    </col>
}
```

Something this computer does not have is `nil`. Write `{music?.title ?? "Nothing plays"}`, and your program works everywhere. [The full list](/reference/desktop).

> note: On this site a pretend desktop answers: made-up music, weather and files. Your clock is the only real thing in it. What a program asks for, such as starting an app, is shown below it instead.

## Dates

`time.format("dddd d MMMM HH:mm")` writes the time the way you like. `d`, `M`, `y`, `H`, `h`, `m` and `s` are the parts. Twice gives two digits, `ddd` and `MMM` a short name, `dddd` and `MMMM` the whole one, and `a` is am or pm.

`format(seconds, "d MMM yyyy")` does the same for a date given in seconds, like the `modified` of a file. `duration(90)` is `1:30` and `size(1500000)` is `1.5 MB`.

## Asking for something

```qid ask.qid
app Ask {
    <window title="Ask" width={480} height={220} background={surface} color={on-surface}>
        <grid place="center" columns={2} gap={10}>
            <button class="key" on-click={ launch("Notepad") }><text>Start Notepad</text></button>
            <button class="key" on-click={ notify("Tea", "It is ready") }><text>Notify</text></button>
            <button class="key" on-click={ open("settings:network") }><text>Network settings</text></button>
            <button class="key" on-click={ copy("Hello from .qid") }><text>Copy a text</text></button>
        </grid>
    </window>
}
style key { width: 190; justify: center; background: surface-high; radius: 12; padding: 12 18; :hover { background: surface-highest } }
```

`launch("other.qid", folder)` starts another file from the same folder and passes it `folder`, which it finds in `arguments()`.

## Folders and files

`files.list(folder)` is what is in a folder, folders first. A list on the screen follows the folder by itself: a new picture shows up without a refresh.

```qid pictures.qid
app Pictures {
    let found = (files.list("~/Pictures") ?? []).filter(f => f.picture != nil)
    state shown = nil

    <window title="Pictures" width={640} height={420} background={surface} color={on-surface}>
        <scroll width="fill" height="fill" padding={16}>
            <grid columns={3} gap={12} width="fill">
                <each f in found key={f.path}>
                    <col gap={6} width="fill" on-click={ shown = f }>
                        <image height={120} width="fill" src={f.picture} fit="cover" radius={14} />
                        <row width="fill"><text size={12} lines={1} grow={1}>{f.name}</text><text size={12} color={on-surface-variant}>{size(f.size)}</text></row>
                    </col>
                </each>
            </grid>
        </scroll>
        <if when={shown != nil}>
            <box width="fill" height="fill" background={alpha(#000000, 0.8)} enter="fade 200ms" exit="fade 150ms" on-click={ shown = nil }>
                <image place="center" width="86%" height="86%" src={shown?.large} fit="contain" radius={14} />
            </box>
        </if>
    </window>
}
```

`files.copy`, `files.move` and `files.trash` work in the background. Nothing is ever written over, a second `notes.txt` becomes `notes 2.txt`, and `files.undo()` takes the last thing back. [Everything about files](/reference/files).

For a text of your own there are `read-file(path)` and `write-file(path, text)`.

> careful: Only an `app` can use files. A `shell`, which may be a theme from someone you don't know, cannot read or change them.

## Into a program of its own

`qidc emit` turns a `.qid` file into C, for a program that needs no `.qid` file next to it.

```bash
qidc emit hello.qid -o hello.c
```

Compile it and link with `-lqid -lquingui`.

---

## [Lessons] Panels for Quinland

> Make a bar, a panel that slides in, a launcher and widgets on the desktop.
> Online: https://qid-lang.vercel.app/learn/quinland-panels

In [Quinland](/quinland), everything around the windows is a `.qid` program: a `shell`. It has surfaces instead of windows. They share their state, because they are all part of the same program.

## A bar

```qid bar.qid
shell Bar {
    state open = false

    <surface edge="top" height={40} reserve={40} glass class="bar">
        <row place="left" height="fill" padding="0 14"><text size={13} lines={1} max-width={260}>{active?.title ?? "Desktop"}</text></row>
        <row place="center" height="fill" gap={8}>
            <each w in workspaces key={w.id}>
                <box width={w.active ? 26 : 8} height={8} radius="full" background={w.active ? on-surface : w.windows > 0 ? outline : outline-variant}
                     animate="width 300ms spring, background 200ms" on-click={ workspaces.go(w.id) } />
            </each>
        </row>
        <row place="right" height="fill" padding="0 8" gap={4}>
            <button class="chip" on-click={ audio.set-muted(not audio.muted) } on-scroll={ audio.set-volume(clamp(audio.volume + event.delta * 5, 0, 100)) }>
                <icon name={audio?.muted ? "volume-off" : "volume-up"} size={18} /><text size={13}>{audio?.volume}%</text>
            </button>
            <button class="chip" on-click={ open = not open }><text size={13} weight="medium">{time.format("HH:mm")}</text></button>
        </row>
    </surface>

    <surface open={open} edge="right" width={300} margin="52 12 12 12" class="panel" glass shadow="window"
             enter="slide 350ms emphasized" exit="slide 200ms" on-dismiss={ open = false }>
        <col padding={18} gap={14} width="fill">
            <text size={20} weight="bold">{time.format("dddd d MMMM")}</text>
            <if when={music != nil}>
                <row gap={12} width="fill" align="center">
                    <image src={music.picture} width={56} height={56} radius={12} />
                    <col grow={1}><text weight="semibold" lines={1}>{music.title}</text><text size={13} color={on-surface-variant} lines={1}>{music.artist}</text></col>
                    <button on-click={ music.toggle() }><icon name={music.playing ? "pause" : "play-arrow"} filled /></button>
                </row>
            </if>
            <divider />
            <row width="fill" align="center"><text>Do Not Disturb</text><spacer /><toggle value={quick.quiet} on-change={ quick.set("quiet", event.value) } /></row>
            <row width="fill" align="center"><text>Dark</text><spacer /><toggle value={theme.dark} on-change={ theme.set-dark(event.value) } /></row>
        </col>
    </surface>
}

style bar { background: alpha(surface, 0.78); color: on-surface }
style panel { background: alpha(surface, 0.86); color: on-surface; radius: 22 }
style chip { padding: 5 10; gap: 6; align: center; radius: full; :hover { background: alpha(on-surface, 0.1) } }
```

`edge` says which side of the screen it is on, and `reserve` keeps windows out of that many pixels. `margin` keeps it away from the edges.

Press the clock. `open={open}` shows and hides the second surface, `enter` and `exit` say how it comes and goes, and `on-dismiss` runs on Escape and on a press elsewhere.

`glass` blurs what is behind the panel. Give it a background that is a little see-through, or there is nothing to see. When blur is switched off, or without a GPU, Quin draws the panel solid.

## A launcher

```qid launcher.qid
shell Launcher {
    state open = true
    state typed = ""
    state at = 0
    let found = search(apps, typed, "name").slice(0, 6)

    on shortcut("super") { open = not open }
    watch typed { at = 0 }

    fn go(app) { launch(app.name); open = false; typed = "" }

    <surface edge="top" height={36} reserve={36} class="bar">
        <button place="left" padding="6 14" on-click={ open = not open }><icon name="search" size={18} /></button>
        <text place="center" size={13}>{time.format("ddd d MMM HH:mm")}</text>
    </surface>

    <surface open={open} edge="none" width={460} class="panel" glass focus="take" shadow="window" enter="pop 220ms" exit="fade 140ms" on-dismiss={ open = false }
             on-key={ if event.key == "down" { at = min(at + 1, found.length - 1) } else if event.key == "up" { at = max(at - 1, 0) } }>
        <col padding={12} gap={4} width="fill">
            <input bind={typed} autofocus placeholder="Search apps" width="fill" padding="12 14" size={17}
                   on-submit={ if found.length > 0 { go(found[at]) } else { web-search(typed) } } />
            <each a, i in found key={a.name}>
                <button class={i == at ? "app here" : "app"} on-enter={ at = i } on-click={ go(a) } animate="layout 180ms emphasized">
                    <image src={a.icon} width={28} height={28} /><text>{a.name}</text>
                </button>
            </each>
        </col>
    </surface>
}

style bar { background: surface; color: on-surface }
style panel { background: alpha(surface, 0.88); color: on-surface; radius: 22 }
style app { width: fill; justify: start; padding: 9 14; gap: 12; align: center; radius: 14 }
style here { background: alpha(on-surface, 0.1) }
```

`edge="none"` puts a surface in the middle. `focus="take"` gives it the keyboard, which it needs when you type in it. A bar should leave that alone: the default is `never`, and `click` takes the keyboard on a click.

`search(apps, typed, "name")` gives the best match first. `on-key` gets the keys an input has no use for as well, with their names in `event.key`: `up`, `down`, `enter`, `escape`, `tab` or a letter.

## Keys

`on shortcut("super")` runs when the Super key is pressed alone. `"super+e"` and `"super+shift+e"` are combinations, and any that [Quinland does not use itself](/quinland/keys) will do.

`volume-up`, `volume-down`, `volume-mute`, `music-toggle`, `music-next` and `music-previous` tell you that such a key was pressed. Quin has already done what it is for, so a theme only has to show it.

## Notifications and pop-ups

```qid popups.qid
shell Popups {
    state cards = []
    state volume-shown = false
    state count = 0

    // A shell that has "on notification" shows them itself, and Quin's own cards stay away.
    on notification { cards = ([event] + cards).slice(0, 3) }

    // The key has done its work already. This only shows it.
    on shortcut("volume-up") { show-volume() }
    on shortcut("volume-down") { show-volume() }
    fn show-volume() {
        volume-shown = true
        count += 1
        let mine = count
        after 1500ms { if mine == count { volume-shown = false } }
    }

    <surface edge="top" height={40} reserve={40} background={surface} color={on-surface}>
        <row place="center" height="fill" gap={8}>
            <button class="key" on-click={ count += 1; cards = ([{ id: "demo{count}", app: "Mail", title: "Message {count}", text: "Hello from a pop-up" }] + cards).slice(0, 3) }><text size={13}>Send a notification</text></button>
            <button class="key" on-click={ audio.set-volume(min(100, audio.volume + 5)); show-volume() }><text size={13}>Volume up</text></button>
        </row>
    </surface>

    <surface edge="right" width={320} margin="52 12 12 12" open={cards.length > 0}>
        <col gap={8} width="fill">
            <each c in cards key={c.id}>
                <row class="card" enter="slide-left 300ms emphasized" exit="fade 150ms" animate="layout 300ms emphasized">
                    <col grow={1} gap={2}><text size={12} color={on-surface-variant}>{c.app}</text><text weight="semibold" lines={1}>{c.title}</text><text size={13} lines={2}>{c.text}</text></col>
                    <button on-click={ cards = cards.filter(x => x.id != c.id) }><icon name="close" size={18} /></button>
                </row>
            </each>
        </col>
    </surface>

    <surface open={volume-shown} edge="bottom" width={260} height={48} margin={30} class="volume" enter="slide 250ms emphasized" exit="fade 200ms">
        <row place="center" gap={12} align="center">
            <icon name="volume-up" size={20} /><progress value={audio.volume} max={100} width={170} height={6} color={on-surface} animate="value 200ms" />
        </row>
    </surface>
}

style key { padding: 5 12; radius: full; background: surface-high; :hover { background: surface-highest } }
style card { width: fill; padding: 14; gap: 10; radius: 18; background: surface; color: on-surface }
style volume { background: surface; color: on-surface; radius: full }
```

A shell that has `on notification` shows notifications itself, and Quin's own cards stay away while it runs. `event` has `app`, `title`, `text` and `icon`. During Do Not Disturb they still arrive in the list `notifications`, but `on notification` does not run.

## On the desktop

```qid widgets.qid
shell Widgets {
    state place = load("clock", { x: 60, y: 70 })
    state held = nil

    <surface layer="bottom" edge="none" width="fill" height="fill">
        <box x={place.x} y={place.y} width={190} height={190} class="card" cursor="grab" animate="x 250ms spring, y 250ms spring"
             on-press={ held = { x: event.x, y: event.y } }
             on-drag={ place = { x: event.window-x - held.x, y: event.window-y - held.y } }
             on-release={ held = nil; save("clock", place) }>
            <box place="center" width={160} height={160} shape="cookie" background={primary-container}>
                <Hand angle={time.hour * 30 + time.minute / 2} long={38} wide={7} color={on-primary-container} />
                <Hand angle={time.minute * 6} long={56} wide={5} color={tertiary} />
                <box place="center" width={12} height={12} radius="full" background={on-primary-container} />
            </box>
        </box>

        <col place="bottom-left" margin={60} gap={2} color={#ffffff}>
            <text size={64} weight="bold">{time.format("HH:mm")}</text>
            <text size={18}>{time.format("dddd d MMMM")}</text>
        </col>

        <if when={weather != nil}>
            <row place="top-right" margin={60} class="card" padding={18} gap={14} align="center">
                <icon name={weather.icon} size={36} />
                <col><text size={24} weight="semibold">{weather.temperature}°</text><text size={13} color={on-surface-variant}>{weather.place}, {weather.text}</text></col>
            </row>
        </if>
    </surface>
}

// rotate turns a tag around its own middle, so the hand also has to move out from the centre.
component Hand(angle, long, wide, color) {
    <box place="center" x={sin(angle) * long / 2} y={0 - cos(angle) * long / 2} width={wide} height={long} rotate={angle} radius="full" background={color} />
}

style card { background: alpha(surface, 0.86); color: on-surface; radius: 28 }
```

`layer="bottom"` is below the windows. A surface there can be as large as the screen, because the pointer only notices the parts that have something in them. The clock can be dragged, and stays where you leave it.

## A window of its own

A shell can have ordinary windows too, for its settings for example.

```qid
shell WithSettings {
    state shown = false
    on shortcut("super+comma") { shown = true }

    <window open={shown} title="Settings" floating width={600} height={400} on-dismiss={ shown = false }>
        <row moves width="fill" height={44} padding="0 16"><text>Drag me here</text></row>
    </window>
}
```

`floating` keeps it above the tiles. It has no title bar, so give a tag `moves` to let the window be dragged by it.

## Try it on Quin

Panels only show in Quinland. `theme dev FOLDER` puts yours in place of the theme you have, and loads it again whenever you save. [Make a theme](/quinland/make-a-theme) goes through it — and check out the [Aurora 1.4.0 gallery & source walkthrough](/quinland/aurora) to see a complete real-world desktop written in `.qid`.

---

## [Lessons] Thinking in algorithms & Big-O

> Learn how to break down any logic problem in 5 steps and compare algorithm speed (O(1), O(log n), O(n), O(n log n), O(n²)) visually — no heavy math required.
> Online: https://qid-lang.vercel.app/learn/dsa-foundations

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

| Name | Description |
| --- | --- |
| `O(1) — Constant` | Same number of steps no matter how huge `n` is (e.g. `list[0]`, `map[key]`). |
| `O(log n) — Logarithmic` | Cuts the remaining work in half every step! 1,000,000 items takes ~20 steps (Binary Search). |
| `O(n) — Linear` | Checks each item once (e.g. finding the max in an unsorted list). |
| `O(n log n) — Log-linear` | Fast sorting sweet spot (Merge Sort, Quick Sort, Heap Sort). |
| `O(n²) — Quadratic` | A loop inside a loop comparing pairs (Bubble/Selection/Insertion Sort). Slow for large `n`! |

## Watch growth rates diverge live

Slide `n` from `8` up to `512` and watch how **Binary Search** barely moves while **O(n²)** explodes:

```qid big-o-compare.qid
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

```qid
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

---

## [Lessons] Core data structures & patterns

> Master the everyday tools behind 80% of coding problems — frequency maps, stacks, queues, linked lists, prefix sums, two pointers, and sliding windows.
> Online: https://qid-lang.vercel.app/learn/dsa-patterns

Most hard-looking problems collapse into 20 lines of code once you pick the **right data structure** or **array pattern**.

## Choosing the right structure

| Name | Description |
| --- | --- |
| `List `[a, b, c]`` | Ordered collection. Instant read by index (`list[i]`), fast `push`/`pop` at the end. |
| `Record `{ k: v }` (Hash Map)` | Key → value lookup. Great for frequency counts, grouping, caching, and deduplication. |
| `Stack (LIFO)` | Last in, first out (`push` + `pop`). Perfect for undo history, nested brackets, DFS, and expression evaluation. |
| `Queue (FIFO)` | First in, first out (`push` + `remove(0)`). Perfect for BFS shortest path, task scheduling, and rate limits. |
| `Linked List` | Nodes `{ value, next }` chained together. Instant insert/delete at the head. |
| `Heap / Priority Queue` | Always hands you the smallest (or largest) item quickly — powers Dijkstra and scheduling. |

## Pattern 1: Stack (bracket matching)

Whenever items **open and close in reverse order** (`({[]})`), reach for a stack. Push every opener; on every closer, check that the top of the stack matches!

```qid bracket-stack.qid
app BracketChecker {
    state expr = "({{[a + b] * c}})"

    fn opener-for(ch) {
        if ch == ")" { return "(" }
        else if ch == "]" { return "[" }
        else if ch == "}}" { return "{{" }
        return nil
    }

    fn check-brackets(text) {
        let stack = []
        for i in range(text.length) {
            let ch = text[i]
            let need = opener-for(ch)
            if ch == "(" or ch == "[" or ch == "{{" {
                stack.push(ch)
            } else if need != nil {
                if stack.length == 0 or stack.last != need {
                    return { ok: false, msg: "Mismatch near '{ch}' at position {i}" }
                }
                stack.pop()
            }
        }
        if stack.length > 0 {
            return { ok: false, msg: "Unclosed '{stack.last}' remaining on stack" }
        }
        return { ok: true, msg: "Balanced! Every opener matched cleanly." }
    }

    let status = check-brackets(expr)

    <window title="Stack bracket checker" width={540} height={220} background={surface} color={on-surface}>
        <col width="fill" height="fill" padding={22} gap={12} justify="center">
            <input bind={expr} width="fill" font="mono" padding="10 14" radius={10} background={surface-low} />
            <row gap={8} align="center" padding={12} radius={10} background={status.ok ? primary-container : error-container}>
                <icon name={status.ok ? "check-circle" : "error"} filled size={18} color={status.ok ? on-primary-container : on-error-container} />
                <text size={13} color={status.ok ? on-primary-container : on-error-container}>{status.msg}</text>
            </row>
            <row gap={6} wrap>
                <each ex in ["([a+b]*c)", "([)]", "((a+b)", "[(1, 2)]"] key={ex}>
                    <button class="chip" on-click={ expr = ex }><text font="mono" size={11}>{ex}</text></button>
                </each>
            </row>
        </col>
    </window>
}
style chip { padding: 4 10; radius: full; background: surface-high; :hover { background: surface-highest } }
```

## Pattern 2: Sliding window (`O(n)` instead of `O(n²)`)

To find the best sum of `k` **consecutive** items, never re-sum the whole window from scratch! Add the new item entering on the right, subtract the old item leaving on the left:

```qid sliding-window.qid
app SlidingWindow {
    state k = 3
    let nums = [4, 2, 7, 1, 8, 3, 6, 2, 5]

    fn best-window(list, size) {
        let win = floor(size)
        let sum = 0
        for i in range(win) { sum += list[i] }
        let best = sum
        let best-at = 0
        for i in range(win, list.length - 1) {
            sum = sum + list[i] - list[i - win]
            if sum > best { best = sum; best-at = i - win + 1 }
        }
        return { sum: best, at: best-at }
    }

    let ans = best-window(nums, k)

    <window title="Sliding window max sum" width={560} height={240} background={surface} color={on-surface}>
        <col width="fill" height="fill" padding={22} gap={14} justify="center">
            <row width="fill" gap={12} align="center">
                <text width={86} size={13}>Window k = {floor(k)}</text>
                <slider bind={k} min={1} max={6} step={1} grow={1} />
                <text font="mono" size={13} color={primary} weight="bold">Best sum: {ans.sum}</text>
            </row>
            <row width="fill" gap={8} justify="center">
                <each v, i in nums key={i}>
                    <box width={46} height={54} radius={10} animate="background 180ms emphasized"
                         background={i >= ans.at and i < ans.at + floor(k) ? primary : surface-low}>
                        <text place="center" font="mono" size={18} weight="bold"
                              color={i >= ans.at and i < ans.at + floor(k) ? on-primary : on-surface}>{v}</text>
                    </box>
                </each>
            </row>
            <text text-align="center" size={12} color={on-surface-variant}>Best window starts at index {ans.at} (highlighted in primary).</text>
        </col>
    </window>
}
```

## Pattern 3: Two pointers & Prefix sums

- **Two pointers**: put `left = 0` and `right = list.length - 1` on a sorted list to find a target pair in `O(n)` instead of `O(n²)`.
- **Prefix sums**: precompute running totals once in `O(n)` so any range sum `sum(l..r)` takes `O(1)`.
- **Frequency map**: count occurrences with a record (`counts[x] = (counts[x] ?? 0) + 1`).

## Step through these in the Algorithm Lab

- [Stack & Queue](/logic-lab?lab=stack) · [Hash Map](/logic-lab?lab=hash) · [Linked List](/logic-lab?lab=linked) · [Min Heap](/logic-lab?lab=heap)
- [Two Pointers](/logic-lab?lab=pointers) · [Sliding Window](/logic-lab?lab=window) · [Prefix Sums](/logic-lab?lab=prefix-sums) · [Balanced Brackets](/logic-lab?lab=brackets) · [Next Greater](/logic-lab?lab=next-greater) · [Tortoise & Hare](/logic-lab?lab=tortoise-hare) · [LRU Cache](/logic-lab?lab=lru-cache)

---

## [Lessons] Recursion, trees & graphs

> Learn how recursion really works, traverse binary trees, and solve graph problems with BFS, DFS, Dijkstra, Union-Find, and Topological Sort.
> Online: https://qid-lang.vercel.app/learn/dsa-trees-graphs

Once you understand **recursion** and **queues/stacks**, an entire world of real-world problems opens up: file folders, family trees, web links, maps, dependencies, and shortest paths.

## How recursion works (two rules!)

A recursive function calls **itself** on a smaller version of the same problem:
1. **Base case** — when to stop (forgetting this causes infinite recursion!).
2. **Recursive step** — shrink the input so you move closer to the base case.

```qid
fn sum-to(n) {
    if n <= 0 { return 0 }          // base case
    return n + sum-to(n - 1)        // smaller problem
}
```

> note: `.qid` supports up to **200 recursive calls deep** before stopping safely with a clear error naming the line.

## Trees & the 3 classic traversals

A tree node in `.qid` is just a record: `{ value: 4, left: ..., right: ... }`:

| Name | Description |
| --- | --- |
| `Pre-order` | Visit **root** first, then left, then right — great for cloning/saving a tree. |
| `In-order` | Visit left, then **root**, then right — prints a Binary Search Tree in **sorted order**! |
| `Post-order` | Visit left, then right, then **root** — great for deleting folders or evaluating expressions. |

## Graphs: BFS vs DFS

Represent a graph cleanly as a record mapping each node to its list of neighbors:
`{ A: ["B", "C"], B: ["D", "E"], C: ["F"], D: [], E: ["F"], F: [] }`

- **BFS (Breadth-First Search)** uses a **Queue** — visits layer by layer and guarantees the **shortest path** when all edges cost the same!
- **DFS (Depth-First Search)** uses a **Stack** (or recursion) — dives deep down one branch before backtracking.

```qid bfs-dfs-demo.qid
app BfsDfs {
    state mode = "bfs"
    state start = "A"

    let graph = {
        A: ["B", "C"],
        B: ["D", "E"],
        C: ["F"],
        D: [],
        E: ["F"],
        F: []
    }

    fn traverse(kind, first) {
        let seen = []
        let order = []
        let bag = [first]
        while bag.length > 0 {
            let u = kind == "bfs" ? bag.first : bag.pop()
            if kind == "bfs" { bag.remove(0) }
            if seen.contains(u) { continue }
            seen.push(u)
            order.push(u)
            let next = graph[u] ?? []
            for v in (kind == "bfs" ? next : next.reverse()) {
                if not seen.contains(v) { bag.push(v) }
            }
        }
        return order
    }

    let order = traverse(mode, start)

    <window title="BFS vs DFS traversal" width={560} height={260} background={surface} color={on-surface}>
        <col width="fill" height="fill" padding={22} gap={14} justify="center">
            <row width="fill" gap={8} align="center">
                <button class={mode == "bfs" ? "pill on" : "pill"} on-click={ mode = "bfs" }><text size={12}>BFS (queue)</text></button>
                <button class={mode == "dfs" ? "pill on" : "pill"} on-click={ mode = "dfs" }><text size={12}>DFS (stack)</text></button>
                <spacer />
                <text size={12} color={on-surface-variant}>start:</text>
                <each node in ["A", "B", "C"] key={node}>
                    <button class={start == node ? "pill on" : "pill"} on-click={ start = node }><text size={12}>{node}</text></button>
                </each>
            </row>
            <row gap={8} align="center" justify="center" padding={16} radius={12} background={surface-low}>
                <each n, i in order key={n}>
                    <row gap={8} align="center">
                        <box width={42} height={42} radius={12} background={i == 0 ? primary : primary-container}>
                            <text place="center" weight="bold" color={i == 0 ? on-primary : on-primary-container}>{n}</text>
                        </box>
                        <if when={i < order.length - 1}><icon name="arrow-forward" size={16} color={on-surface-variant} /></if>
                    </row>
                </each>
            </row>
            <text text-align="center" size={12} color={on-surface-variant}>
                {mode == "bfs" ? "BFS visits level by level (closest nodes first)." : "DFS explores as deep as possible before backing up."}
            </text>
        </col>
    </window>
}
style pill { padding: 6 12; radius: full; background: surface-high; :hover { background: surface-highest } }
style on { background: primary; color: on-primary; :hover { background: primary } }
```

## Beyond basics: advanced graph & tree tools

- **Dijkstra's algorithm** — shortest path when roads/edges have different weights.
- **A\*** — Dijkstra plus a smart heuristic pointing toward the goal.
- **Topological Sort** — orders tasks when some must finish before others (build systems, course prerequisites).
- **Union-Find (Disjoint Sets)** — answers "are A and B connected?" almost instantly, powers Kruskal's MST.
- **Trie** — prefix tree powering instant autocomplete.

## Step through these in the Algorithm Lab

- [BST Search](/logic-lab?lab=bst) · [In-Order](/logic-lab?lab=inorder) · [Pre-Order](/logic-lab?lab=preorder) · [Post-Order](/logic-lab?lab=postorder) · [Trie](/logic-lab?lab=trie)
- [BFS](/logic-lab?lab=bfs) · [DFS](/logic-lab?lab=dfs) · [Dijkstra](/logic-lab?lab=dijkstra) · [A* Pathfinding](/logic-lab?lab=astar) · [Flood Fill](/logic-lab?lab=flood) · [Topological Sort](/logic-lab?lab=topological-sort) · [Union-Find](/logic-lab?lab=union-find) · [Kruskal MST](/logic-lab?lab=kruskal) · [Tower of Hanoi](/logic-lab?lab=hanoi)

---

## [Lessons] Dynamic programming & backtracking

> Solve optimization and puzzle problems systematically with bottom-up DP tables, Kadane's algorithm, backtracking (try, recurse, undo), and string/math techniques.
> Online: https://qid-lang.vercel.app/learn/dsa-dp-backtracking

These are the two "boss-level" problem-solving paradigms — and both follow a tiny, learnable blueprint.

## Dynamic Programming (DP): remember, don't recompute

When naive recursion solves the **exact same subproblem** over and over (like `fib(5)` recomputing `fib(3)` twice and `fib(2)` three times), save each answer in a table and build from `0` up to `n`!

The **3-step DP recipe**:
1. **Define the table**: what does `dp[i]` mean in plain English?
2. **Base case**: fill in `dp[0]` (the smallest obvious answer).
3. **Transition**: write the formula for `dp[i]` using earlier answers.

### Live DP demo: Minimum Coins (Coin Change)

Given coins `[1, 3, 4]`, what is the fewest coins needed to make `amount`? Watch every cell `dp[i]` build on the earlier cells:

```qid dp-coins.qid
app CoinChangeDP {
    state target = 10
    let coins = [1, 3, 4]

    fn build-table(amount) {
        let big = 999
        let dp = [0]
        for a in range(1, floor(amount)) {
            let best = big
            for c in coins {
                if a - c >= 0 and dp[a - c] + 1 < best {
                    best = dp[a - c] + 1
                }
            }
            dp.push(best)
        }
        return dp
    }

    let table = build-table(target)
    let answer = table.last

    <window title="Bottom-up DP: minimum coins [1, 3, 4]" width={580} height={260} background={surface} color={on-surface}>
        <col width="fill" height="fill" padding={22} gap={14} justify="center">
            <row width="fill" gap={12} align="center">
                <text width={92} size={13}>Target = {floor(target)}</text>
                <slider bind={target} min={1} max={12} step={1} grow={1} />
                <text font="mono" size={13} weight="bold" color={primary}>Min coins: {answer}</text>
            </row>
            <row gap={6} wrap justify="center" padding={14} radius={12} background={surface-low}>
                <each val, i in table key={i}>
                    <col width={38} padding="6 4" align="center" radius={8} background={i == floor(target) ? primary : surface-high}>
                        <text size={10} color={i == floor(target) ? on-primary : on-surface-variant}>{i}</text>
                        <text font="mono" size={14} weight="bold" color={i == floor(target) ? on-primary : on-surface}>{val}</text>
                    </col>
                </each>
            </row>
            <text text-align="center" size={12} color={on-surface-variant}>Notice greedy picks 4+1+1 (3 coins) for 6, while DP finds 3+3 (2 coins)!</text>
        </col>
    </window>
}
```

## Kadane's algorithm (`O(n)` DP in 4 lines)

To find the maximum sum of any contiguous slice (even with negative numbers!), at each element decide: **extend the current streak**, or **start fresh here**?

```qid kadane-demo.qid
app KadaneDemo {
    state mode = 0
    let sets = [
        [-2, 1, -3, 4, -1, 2, 1, -5, 4],
        [5, -2, 3, -8, 6, 4, -1, 2],
        [-5, -2, -8, -1, -4]
    ]
    let arr = sets[mode]

    fn solve(list) {
        let cur = list[0]
        let best = list[0]
        let start = 0; let best-s = 0; let best-e = 0
        for i in range(1, list.length - 1) {
            if list[i] > cur + list[i] { cur = list[i]; start = i }
            else { cur = cur + list[i] }
            if cur > best { best = cur; best-s = start; best-e = i }
        }
        return { best: best, s: best-s, e: best-e }
    }

    let ans = solve(arr)

    <window title="Kadane's max subarray" width={560} height={240} background={surface} color={on-surface}>
        <col width="fill" height="fill" padding={22} gap={14} justify="center">
            <row gap={8} align="center">
                <each i in [0, 1, 2] key={i}>
                    <button class={mode == i ? "pill on" : "pill"} on-click={ mode = i }><text size={12}>Example {i + 1}</text></button>
                </each>
                <spacer />
                <text font="mono" size={13} weight="bold" color={primary}>Max sum: {ans.best}</text>
            </row>
            <row gap={6} justify="center">
                <each v, i in arr key={i}>
                    <box width={48} height={52} radius={10} animate="background 180ms emphasized"
                         background={i >= ans.s and i <= ans.e ? primary : surface-low}>
                        <text place="center" font="mono" size={16} weight="bold"
                              color={i >= ans.s and i <= ans.e ? on-primary : on-surface}>{v}</text>
                    </box>
                </each>
            </row>
        </col>
    </window>
}
style pill { padding: 5 12; radius: full; background: surface-high }
style on { background: primary; color: on-primary }
```

## Backtracking: try → recurse → undo

For puzzles where you search through choices (mazes, Sudoku, N-Queens, subsets):

```qid
fn subsets(nums, i, chosen, out) {
    if i == nums.length { out.push(chosen); return out }
    out = subsets(nums, i + 1, chosen, out)               // skip nums[i]
    out = subsets(nums, i + 1, chosen + [nums[i]], out)   // take nums[i]
    return out
}
```

Because lists in `.qid` are **value types**, passing `chosen + [nums[i]]` never corrupts the earlier branch!

## Recommended practice ladder in the Algorithm Lab

- **Warm-up (DP & Arrays)**: [Fibonacci DP](/logic-lab?lab=dp) · [Kadane](/logic-lab?lab=kadane) · [0/1 Knapsack](/logic-lab?lab=knapsack) · [Edit Distance](/logic-lab?lab=edit-distance)
- **Backtracking & Puzzles**: [Subsets](/logic-lab?lab=subsets) · [N-Queens](/logic-lab?lab=queens) · [Maze Solving](/logic-lab?lab=maze) · [Game of Life](/logic-lab?lab=game-of-life)
- **Strings, Math & Sorting**: [KMP String Match](/logic-lab?lab=kmp) · [Prime Sieve](/logic-lab?lab=sieve) · [Fast Power](/logic-lab?lab=power) · [RPN Calculator](/logic-lab?lab=rpn) · [Radix Sort](/logic-lab?lab=radix-sort)

---

## [Lessons] State machines & predictable flows

> Eliminate impossible UI bugs by replacing tangled boolean flags with explicit finite state machines and guarded transition tables.
> Online: https://qid-lang.vercel.app/learn/pro-state-machines

Beginner apps often accumulate booleans like `loading`, `error`, `saved`, and `retrying`. With 4 booleans, there are **16 possible combinations** — most of them impossible (like `loading == true` *and* `error == true` *and* `saved == true`).

A **finite state machine (FSM)** fixes that forever: your app is always in **exactly one named state**, and only **explicitly allowed events** can move it to the next state.

## The transition table pattern in `.qid`

Because `.qid` has no `switch`/`case` keyword, a **nested record** maps `current-state → event → next-state` cleanly:

```qid
let transitions = {
    idle:    { start: "uploading" },
    uploading: { succeed: "done", fail: "error", cancel: "idle" },
    error:   { retry: "uploading", cancel: "idle" },
    done:    { reset: "idle" }
}
```

## Live interactive state machine

Click any event button — **allowed** transitions move the machine and log the step, while **invalid** transitions stay safely ignored:

```qid fsm-demo.qid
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

---

## [Lessons] Higher-order functions & pipelines

> Write cleaner, bug-resistant code by passing functions as values, building reusable transforms, and chaining map/filter/sort pipelines with live previews.
> Online: https://qid-lang.vercel.app/learn/pro-functional

Senior developers avoid deeply nested `for`/`if` spaghetti by treating **functions as data**: pass small single-purpose functions into `.filter()`, `.map()`, and `.sort()` so every transformation reads like plain English.

## Functions that return functions (factories)

A function can return another function that **remembers** the configuration it was built with (a **closure**):

```qid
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

```qid pipeline-demo.qid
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

---

## [Lessons] Immutability, undo/redo & architecture

> Turn .qid's copy-on-assign value semantics into effortless time-travel Undo/Redo, command logs, and clean multi-file app architecture.
> Online: https://qid-lang.vercel.app/learn/pro-architecture

In most languages, building Undo/Redo requires tedious cloning libraries to stop old snapshots from mutating when you edit the current state. In `.qid`, **lists and records are already value types** — pushing `items` onto a `past` list saves an immutable snapshot automatically!

## Time-travel Undo/Redo in 12 lines

Keep three variables:
- `past`: list of previous snapshots
- `present`: current state
- `future`: snapshots popped by Undo (cleared on any new edit)

```qid undo-redo.qid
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

```qid
use "styles.qid"
use "logic.qid"
use "components.qid"
```

That exact architecture powers Quin OS's own **Aurora 1.4.0** desktop theme (14 focused `.qid` files sharing `parts.qid`).

---

## [Lessons] Caching, debouncing & performance

> Keep real apps instant at scale using debouncing (after), memoization caches, smart derived values, and responsive layouts with live dynamic previews.
> Online: https://qid-lang.vercel.app/learn/pro-performance

Fast apps rarely come from clever micro-tricks — they come from **not doing unnecessary work**. Here are the three highest-impact techniques used in production UIs.

## 1. Debouncing (wait until the user stops typing)

If you search a large database or save to disk on **every single keystroke**, typing 10 characters triggers 10 expensive jobs. **Debouncing** waits until there is a short pause (e.g. `400ms`), then runs **once**.

In `.qid`, write a debounce in 4 lines using `watch` + `after`:

```qid debounce-demo.qid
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

```qid memo-demo.qid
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

---

## [Lessons] How a .qid program runs

> What happens between saving a file and seeing it, and why only a part of the screen is drawn again.
> Online: https://qid-lang.vercel.app/learn/how-it-works

## From a file to the screen

1. `qid` reads the file, and the ones it brings in with `use`.
2. It checks all of it: unknown tags, properties, names and colours, and tags that are not closed. With a mistake, nothing starts.
3. It works out the values, builds the tags and gives each its place.
4. It draws them. For a `shell` it asks Quinland for panels, for an `app` it opens a window.

After that it waits. A program in which nothing happens uses no processor time.

## When something changes

The engine remembers which part of the program has read which value. When `count` changes, it works out again only what used `count`, and draws again only the piece of the screen where that is. That is why you never have to say "draw", and why there is no difference between your own state and a value such as `time`.

A desktop value that no one reads is never fetched.

## Movement

An `animate` runs in the engine at the speed of the screen. When a whole panel comes or goes, Quin's compositor moves the finished picture, so a large panel slides as smoothly as a small one.

## Without the file

`qidc emit file.qid -o out.c` puts the program and the engine's start into C. Compile that and link with `-lqid -lquingui`, and you have an ordinary program.

## In this browser

This site has the same engine, compiled to WebAssembly: the same reader, checker, layout and drawing. Only the desktop around it is a pretend one. So what you see here is what you get on Quin, apart from the music, the weather, the windows and the files, which are made up.

Your programs stay in your browser. When you share one from the playground, its text is in the part of the address after `#`, which browsers do not send to the server.

---

## [Quinland] Keys and mouse

> Everything the keyboard and the mouse do in Quinland.
> Online: https://qid-lang.vercel.app/quinland/keys

Super is the Windows key.

## Windows

| Name | Description |
| --- | --- |
| `Super+Return` | open a terminal |
| `Super+Q` | close the window you are in |
| `Super+arrow, or Super with H, J or K` | go to the window on that side |
| `Super+Shift+arrow` | swap the two windows |
| `Super+Space` | let the window float, or put it back between the others |
| `Super+F` | fill the screen with it |
| `Super+Shift+F` | fill everything but the bar |
| `Super+T` | change between the two ways of tiling |

In the first way of tiling, a new window halves the one you are in. In the second, one large window has the others beside it.

## Workspaces

| Name | Description |
| --- | --- |
| `Super+1 to Super+8` | go to that workspace |
| `Super+Shift+1 to Super+Shift+8` | take the window there with you |

## The rest

| Name | Description |
| --- | --- |
| `Super+V` | the clipboard |
| `Super+Shift+S` | a screenshot |
| `Super+Shift+R` | record the screen |
| `Super+L` | lock |
| `Super+Shift+C` | read the settings file again |
| `Super+Shift+E` | go back to Quin Desktop |

The volume and music keys of the keyboard work too.

## Keys that belong to the theme

A key with Super that is not in the lists above goes to the theme. In Aurora these are:

| Name | Description |
| --- | --- |
| `Super, alone` | the overview, with search |
| `Super+E` | the file manager |
| `Super+W` | the wallpaper picker |
| `Super+Escape` | the power screen |

## The mouse

- Drag the space between two windows to resize them.
- Hold Super and drag a window with the left button to put it somewhere else.
- Hold Super and drag it with the right button to resize it.

## Other keys

You can give any key something to do in [the settings file](/quinland/settings), without a theme.

---

## [Quinland] Settings and terminal

> Gaps, borders, your own keys, rules for windows, and the commands that do the same from a script.
> Online: https://qid-lang.vercel.app/quinland/settings

Settings > QuinLand has the layout, gaps, borders, title bars and themes. They are kept in a file you can also edit.

## The settings file

```text ~/.config/quinland/shell.json
{
  "layout": "dwindle",
  "gaps_in": 6,
  "gaps_out": 10,
  "border_width": 2,
  "border_corner": 14,
  "bind": "super+n=exec:/bin/r3_notepad.elf",
  "bind": "super+b=event:sidebar",
  "rule": "Calculator:float",
  "autostart": "/bin/terminal.elf"
}
```

Save it and press Super+Shift+C to load it.

| Name | Description |
| --- | --- |
| `layout` | `dwindle` halves the window you are in, `master` has one large window with the others beside it, `float` does not tile |
| `gaps_in` | the space between windows, in pixels |
| `gaps_out` | the space around all of them |
| `border_width` | the thickness of the border |
| `border_corner` | how round the corners are |
| `bind` | gives a key something to do. It can be there many times |
| `rule` | what to do with windows that have a certain title |
| `autostart` | a program to start with Quinland |

## Your own keys

A `bind` is a key, an equals sign, and one of these:

| Name | Description |
| --- | --- |
| `exec:PROGRAM` | start a program |
| `kill` | close the window |
| `float, fullscreen, maximise` | the same as the keys for them |
| `layout` | change the way of tiling |
| `focus:left` | go to the window on that side. Also `right`, `up` and `down` |
| `swap:left` | swap with the window on that side |
| `ws:N` | go to a workspace. They count from 0 here |
| `move_ws:N` | take the window to a workspace |
| `reload` | read this file again |
| `lock, screenshot, record, clipboard` | what their names say |
| `session:quin` | go back to Quin Desktop |
| `event:NAME` | tell the theme, which waits for it with `on shortcut("NAME")` |

## Rules for windows

A `rule` is a text from the title of a window, a colon, and `float`, `fullscreen` or `ws:N`. `"Calculator:float"` lets every calculator float.

> note: A theme lays its own window settings over yours while it is in use, and yours come back when you leave it. What you change meanwhile is kept.

## From the terminal

| Name | Description |
| --- | --- |
| `qctl shell status` | what is going on, for scripts |
| `qctl shell session quinland` | go to Quinland. `quin` goes back |
| `qctl shell layout dwindle` | or `master`, or `float` |
| `qctl shell gaps 6 10` | between windows, and around them |
| `qctl shell border 2 14 8FD694 2A3A2E` | thickness, corners, the colour of the window in use and of the others |
| `qctl shell ws 2` | go to the third workspace |
| `qctl shell move 2` | take the window there |
| `qctl shell float` | also `fullscreen` and `kill` |
| `qctl shell titlebar 0` | no title bars. `1` brings them back |
| `qctl shell layers` | the panels on the screen |
| `qctl shell reload` | read the settings file again |

---

## [Quinland] Aurora

> The theme that comes with Quin. What is in it, and how to make it yours.
> Online: https://qid-lang.vercel.app/quinland/aurora

Aurora has a bar, an overview with search, a dock, a sidebar, widgets on the desktop, pop-ups, a wallpaper picker, a power screen, its own settings and its own file manager. All of it is in `.qid`, and its colours come from your wallpaper.

![Aurora 1.4.0 running on Quin OS — top bar, shaped analog clock, weather, week calendar, greeting, system stats, music player and bottom audio visualizer.](/images/aurora/preview.png)

```bash
theme use aurora
```

## Gallery

Every panel below is rendered directly from Aurora 1.4.0's real `.qid` source files (`bar.qid`, `overview.qid`, `sidebar.qid`, `settings.qid`, `power.qid`, `files.qid`) using the same engine that powers this site.

- **Desktop & widgets** (https://qid-lang.vercel.app/images/aurora/desktop.png): `shell.qid`, `bar.qid`, and `widgets.qid` — dynamic wallpaper colors with live CPU, memory, disk, clock, weather, and media cards.
- **Overview & search** (https://qid-lang.vercel.app/images/aurora/overview.png): `overview.qid` (press Super) — search apps or calculate sums, and jump across workspaces.
- **Quick sidebar** (https://qid-lang.vercel.app/images/aurora/sidebar.png): `sidebar.qid` — quick toggles, volume slider, notifications, and calendar.
- **Aurora settings** (https://qid-lang.vercel.app/images/aurora/settings.png): `settings.qid` — live light/dark switch, wallpaper accent palette, bar edge/style, dock, and desktop widget controls.
- **Power screen** (https://qid-lang.vercel.app/images/aurora/power.png): `power.qid` (Super+Escape) — lock, suspend, sign out, monitor, restart, and power off.
- **File manager** (https://qid-lang.vercel.app/images/aurora/files.png): `files.qid` & `file-parts.qid` (Super+E) — standalone `.qid` app with image thumbnails, grid/list view, search, and Trash.

## Using it

- Press Super for the overview. It shows your workspaces and windows, and typing searches.
- The dock comes when the pointer touches the bottom edge, and stays while a workspace is empty. Drag its icons to put them in another order, and right-click one to keep it there or take it out.
- Scroll on the bar to change the volume.
- Drag the widgets on the desktop to where you want them.
- Super+E is the file manager, Super+W the wallpaper picker, Super+Escape the power screen.

Its own settings window has the place and style of the bar, what is in it, the dock, the widgets and the pop-ups.

## Changing it

Make a copy, and look at it while you change it:

```bash
cp -r /etc/quinland/themes/aurora ~/mine
```

```bash
theme dev ~/mine
```

Save a file and the screen follows. When there is a mistake you get its file and line, and what was running stays. Ctrl+C brings back the theme you had.

When you like it, change the name in `theme.json` and install it:

```bash
theme install ~/mine
```

## What is where

| Name | Description |
| --- | --- |
| `shell.qid` | puts everything together: which panels there are, what the Super key does, and what is remembered |
| `bar.qid` | the parts of the bar: `Spaces`, `Load`, `Player`, `Clock`, `Tools`, `Status` |
| `overview.qid` | the overview and the search |
| `sidebar.qid` | the panel on the right: `Tile`, `Notes`, `Mixer` |
| `widgets.qid` | on the desktop: `DialClock`, `Weather`, `Week`, `Person`, `Machine`, `Song` |
| `popups.qid` | what shows up by itself: `VolumePop`, `SongPop`, `Toasts`, and `Seek`, the place in a song |
| `dock.qid` | the dock. `Program` is one icon with its windows and its menu |
| `wallpapers.qid` | the wallpaper picker |
| `power.qid` | the power screen |
| `settings.qid` | the settings window: `Section`, `Line`, `Switch`, `Choice`, `Stepper` |
| `files.qid` | the file manager, a program of its own |
| `file-parts.qid` | what the file manager is made of: `Place`, `Card`, `Entry`, `About`, `Menu` |
| `parts.qid` | the styles and functions they share |

## Things to try

**Squarer panels.** In `parts.qid`, change `radius: 22` in `style panel`. It is the look of every panel.

**Something out of the bar.** Remove its tag in `shell.qid`. `<Clock ... />` is the clock.

**A button in the bar.** Put it in `Tools` in `bar.qid`, next to the others:

```qid
<button class="chip" on-click={ launch("Notepad") }><icon name="edit" size={18} /></button>
```

**A key.** Add a line to `shell.qid`. Any key with Super works that Quinland does not use itself:

```qid
on shortcut("super+n") { launch("Notepad") }
```

**A switch in the settings.** Use the component that is there. `prefs` is what Aurora remembers, and `set` changes and saves it:

```qid
<Switch icon="schedule" name="Show the seconds" on={prefs.clock-seconds} change={v => { set("clock-seconds", v) }} />
```

**A line in the file manager's menu.** Add it to the list in `offers` in `files.qid`: an icon, the words, and what it does.

```qid
["print", "Print", () => { launch("/bin/r3_print.elf", f.path) }]
```

---

## [Quinland] Using themes

> Install, switch, update and remove themes, and what to do when one does not work.
> Online: https://qid-lang.vercel.app/quinland/themes

A theme changes how Quinland looks and what is on the screen: the wallpaper, how windows are spaced and framed, and the bar and panels. Quin Desktop is never touched by a theme.

## The commands

| Name | Description |
| --- | --- |
| `theme install garden` | get one from the store and use it |
| `theme install owner/repo` | get one from GitHub and use it |
| `theme install ./mine` | install a folder of your own |
| `theme list` | what is installed, and which is in use |
| `theme use NAME` | switch |
| `theme off` | no theme |
| `theme update` | get new versions of all of them |
| `theme remove NAME` | take one away |
| `theme log` | what a theme that stopped has said |

Add `--only` to install without switching. Settings > QuinLand shows the installed themes with pictures. Click one to use it.

## Where a theme comes from

Themes from the store are signed packages, checked before they are installed.

> careful: A theme from GitHub is a program written by whoever owns that repository. It runs as you and can do what you can do, and nobody has checked it. `theme install` says so and waits for a yes. `--yes` answers in advance.

The language keeps a theme's panels away from your files: a `shell` has no way to read or change them. But a theme can bring programs of its own, and those can.

## When a theme does not work

A theme is checked completely before anything changes. If it has a mistake, the file and line are shown, and the theme you had stays.

If a theme closes twice in its first seconds, the one from before comes back. After an update, that is the version from before the update. `theme log` has what it said.

If you are left without a bar, Super+Return still opens a terminal. Type `theme use aurora` there.

## Your own settings

The window settings of a theme are laid over yours, and yours come back when you leave it. Something you change while a theme is in use, such as the gaps or the wallpaper, is kept.

---

## [Quinland] Make a theme

> Start from a small working theme, watch it change as you save, and share it.
> Online: https://qid-lang.vercel.app/quinland/make-a-theme

You need to know a little of the language first. [Your first window](/learn/easy-basics) and [Panels for Quinland](/learn/quinland-panels) are enough.

## Start

```bash
theme new mine
```

```bash
theme dev mine
```

`theme new` makes a folder with a small working theme. `theme dev` shows it, and loads it again each time you save a file. A mistake is printed with its line, and what was running stays until it is put right. Ctrl+C brings your own theme back.

## What is in the folder

| Name | Description |
| --- | --- |
| `theme.json` | its name and settings |
| `shell.qid` | the bar and panels. It may be left out |
| `parts.qid` | more `.qid` files, if you like, brought in with `use "parts.qid"` |
| `wallpaper.png` | and whatever else it uses |

A theme can have programs of its own next to its panels. Aurora's file manager is `files.qid`, an `app`, started with `launch("files.qid")`.

## theme.json

Only `name` is needed.

```text theme.json
{
  "name": "Garden",
  "version": "1.0.0",
  "author": "Someone",
  "summary": "A bar and a panel.",
  "preview": "preview.png",
  "wallpaper": "wallpaper.png",
  "windows": {
    "layout": "split",
    "gaps-in": 6,
    "gaps-out": 10,
    "border": 2,
    "radius": 14,
    "active-border": "#8FD694",
    "inactive-border": "#2A3A2E"
  }
}
```

`windows` can also hold `background`, `shadow`, `blur`, `titlebars`, `opacity` and `inactive-opacity`. `layout` is `split` or `master`. Without a `preview`, the Themes page shows the wallpaper, or a drawing of the windows.

## A first shell.qid

```qid shell.qid
shell Garden {
    on start { windows.set-borders(primary, outline-variant) }
    on theme { windows.set-borders(primary, outline-variant) }

    <surface edge="top" height={44} reserve={44} margin="8 10 0 10" class="bar" glass>
        <row place="left" height="fill" padding="0 16"><text lines={1}>{active?.title ?? user.full-name}</text></row>
        <row place="center" height="fill" gap={6}>
            <each w in workspaces key={w.id}>
                <button class={w.active ? "space here" : "space"} on-click={ workspaces.go(w.id) }><text size={13}>{w.id}</text></button>
            </each>
        </row>
        <row place="right" height="fill" padding="0 16" gap={14}>
            <if when={weather != nil}><text>{weather.temperature}°</text></if>
            <text>{time.format("ddd HH:mm")}</text>
        </row>
    </surface>
}

style bar { background: alpha(surface, 0.8); color: on-surface; radius: 16 }
style space { width: 28; height: 28; radius: 9; justify: center; align: center; :hover { background: alpha(on-surface, 0.1) } }
style here { background: on-surface; color: surface; :hover { background: on-surface } }
```

`windows.set-borders` gives the borders of all windows the colours of the wallpaper for as long as the theme runs. `on theme` runs when the wallpaper, or light and dark, has changed.

## Check it

```bash
theme check mine
```

This looks for mistakes without starting anything. Also try it in light and in dark, with another wallpaper, and on a smaller screen: `screen.width` and `screen.height` tell you how much room there is.

## Share it

Put the contents of the folder in a public GitHub repository. Others then type `theme install owner/repo`. A repository with several themes has one folder for each: `theme install owner/repo/folder`.

---

# Complete Working Programs (Apps & Shells)

### Program: `apps/board.qid`

```qid board.qid
app Board {
    state cards = [
        { id: 1, what: "Sketch the bar", where: "To do" }, { id: 2, what: "Pick colours", where: "To do" },
        { id: 3, what: "Write the clock", where: "Doing" }, { id: 4, what: "Install Quin", where: "Done" }
    ]

    fn move(id, where) { cards = cards.map(c => c.id == id ? { id: c.id, what: c.what, where: where } : c) }

    <window title="Board" width={680} height={380} background={surface} color={on-surface}>
        <row width="fill" height="fill" padding={18} gap={12}>
            <each name in ["To do", "Doing", "Done"] key={name}>
                <col class="lane" on-drop={ move(event.value, name) }>
                    <text size={13} weight="semibold" color={on-surface-variant}>{name}</text>
                    <each c in cards.filter(c => c.where == name) key={c.id}>
                        <row class="card" drag={c.id} enter="pop 200ms" animate="layout 250ms emphasized"><text>{c.what}</text></row>
                    </each>
                </col>
            </each>
        </row>
    </window>
}

style lane { grow: 1; height: fill; radius: 16; padding: 14; gap: 8; background: surface-low; animate: background 150ms; :dropping { background: surface-high } }
style card { width: fill; padding: 12; radius: 12; background: surface-highest; cursor: grab }
```

### Program: `apps/calculator.qid`

```qid calculator.qid
app Calculator {
    state typed = ""
    let answer = calc(typed)            // nil while it is not a sum

    fn press(k) {
        if k == "C" { typed = "" }
        else if k == "=" { if answer != nil { typed = "{answer}" } }
        else { typed = typed + k }
    }

    <window title="Calculator" width={320} height={440} background={surface} color={on-surface}>
        <col width="fill" height="fill" padding={16} gap={12}>
            <col width="fill" height={92} align="end" justify="end" gap={4}>
                <text size={16} color={on-surface-variant} lines={1}>{typed}</text>
                <text size={34} weight="semibold" lines={1}>{answer ?? "0"}</text>
            </col>
            <grid columns={4} gap={8} width="fill" grow={1}>
                <each k in ["C", "(", ")", "/", "7", "8", "9", "*", "4", "5", "6", "-", "1", "2", "3", "+", "0", ".", "^", "="] key={k}>
                    <button class={k == "=" ? "key equals" : "key"} on-click={ press(k) }><text place="center" size={18}>{k}</text></button>
                </each>
            </grid>
        </col>
    </window>
}

style key { width: fill; height: 52; radius: 14; background: surface-high; :hover { background: surface-highest } :pressed { scale: 0.94 } }
style equals { background: on-surface; color: surface; :hover { background: on-surface } }
```

### Program: `apps/controls.qid`

```qid controls.qid
app Controls {
    state name = "Garden"
    state size = 40
    state shown = true
    state shape = "none"

    <window title="Controls" width={620} height={400} background={surface} color={on-surface}>
        <row width="fill" height="fill" padding={20} gap={20}>
            <col width={270} gap={18}>
                <Line name="Name"><input bind={name} class="field" width={150} /></Line>
                <Line name="Size, {floor(size)}"><slider bind={size} min={20} max={90} width={150} /></Line>
                <Line name="Shape">
                    <row gap={4}>
                        <each s in ["none", "cookie", "flower", "hexagon"] key={s}>
                            <button class={s == shape ? "pick chosen" : "pick"} on-click={ shape = s }>
                                <box place="center" width={16} height={16} background={s == shape ? surface : on-surface} shape={s} />
                            </button>
                        </each>
                    </row>
                </Line>
                <Line name="Visible"><toggle bind={shown} /></Line>
                <Line name="How far"><progress value={size - 20} max={70} width={150} wave={3} color={on-surface} /></Line>
            </col>
            <box grow={1} height="fill" background={surface-low} radius={18} clip>
                <if when={shown}>
                    <col place="center" align="center" gap={12} enter="pop 250ms" exit="fade 150ms">
                        <box width={size * 2} height={size * 2} radius={14} background={primary-container} shape={shape} animate="width 300ms spring, height 300ms spring" />
                        <text>{name}</text>
                    </col>
                </if>
            </box>
        </row>
    </window>
}

component Line(name) {
    <row width="fill" align="center"><text>{name}</text><spacer /><slot /></row>
}

style field { background: surface-low; radius: 10; padding: 8 12 }
style pick { width: 34; height: 34; radius: 10; background: surface-high }
style chosen { background: on-surface }
```

### Program: `apps/hello.qid`

```qid hello.qid
app Hello {
    state count = 0

    <window title="Hello" width={420} height={260} background={surface} color={on-surface}>
        <col place="center" align="center" gap={14}>
            <text size={24} weight="semibold">Pressed {count} times</text>
            <button class="key" on-click={ count += 1 }>
                <icon name="add" size={18} />
                <text>Press</text>
            </button>
        </col>
    </window>
}

style key {
    background: surface-high; radius: full; padding: 10 20; gap: 6; align: center;
    :hover { background: surface-highest }
    :pressed { scale: 0.96 }
}
```

### Program: `apps/motion.qid`

```qid motion.qid
app Motion {
    state there = false

    <window title="Motion" width={600} height={380} background={surface} color={on-surface}>
        <col width="fill" height="fill" padding={20} gap={14}>
            <Track name="linear"><box width={36} height={36} radius={10} background={primary} x={there ? 360 : 0} animate="x 700ms linear" /></Track>
            <Track name="ease-in-out"><box width={36} height={36} radius={10} background={primary} x={there ? 360 : 0} animate="x 700ms ease-in-out" /></Track>
            <Track name="emphasized"><box width={36} height={36} radius={10} background={primary} x={there ? 360 : 0} animate="x 700ms emphasized" /></Track>
            <Track name="spring"><box width={36} height={36} radius={10} background={primary} x={there ? 360 : 0} animate="x 700ms spring" /></Track>
            <Track name="bouncy"><box width={36} height={36} radius={10} background={primary} x={there ? 360 : 0} animate="x 700ms bouncy" /></Track>
            <button class="go" on-click={ there = not there }><text>Move them</text></button>
        </col>
    </window>
}

component Track(name) {
    <row width="fill" align="center">
        <text width={120} font="mono" size={13}>{name}</text>
        <box width={400} height={36} background={surface-low} radius={10}><slot /></box>
    </row>
}

style go { padding: 10 18; radius: full; background: surface-high; :hover { background: surface-highest } }
```

### Program: `apps/pictures.qid`

```qid pictures.qid
app Pictures {
    let found = (files.list("~/Pictures") ?? []).filter(f => f.picture != nil)
    state shown = nil

    <window title="Pictures" width={640} height={420} background={surface} color={on-surface}>
        <scroll width="fill" height="fill" padding={16}>
            <grid columns={3} gap={12} width="fill">
                <each f in found key={f.path}>
                    <col gap={6} width="fill" on-click={ shown = f }>
                        <image height={120} width="fill" src={f.picture} fit="cover" radius={14} />
                        <row width="fill"><text size={12} lines={1} grow={1}>{f.name}</text><text size={12} color={on-surface-variant}>{size(f.size)}</text></row>
                    </col>
                </each>
            </grid>
        </scroll>
        <if when={shown != nil}>
            <box width="fill" height="fill" background={alpha(#000000, 0.8)} enter="fade 200ms" exit="fade 150ms" on-click={ shown = nil }>
                <image place="center" width="86%" height="86%" src={shown?.large} fit="contain" radius={14} />
            </box>
        </if>
    </window>
}
```

### Program: `apps/system.qid`

```qid system.qid
app Machine {
    state cpu = range(60).map(i => 0)
    every 1s { cpu = cpu.slice(1) + [system.cpu] }

    <window title="Machine" width={520} height={360} background={surface} color={on-surface}>
        <col width="fill" height="fill" padding={20} gap={14}>
            <row width="fill" align="end">
                <col><text size={13} color={on-surface-variant}>Processor</text><text size={30} weight="semibold">{round(system.cpu)}%</text></col>
                <spacer />
                <text size={13} color={on-surface-variant}>{system.cores} cores, up {duration(system.uptime)}</text>
            </row>
            <graph values={cpu} max={100} width="fill" grow={1} color={primary} />
            <Bar name="Memory" part={system.memory-used} all={system.memory-total} />
            <Bar name="Disk" part={system.disk-used} all={system.disk-total} />
        </col>
    </window>
}

component Bar(name, part, all) {
    <col width="fill" gap={6}>
        <row width="fill"><text size={13}>{name}</text><spacer /><text size={13} color={on-surface-variant}>{size(part)} of {size(all)}</text></row>
        <progress value={part} max={all} width="fill" height={8} color={on-surface} track={surface-high} animate="value 400ms emphasized" />
    </col>
}
```

### Program: `apps/tasks.qid`

```qid tasks.qid
app Tasks {
    // load() gives back what save() kept the last time.
    state list = load("tasks", [{ id: 1, what: "Read the first lesson", done: true }, { id: 2, what: "Make a panel", done: false }])
    state typed = ""
    let left = list.filter(t => not t.done).length

    watch list { save("tasks", list) }

    fn add() {
        if typed.trim() == "" { return }
        list.push({ id: now(), what: typed.trim(), done: false })
        typed = ""
    }

    <window title="Tasks" width={440} height={460} background={surface} color={on-surface}>
        <col width="fill" height="fill" padding={20} gap={14}>
            <row width="fill" align="center">
                <text size={20} weight="semibold">Tasks</text>
                <spacer />
                <text size={13} color={on-surface-variant}>{left} left</text>
            </row>
            <input bind={typed} class="field" width="fill" placeholder="What has to be done?" autofocus on-submit={ add() } />
            <scroll width="fill" grow={1}>
                <col width="fill" gap={6}>
                    <each t, i in list key={t.id}>
                        <row class="task" animate="layout 250ms emphasized, opacity 200ms" enter="slide-down 200ms" exit="fade 150ms" opacity={t.done ? 0.55 : 1}>
                            <button on-click={ list[i].done = not t.done }>
                                <icon name={t.done ? "check-circle" : "radio-button-unchecked"} filled={t.done} size={20} />
                            </button>
                            <text grow={1}>{t.what}</text>
                            <button on-click={ list.remove(i) }><icon name="close" size={18} color={on-surface-variant} /></button>
                        </row>
                    </each>
                </col>
            </scroll>
        </col>
    </window>
}

style field { background: surface-low; radius: 12; padding: 12 14 }
style task { width: fill; padding: 10 12; gap: 10; align: center; radius: 12; background: surface-low; :hover { background: surface-mid } }
```

### Program: `apps/timer.qid`

```qid timer.qid
app Timer {
    state length = 60
    state left = 60
    state running = false

    every 1s {
        if running {
            left -= 1
            if left <= 0 { running = false; left = 0; notify("Timer", "Time is up") }
        }
    }

    fn set(seconds) { length = seconds; left = seconds; running = false }

    <window title="Timer" width={360} height={400} background={surface} color={on-surface}>
        <col place="center" gap={22} align="center">
            <box width={200} height={200}>
                <ring width={200} height={200} value={left} max={length} thickness={10} color={primary} track={surface-high} animate="value 900ms linear" />
                <col place="center" align="center">
                    <text size={40} weight="semibold" font="mono">{duration(left)}</text>
                    <text size={13} color={on-surface-variant}>{running ? "running" : left == 0 ? "done" : "paused"}</text>
                </col>
            </box>
            <row gap={8}>
                <each s in [60, 300, 1500] key={s}>
                    <button class={s == length ? "chip chosen" : "chip"} on-click={ set(s) }><text>{s / 60} min</text></button>
                </each>
            </row>
            <button class="go" on-click={ if left == 0 { left = length }; running = not running }>
                <icon name={running ? "pause" : "play-arrow"} filled size={20} />
                <text>{running ? "Pause" : "Start"}</text>
            </button>
        </col>
    </window>
}

style chip { padding: 7 14; radius: full; background: surface-high; :hover { background: surface-highest } }
style chosen { background: on-surface; color: surface; :hover { background: on-surface } }
style go { padding: 11 24; gap: 6; align: center; radius: full; background: surface-high; :hover { background: surface-highest } }
```

### Program: `shells/bar.qid`

```qid bar.qid
shell Bar {
    state open = false

    <surface edge="top" height={40} reserve={40} glass class="bar">
        <row place="left" height="fill" padding="0 14"><text size={13} lines={1} max-width={260}>{active?.title ?? "Desktop"}</text></row>
        <row place="center" height="fill" gap={8}>
            <each w in workspaces key={w.id}>
                <box width={w.active ? 26 : 8} height={8} radius="full" background={w.active ? on-surface : w.windows > 0 ? outline : outline-variant}
                     animate="width 300ms spring, background 200ms" on-click={ workspaces.go(w.id) } />
            </each>
        </row>
        <row place="right" height="fill" padding="0 8" gap={4}>
            <button class="chip" on-click={ audio.set-muted(not audio.muted) } on-scroll={ audio.set-volume(clamp(audio.volume + event.delta * 5, 0, 100)) }>
                <icon name={audio?.muted ? "volume-off" : "volume-up"} size={18} /><text size={13}>{audio?.volume}%</text>
            </button>
            <button class="chip" on-click={ open = not open }><text size={13} weight="medium">{time.format("HH:mm")}</text></button>
        </row>
    </surface>

    <surface open={open} edge="right" width={300} margin="52 12 12 12" class="panel" glass shadow="window"
             enter="slide 350ms emphasized" exit="slide 200ms" on-dismiss={ open = false }>
        <col padding={18} gap={14} width="fill">
            <text size={20} weight="bold">{time.format("dddd d MMMM")}</text>
            <if when={music != nil}>
                <row gap={12} width="fill" align="center">
                    <image src={music.picture} width={56} height={56} radius={12} />
                    <col grow={1}><text weight="semibold" lines={1}>{music.title}</text><text size={13} color={on-surface-variant} lines={1}>{music.artist}</text></col>
                    <button on-click={ music.toggle() }><icon name={music.playing ? "pause" : "play-arrow"} filled /></button>
                </row>
            </if>
            <divider />
            <row width="fill" align="center"><text>Do Not Disturb</text><spacer /><toggle value={quick.quiet} on-change={ quick.set("quiet", event.value) } /></row>
            <row width="fill" align="center"><text>Dark</text><spacer /><toggle value={theme.dark} on-change={ theme.set-dark(event.value) } /></row>
        </col>
    </surface>
}

style bar { background: alpha(surface, 0.78); color: on-surface }
style panel { background: alpha(surface, 0.86); color: on-surface; radius: 22 }
style chip { padding: 5 10; gap: 6; align: center; radius: full; :hover { background: alpha(on-surface, 0.1) } }
```

### Program: `shells/launcher.qid`

```qid launcher.qid
shell Launcher {
    state open = true
    state typed = ""
    state at = 0
    let found = search(apps, typed, "name").slice(0, 6)

    on shortcut("super") { open = not open }
    watch typed { at = 0 }

    fn go(app) { launch(app.name); open = false; typed = "" }

    <surface edge="top" height={36} reserve={36} class="bar">
        <button place="left" padding="6 14" on-click={ open = not open }><icon name="search" size={18} /></button>
        <text place="center" size={13}>{time.format("ddd d MMM HH:mm")}</text>
    </surface>

    <surface open={open} edge="none" width={460} class="panel" glass focus="take" shadow="window" enter="pop 220ms" exit="fade 140ms" on-dismiss={ open = false }
             on-key={ if event.key == "down" { at = min(at + 1, found.length - 1) } else if event.key == "up" { at = max(at - 1, 0) } }>
        <col padding={12} gap={4} width="fill">
            <input bind={typed} autofocus placeholder="Search apps" width="fill" padding="12 14" size={17}
                   on-submit={ if found.length > 0 { go(found[at]) } else { web-search(typed) } } />
            <each a, i in found key={a.name}>
                <button class={i == at ? "app here" : "app"} on-enter={ at = i } on-click={ go(a) } animate="layout 180ms emphasized">
                    <image src={a.icon} width={28} height={28} /><text>{a.name}</text>
                </button>
            </each>
        </col>
    </surface>
}

style bar { background: surface; color: on-surface }
style panel { background: alpha(surface, 0.88); color: on-surface; radius: 22 }
style app { width: fill; justify: start; padding: 9 14; gap: 12; align: center; radius: 14 }
style here { background: alpha(on-surface, 0.1) }
```

### Program: `shells/popups.qid`

```qid popups.qid
shell Popups {
    state cards = []
    state volume-shown = false
    state count = 0

    // A shell that has "on notification" shows them itself, and Quin's own cards stay away.
    on notification { cards = ([event] + cards).slice(0, 3) }

    // The key has done its work already. This only shows it.
    on shortcut("volume-up") { show-volume() }
    on shortcut("volume-down") { show-volume() }
    fn show-volume() {
        volume-shown = true
        count += 1
        let mine = count
        after 1500ms { if mine == count { volume-shown = false } }
    }

    <surface edge="top" height={40} reserve={40} background={surface} color={on-surface}>
        <row place="center" height="fill" gap={8}>
            <button class="key" on-click={ count += 1; cards = ([{ id: "demo{count}", app: "Mail", title: "Message {count}", text: "Hello from a pop-up" }] + cards).slice(0, 3) }><text size={13}>Send a notification</text></button>
            <button class="key" on-click={ audio.set-volume(min(100, audio.volume + 5)); show-volume() }><text size={13}>Volume up</text></button>
        </row>
    </surface>

    <surface edge="right" width={320} margin="52 12 12 12" open={cards.length > 0}>
        <col gap={8} width="fill">
            <each c in cards key={c.id}>
                <row class="card" enter="slide-left 300ms emphasized" exit="fade 150ms" animate="layout 300ms emphasized">
                    <col grow={1} gap={2}><text size={12} color={on-surface-variant}>{c.app}</text><text weight="semibold" lines={1}>{c.title}</text><text size={13} lines={2}>{c.text}</text></col>
                    <button on-click={ cards = cards.filter(x => x.id != c.id) }><icon name="close" size={18} /></button>
                </row>
            </each>
        </col>
    </surface>

    <surface open={volume-shown} edge="bottom" width={260} height={48} margin={30} class="volume" enter="slide 250ms emphasized" exit="fade 200ms">
        <row place="center" gap={12} align="center">
            <icon name="volume-up" size={20} /><progress value={audio.volume} max={100} width={170} height={6} color={on-surface} animate="value 200ms" />
        </row>
    </surface>
}

style key { padding: 5 12; radius: full; background: surface-high; :hover { background: surface-highest } }
style card { width: fill; padding: 14; gap: 10; radius: 18; background: surface; color: on-surface }
style volume { background: surface; color: on-surface; radius: full }
```

### Program: `shells/widgets.qid`

```qid widgets.qid
shell Widgets {
    state place = load("clock", { x: 60, y: 70 })
    state held = nil

    <surface layer="bottom" edge="none" width="fill" height="fill">
        <box x={place.x} y={place.y} width={190} height={190} class="card" cursor="grab" animate="x 250ms spring, y 250ms spring"
             on-press={ held = { x: event.x, y: event.y } }
             on-drag={ place = { x: event.window-x - held.x, y: event.window-y - held.y } }
             on-release={ held = nil; save("clock", place) }>
            <box place="center" width={160} height={160} shape="cookie" background={primary-container}>
                <Hand angle={time.hour * 30 + time.minute / 2} long={38} wide={7} color={on-primary-container} />
                <Hand angle={time.minute * 6} long={56} wide={5} color={tertiary} />
                <box place="center" width={12} height={12} radius="full" background={on-primary-container} />
            </box>
        </box>

        <col place="bottom-left" margin={60} gap={2} color={#ffffff}>
            <text size={64} weight="bold">{time.format("HH:mm")}</text>
            <text size={18}>{time.format("dddd d MMMM")}</text>
        </col>

        <if when={weather != nil}>
            <row place="top-right" margin={60} class="card" padding={18} gap={14} align="center">
                <icon name={weather.icon} size={36} />
                <col><text size={24} weight="semibold">{weather.temperature}°</text><text size={13} color={on-surface-variant}>{weather.place}, {weather.text}</text></col>
            </row>
        </if>
    </surface>
}

// rotate turns a tag around its own middle, so the hand also has to move out from the centre.
component Hand(angle, long, wide, color) {
    <box place="center" x={sin(angle) * long / 2} y={0 - cos(angle) * long / 2} width={wide} height={long} rotate={angle} radius="full" background={color} />
}

style card { background: alpha(surface, 0.86); color: on-surface; radius: 28 }
```

---

# Algorithm Reference Implementations (`.qid`)

### Algorithm: `brackets.qid`

```qid brackets.qid
app Brackets {
    state text = "{{ (a + b) * [c - (d / e)] }}"
    let result = check(text)

    <window title="Brackets" width={680} height={440} background={surface} color={on-surface}>
        <col width="fill" height="fill" padding={20} gap={16}>
            <text size={18} weight="semibold">Do the brackets match? A stack knows</text>
            <input bind={text} autofocus class="field" width="fill" font="mono" />
            <row width="fill" grow={1} gap={14}>
                <col grow={1} height="fill" background={surface-low} radius={16} padding={16} gap={12}>
                    <row wrap gap={4} width="fill">
                        <each c, i in result.marks key={i}>
                            <box width={26} height={34} radius={7} background={c.deep == 0 ? surface-low : c.ok ? alpha(shade(c.deep), 0.3) : error-container}>
                                <text place="center" font="mono" weight="semibold">{c.letter}</text>
                            </box>
                        </each>
                    </row>
                    <spacer />
                    <row gap={8} align="center">
                        <icon name={result.ok ? "check-circle" : "error"} filled color={result.ok ? primary : error} />
                        <text>{result.note}</text>
                    </row>
                </col>
                <col width={150} height="fill" background={surface-low} radius={16} padding={16} gap={6} justify="end">
                    <each b, i in result.stack.reverse() key={result.stack.length - i}>
                        <box width="fill" height={32} radius={8} background={surface-high} enter="slide-down 150ms"><text place="center" font="mono">{b.letter}</text></box>
                    </each>
                    <text size={12} color={on-surface-variant}>{result.stack.length} still open</text>
                </col>
            </row>
        </col>
    </window>
}

fn shade(deep) { return [#5a9a98, #c89b54, #6b9e78, #a5718c][(deep - 1) % 4] }

// An opening bracket goes on the stack. A closing one must fit the one on top.
fn check(text) {
    let pairs = { ")": "(", "]": "[", "}": "{{" }
    let stack = []
    let marks = []
    let note = ""

    for i in range(text.length) {
        let c = text[i]
        if c == "(" or c == "[" or c == "{{" {
            stack.push({ letter: c, at: i })
            marks.push({ letter: c, deep: stack.length, ok: true })
        } else if pairs[c] != nil {
            let fits = stack.length > 0 and stack[-1].letter == pairs[c]
            marks.push({ letter: c, deep: max(1, stack.length), ok: fits })
            if fits { stack.pop() } else if note == "" { note = "{c} at {i + 1} closes nothing" }
        } else {
            marks.push({ letter: c, deep: 0, ok: true })
        }
    }
    for b in stack { marks[b.at].ok = false }
    if note == "" and stack.length > 0 { note = "{stack[-1].letter} at {stack[-1].at + 1} is never closed" }
    return { marks: marks, stack: stack, ok: note == "", note: note == "" ? "Every bracket has its partner" : note }
}

style field { background: surface-low; radius: 12; padding: 12 16 }
```

### Algorithm: `edit-distance.qid`

```qid edit-distance.qid
use "lab.qid"

app EditDistance {
    state from = "kitten"
    state to = "sitting"
    let steps = compare(from, to)
    state at = 0
    let now = steps[min(at, steps.length - 1)]

    <window title="Edit distance" width={680} height={520} background={surface} color={on-surface}>
        <Lab title="Edit distance: from {from} to {to}" note={now.note} at={min(at, steps.length - 1)} last={steps.length - 1} go={n => { at = n }}>
            <col gap={4}>
                <row gap={4}>
                    <Head text="" /><Head text="" />
                    <each j in range(to.length) key={j}><Head text={to[j]} /></each>
                </row>
                <each row, i in now.table key={i}>
                    <row gap={4}>
                        <Head text={i == 0 ? "" : from[i - 1]} />
                        <each v, j in row key={j}>
                            <box width={38} height={34} radius={8} animate="background 200ms"
                                 background={i == now.i and j == now.j ? primary-container : now.way.contains("{i},{j}") ? secondary-container : v == nil ? surface-low : surface-high}>
                                <text place="center" font="mono">{v ?? ""}</text>
                            </box>
                        </each>
                    </row>
                </each>
            </col>
        </Lab>
    </window>
}

component Head(text) {
    <box width={38} height={34}><text place="center" font="mono" weight="bold" color={on-surface-variant}>{text}</text></box>
}

fn compare(a, b) {
    let n = a.length
    let m = b.length
    let t = range(0, n).map(i => range(0, m).map(j => i == 0 ? j : j == 0 ? i : nil))
    let steps = [{ table: t, i: -1, j: -1, way: [], note: "From or to nothing: one change for every letter" }]

    for i in range(1, n) {
        for j in range(1, m) {
            let same = a[i - 1] == b[j - 1]
            t[i][j] = same ? t[i - 1][j - 1] : 1 + min(t[i - 1][j], t[i][j - 1], t[i - 1][j - 1])
            steps.push({ table: t, i: i, j: j, way: [], note: same ? "{a[i - 1]} is the same in both: nothing to pay" : "{a[i - 1]} is not {b[j - 1]}: one more than the best neighbour" })
        }
    }

    // Walk back from the corner to see which changes it were.
    let way = ["{n},{m}"]
    let i = n
    let j = m
    while i > 0 or j > 0 {
        if i > 0 and j > 0 and t[i][j] == t[i - 1][j - 1] + (a[i - 1] == b[j - 1] ? 0 : 1) { i -= 1; j -= 1 }
        else if i > 0 and t[i][j] == t[i - 1][j] + 1 { i -= 1 }
        else { j -= 1 }
        way.push("{i},{j}")
    }
    steps.push({ table: t, i: -1, j: -1, way: way, note: "{t[n][m]} changes are enough" })
    return steps
}
```

### Algorithm: `game-of-life.qid`

```qid game-of-life.qid
app Life {
    let wide = 26
    let high = 14
    state cells = glider()
    state running = true
    state age = 0

    every 220ms { if running { cells = next(cells, wide, high); age += 1 } }

    <window title="Game of Life" width={680} height={440} background={surface} color={on-surface}>
        <col width="fill" height="fill" padding={20} gap={14} align="center">
            <row width="fill"><text size={18} weight="semibold">Game of Life</text><spacer /><text font="mono" size={13} color={on-surface-variant}>generation {age}, {cells.sum()} alive</text></row>
            <grid columns={wide} gap={3}>
                <each c, i in cells key={i}>
                    <box width={20} height={20} radius={c ? 6 : 4} background={c ? primary : surface-low} animate="background 180ms"
                         on-click={ cells[i] = c ? 0 : 1 } />
                </each>
            </grid>
            <row gap={8} width="fill">
                <button class="key" on-click={ running = not running }><text>{running ? "Pause" : "Run"}</text></button>
                <button class="key" on-click={ cells = cells.map(c => random() < 0.3 ? 1 : 0); age = 0 }><text>Scatter</text></button>
                <button class="key" on-click={ cells = cells.map(c => 0); age = 0 }><text>Clear</text></button>
                <button class="key" on-click={ cells = glider(); age = 0 }><text>Glider</text></button>
            </row>
        </col>
    </window>
}

fn glider() {
    let cells = range(26 * 14).map(i => 0)
    for p in [[2, 1], [3, 2], [1, 3], [2, 3], [3, 3], [15, 5], [16, 5], [17, 5]] { cells[p[1] * 26 + p[0]] = 1 }
    return cells
}

// Three neighbours give life, two keep it. The edges join, so nothing falls off.
fn next(cells, wide, high) {
    return cells.map((alive, i) => {
        let x = i % wide
        let y = floor(i / wide)
        let l = (x - 1) % wide
        let r = (x + 1) % wide
        let u = (y - 1) % high * wide
        let d = (y + 1) % high * wide
        let n = cells[u + l] + cells[u + x] + cells[u + r] + cells[y * wide + l] + cells[y * wide + r] + cells[d + l] + cells[d + x] + cells[d + r]
        return n == 3 or (alive and n == 2) ? 1 : 0
    })
}
style key { background: surface-high; radius: full; padding: 8 16; :hover { background: surface-highest } }
```

### Algorithm: `hanoi.qid`

```qid hanoi.qid
use "lab.qid"

app Hanoi {
    state disks = 4
    let steps = solve(disks)
    state at = 0
    let now = steps[min(at, steps.length - 1)]

    <window title="Towers of Hanoi" width={680} height={440} background={surface} color={on-surface}>
        <Lab title="Towers of Hanoi" note={now.note} at={min(at, steps.length - 1)} last={steps.length - 1} go={n => { at = n }}>
            <box width={600} height={230}>
                <each p in range(3) key={p}>
                    <box x={p * 200 + 97} y={50} width={6} height={150} radius={3} background={outline-variant} />
                    <box x={p * 200 + 10} y={200} width={180} height={6} radius={3} background={outline-variant} />
                    <text x={p * 200 + 94} y={210} size={13} color={on-surface-variant}>{"ABC"[p]}</text>
                </each>
                <each d in range(1, disks) key={d}>
                    <box x={spot(now.pegs, d).x - 20 - d * 13} y={spot(now.pegs, d).y} width={40 + d * 26} height={24} radius={12}
                         background={d == now.disk ? primary : secondary-container} animate="x 350ms emphasized, y 350ms emphasized, background 200ms">
                        <text place="center" size={12} font="mono" color={d == now.disk ? on-primary : on-surface}>{d}</text>
                    </box>
                </each>
                <row place="top-right" gap={6}>
                    <each n in [3, 4, 5] key={n}><button class={n == disks ? "size chosen" : "size"} on-click={ disks = n; at = 0 }><text size={12}>{n} disks</text></button></each>
                </row>
            </box>
        </Lab>
    </window>
}

fn spot(pegs, disk) {
    for peg, p in pegs {
        let h = peg.index-of(disk)
        if h >= 0 { return { x: p * 200 + 100, y: 174 - h * 26 } }
    }
}

// To move n disks: the n - 1 above go out of the way, the largest moves, and they come back on top.
fn moves(n, from, to, by) {
    if n == 0 { return [] }
    return moves(n - 1, from, by, to) + [[n, from, to]] + moves(n - 1, by, to, from)
}

fn solve(n) {
    let pegs = [range(1, n).reverse(), [], []]
    let steps = [{ pegs: pegs, disk: 0, note: "All to C, one at a time, never a larger one on a smaller one" }]
    for m in moves(n, 0, 2, 1) {
        pegs[m[1]].pop()
        pegs[m[2]].push(m[0])
        steps.push({ pegs: pegs, disk: m[0], note: "Disk {m[0]} from {"ABC"[m[1]]} to {"ABC"[m[2]]}" })
    }
    return steps
}
style size { padding: 5 10; radius: full; background: surface-high; :hover { background: surface-highest } }
style chosen { background: on-surface; color: surface; :hover { background: on-surface } }
```

### Algorithm: `heap-sort.qid`

```qid heap-sort.qid
use "lab.qid"

app HeapSort {
    state steps = heap-sort([42, 17, 63, 8, 51, 29, 74, 35])
    state at = 0
    let now = steps[at]

    <window title="Heap sort" width={680} height={440} background={surface} color={on-surface}>
        <Lab title="Heap sort" note={now.note} at={at} last={steps.length - 1} go={n => { at = n }}>
            <col gap={28} align="center">
                <box width={560} height={170}>
                    <each v, i in now.list key={i}>
                        <if when={i > 0}><Link a={spot(i)} b={spot(floor((i - 1) / 2))} tone={i >= now.size ? "" : "look"} /></if>
                    </each>
                    <each v, i in now.list key={i}>
                        <Dot at={spot(i)} value={v} tone={tone(i, now)} />
                    </each>
                </box>
                <row gap={6}>
                    <each v, i in now.list key={i}><Cell value={v} tone={tone(i, now)} under={i} /></each>
                </row>
            </col>
        </Lab>
    </window>
}

// Where number i of the list sits in the tree.
fn spot(i) {
    let row = i >= 7 ? 3 : i >= 3 ? 2 : i >= 1 ? 1 : 0
    let many = [1, 2, 4, 8][row]
    let first = many - 1
    return { x: 560 * (i - first + 0.5) / many, y: 22 + row * 42 }
}

fn tone(i, now) {
    if i >= now.size { return "done" }
    if i == now.a or i == now.b { return "move" }
    return ""
}

fn heap-sort(list) {
    let steps = [{ list: list, size: list.length, a: -1, b: -1, note: "The list, read as a tree: the children of i are 2i + 1 and 2i + 2" }]
    let size = list.length
    let i = floor(size / 2) - 1
    let building = true

    while size > 1 {
        // Let the value at i sink until both of its children are smaller.
        let p = i
        while true {
            let big = p
            let l = 2 * p + 1
            if l < size and list[l] > list[big] { big = l }
            if l + 1 < size and list[l + 1] > list[big] { big = l + 1 }
            if big == p { break }
            let t = list[p]
            list[p] = list[big]
            list[big] = t
            steps.push({ list: list, size: size, a: p, b: big, note: "{t} sinks below {list[p]}" })
            p = big
        }
        if building and i > 0 { i -= 1 }
        else {
            // The largest is on top: put it at the end, and the last one on top.
            building = false
            i = 0
            size -= 1
            let t = list[0]
            list[0] = list[size]
            list[size] = t
            steps.push({ list: list, size: size, a: 0, b: size, note: "{t} is the largest of what is left; it goes to the end" })
        }
    }
    steps.push({ list: list, size: 0, a: -1, b: -1, note: "Sorted, without a second list. O(n log n)" })
    return steps
}
```

### Algorithm: `kadane.qid`

```qid kadane.qid
use "lab.qid"

app Kadane {
    state steps = best-run([-2, 4, -1, 3, -6, 5, 2, -1, 4, -3])
    state at = 0
    let now = steps[at]

    <window title="Largest run" width={680} height={440} background={surface} color={on-surface}>
        <Lab title="The run with the largest sum (Kadane)" note={now.note} at={at} last={steps.length - 1} go={n => { at = n }}>
            <col gap={24} align="center">
                <row gap={8} height={170} align="center">
                    <each v, i in now.list key={i}>
                        <box width={44} height={170}>
                            <box width={44} height={abs(v) * 12} radius={8} y={v > 0 ? 85 - v * 12 : 87}
                                 background={i >= now.from and i <= now.to ? primary : i == now.i ? tertiary : surface-highest} animate="background 200ms" />
                            <text place={v > 0 ? "bottom" : "top"} margin="50 0" font="mono" size={13}>{v}</text>
                        </box>
                    </each>
                </row>
                <row gap={30}>
                    <text weight="bold">this run: {now.sum}</text>
                    <text>best so far: {now.best}</text>
                </row>
            </col>
        </Lab>
    </window>
}

fn best-run(list) {
    let sum = 0
    let start = 0
    let best = list[0]
    let from = 0
    let to = 0
    let steps = [{ list: list, i: -1, from: -1, to: -1, sum: 0, best: best, note: "Every run of neighbours has a sum. Which is the largest?" }]

    for v, i in list {
        // A run that is below zero only makes what follows smaller: begin again.
        let fresh = sum <= 0
        if fresh { sum = v; start = i } else { sum += v }
        if sum > best { best = sum; from = start; to = i }
        steps.push({ list: list, i: i, from: start, to: i, sum: sum, best: best, note: fresh ? "What came before does not help: begin again at {v}" : "Go on with {v}: the sum is {sum}" })
    }
    steps.push({ list: list, i: -1, from: from, to: to, sum: best, best: best, note: "{list.slice(from, to + 1).join(" + ")} = {best}, found in one pass. O(n)" })
    return steps
}
```

### Algorithm: `kmp.qid`

```qid kmp.qid
use "lab.qid"

app Kmp {
    state steps = find("ababcabababd", "ababd")
    state at = 0
    let now = steps[at]

    <window title="KMP" width={680} height={440} background={surface} color={on-surface}>
        <Lab title="Finding a word without going back (KMP)" note={now.note} at={at} last={steps.length - 1} go={n => { at = n }}>
            <col gap={10}>
                <row gap={4}>
                    <each i in range(now.text.length) key={i}><Cell value={now.text[i]} under={i} tone={i == now.i ? (now.same ? "move" : "bad") : i >= now.i - now.k and i < now.i ? "done" : ""} /></each>
                </row>
                <row gap={4} x={(now.i - now.k) * 44} animate="x 300ms emphasized">
                    <each j in range(now.word.length) key={j}><Cell value={now.word[j]} tone={j == now.k ? (now.same ? "move" : "bad") : j < now.k ? "done" : ""} under={now.back[j]} /></each>
                </row>
                <text size={12} color={on-surface-variant}>Below the word: how much of its beginning is also the end of what fits so far</text>
            </col>
        </Lab>
    </window>
}

// back[j]: the longest beginning of the word that also ends at j.
fn table(word) {
    let back = [0]
    let k = 0
    for j in range(1, word.length - 1) {
        while k > 0 and word[j] != word[k] { k = back[k - 1] }
        if word[j] == word[k] { k += 1 }
        back.push(k)
    }
    return back
}

fn find(text, word) {
    let back = table(word)
    let steps = []
    let k = 0
    let i = 0
    while i < text.length {
        if text[i] == word[k] {
            steps.push({ text: text, word: word, back: back, i: i, k: k, same: true, note: "{text[i]} fits: {k + 1} of {word.length}" })
            if k == word.length - 1 {
                steps.push({ text: text, word: word, back: back, i: i, k: k, same: true, note: "Found at {i - k}. The text was read once, from left to right" })
                return steps
            }
            k += 1
            i += 1
        } else {
            steps.push({ text: text, word: word, back: back, i: i, k: k, same: false, note: k > 0 ? "{text[i]} is not {word[k]}. The last {back[k - 1]} still fit, so go on from there" : "{text[i]} is not {word[0]}: next letter" })
            if k > 0 { k = back[k - 1] } else { i += 1 }
        }
    }
    return steps
}
```

### Algorithm: `knapsack.qid`

```qid knapsack.qid
use "lab.qid"

app Knapsack {
    state steps = pack([{ name: "camera", kg: 3, worth: 6 }, { name: "book", kg: 1, worth: 1 }, { name: "tent", kg: 4, worth: 7 }, { name: "food", kg: 2, worth: 5 }], 7)
    state at = 0
    let now = steps[at]

    <window title="Knapsack" width={680} height={440} background={surface} color={on-surface}>
        <Lab title="Knapsack: 7 kg, what is worth taking?" note={now.note} at={at} last={steps.length - 1} go={n => { at = n }}>
            <col gap={4}>
                <row gap={4}>
                    <text width={150} />
                    <each kg in range(0, 7) key={kg}><text width={46} text-align="center" size={12} font="mono" color={on-surface-variant}>{kg} kg</text></each>
                </row>
                <each row, i in now.table key={i}>
                    <row gap={4} align="center">
                        <text width={150} size={13} weight={now.taken.contains(i) ? "bold" : "normal"}>{now.names[i]}</text>
                        <each v, kg in row key={kg}>
                            <box width={46} height={36} radius={8} animate="background 200ms"
                                 background={i == now.i and kg == now.kg ? primary-container : now.from.contains("{i},{kg}") ? tertiary-container : v == nil ? surface-low : surface-high}>
                                <text place="center" font="mono">{v ?? ""}</text>
                            </box>
                        </each>
                    </row>
                </each>
            </col>
        </Lab>
    </window>
}

fn pack(things, room) {
    let names = ["nothing"] + things.map(t => "{t.name}, {t.kg} kg, {t.worth}")
    let best = range(0, things.length).map(i => range(0, room).map(kg => i == 0 ? 0 : nil))
    let steps = [{ table: best, names: names, i: -1, kg: -1, from: [], taken: [], note: "Each row may use one thing more than the row above" }]

    for thing, k in things {
        let i = k + 1
        for kg in range(0, room) {
            let without = best[i - 1][kg]
            let with = kg >= thing.kg ? best[i - 1][kg - thing.kg] + thing.worth : -1
            best[i][kg] = max(without, with)
            steps.push({ table: best, names: names, i: i, kg: kg, taken: [], from: with > without ? ["{i - 1},{kg - thing.kg}"] : ["{i - 1},{kg}"],
                note: with < 0 ? "{thing.name} does not fit in {kg} kg" : with > without ? "Take it: {thing.worth} and the best for the other {kg - thing.kg} kg make {with}" : "Better without it: {without}" })
        }
    }

    let taken = []
    let kg = room
    for i in range(1, things.length).reverse() {
        if best[i][kg] != best[i - 1][kg] { taken.push(i); kg -= things[i - 1].kg }
    }
    steps.push({ table: best, names: names, i: things.length, kg: room, from: [], taken: taken, note: "Take {taken.map(i => things[i - 1].name).join(" and ")}: worth {best[things.length][room]}" })
    return steps
}
```

### Algorithm: `kruskal.qid`

```qid kruskal.qid
use "lab.qid"

app Kruskal {
    state steps = span()
    state at = 0
    let now = steps[at]

    <window title="Kruskal" width={680} height={440} background={surface} color={on-surface}>
        <Lab title="The cheapest way to join everything (Kruskal)" note={now.note} at={at} last={steps.length - 1} go={n => { at = n }}>
            <row gap={30} align="center">
                <box width={380} height={240}>
                    <each r in roads() key={"{r[0]}{r[1]}"}>
                        <Link a={towns()[r[0]]} b={towns()[r[1]]} tone={now.taken.contains(r) ? "done" : now.here == r ? "look" : now.refused.contains(r) ? "bad" : ""} />
                        <box x={(towns()[r[0]].x + towns()[r[1]].x) / 2 - 11} y={(towns()[r[0]].y + towns()[r[1]].y) / 2 - 10} width={22} height={20} radius={6} background={surface-low}>
                            <text place="center" size={12} font="mono">{r[2]}</text>
                        </box>
                    </each>
                    <each t in towns().keys() key={t}><Dot at={towns()[t]} value={t} tone="" /></each>
                </box>
                <col gap={4} width={110}>
                    <each r in roads().sort(r => r[2]) key={"{r[0]}{r[1]}"}>
                        <row gap={8} opacity={now.refused.contains(r) ? 0.4 : 1}>
                            <text font="mono" weight={now.taken.contains(r) ? "bold" : "normal"}>{r[0]} {r[1]}</text><spacer /><text font="mono">{r[2]}</text>
                        </row>
                    </each>
                    <divider />
                    <row><text>total</text><spacer /><text font="mono" weight="bold">{now.taken.map(r => r[2]).sum()}</text></row>
                </col>
            </row>
        </Lab>
    </window>
}

fn towns() { return { A: { x: 50, y: 60 }, B: { x: 190, y: 30 }, C: { x: 330, y: 70 }, D: { x: 90, y: 200 }, E: { x: 230, y: 150 }, F: { x: 340, y: 210 } } }
fn roads() { return [["A", "B", 4], ["B", "C", 5], ["A", "D", 7], ["B", "E", 3], ["C", "E", 6], ["D", "E", 8], ["E", "F", 2], ["C", "F", 9]] }

fn top(parent, t) {
    while parent[t] != t { t = parent[t] }
    return t
}

fn span() {
    let parent = {}
    for t in towns().keys() { parent[t] = t }
    let taken = []
    let refused = []
    let steps = [{ taken: [], refused: [], here: nil, note: "Look at the roads from cheap to dear" }]

    for r in roads().sort(r => r[2]) {
        let a = top(parent, r[0])
        let b = top(parent, r[1])
        if a == b {
            refused.push(r)
            steps.push({ taken: taken, refused: refused, here: r, note: "{r[0]} and {r[1]} are joined already: this road would only make a circle" })
        } else {
            parent[a] = b
            taken.push(r)
            steps.push({ taken: taken, refused: refused, here: r, note: "{r[0]} to {r[1]} for {r[2]} joins two parts: build it" })
        }
    }
    return steps
}
```

### Algorithm: `lru-cache.qid`

```qid lru-cache.qid
app LruCache {
    // The newest is first. A real cache finds an item with a map; the list is the order of use.
    state cache = [{ key: "B", value: 2 }, { key: "A", value: 1 }]
    state room = 4
    state hits = 0
    state misses = 0
    state said = "Press a letter to read it from the cache"

    fn read(key) {
        let i = cache.map(c => c.key).index-of(key)
        if i >= 0 {
            let item = cache[i]
            cache.remove(i)
            cache.insert(0, item)
            hits += 1
            said = "{key} was there: a hit. It moves to the front"
            return item.value
        }
        misses += 1
        let value = "ABCDEFGH".index-of(key) + 1
        cache.insert(0, { key: key, value: value })
        said = "{key} was not there: fetched and put in front"
        if cache.length > room {
            let old = cache.pop()
            said = "{key} was not there. {old.key} was used longest ago and has to go"
        }
        return value
    }

    <window title="LRU cache" width={680} height={440} background={surface} color={on-surface}>
        <col width="fill" height="fill" padding={20} gap={16}>
            <text size={18} weight="semibold">LRU cache: forget what was used longest ago</text>
            <box width="fill" grow={1} background={surface-low} radius={16}>
                <row place="center" gap={10} height={92}>
                    <each c in cache key={c.key}>
                        <col width={84} height={92} radius={14} background={surface-high} align="center" justify="center" gap={2}
                             animate="layout 350ms spring" enter="pop 200ms" exit="slide-down 200ms, fade 200ms">
                            <text size={26} weight="bold">{c.key}</text>
                            <text size={12} font="mono" color={on-surface-variant}>value {c.value}</text>
                        </col>
                    </each>
                </row>
                <text place="bottom-left" margin={14} size={12} color={on-surface-variant}>newest on the left, oldest on the right</text>
                <text place="bottom-right" margin={14} size={12} font="mono" color={on-surface-variant}>{cache.length} of {room}</text>
            </box>
            <text color={on-surface-variant}>{said}</text>
            <row gap={8} width="fill" align="center">
                <each k in ["A", "B", "C", "D", "E", "F", "G", "H"] key={k}>
                    <button class="key" on-click={ read(k) }><text font="mono" weight="semibold">{k}</text></button>
                </each>
                <spacer />
                <text font="mono" size={13}>{hits} hits, {misses} misses</text>
            </row>
        </col>
    </window>
}
style key { background: surface-high; radius: 10; padding: 9 14; :hover { background: surface-highest } }
```

### Algorithm: `next-greater.qid`

```qid next-greater.qid
use "lab.qid"

app NextGreater {
    state steps = warmer([21, 19, 18, 22, 20, 17, 23, 24])
    state at = 0
    let now = steps[at]

    <window title="Next greater" width={680} height={440} background={surface} color={on-surface}>
        <Lab title="How long until a warmer day? (monotonic stack)" note={now.note} at={at} last={steps.length - 1} go={n => { at = n }}>
            <row gap={34} align="end">
                <row gap={8} align="end">
                    <each t, i in now.list key={i}>
                        <col align="center" gap={6}>
                            <text font="mono" size={13}>{t}°</text>
                            <box width={42} height={(t - 14) * 13} radius={8} animate="background 200ms"
                                 background={i == now.i ? primary : now.stack.contains(i) ? tertiary-container : surface-highest} />
                            <text font="mono" weight="bold" size={15}>{now.wait[i] ?? "?"}</text>
                        </col>
                    </each>
                </row>
                <col width={100} gap={4}>
                    <each i in now.stack.reverse() key={i}>
                        <box width="fill" height={26} radius={7} background={tertiary-container} enter="slide-down 150ms"><text place="center" font="mono" size={12}>day {i}, {now.list[i]}°</text></box>
                    </each>
                    <text size={12} color={on-surface-variant}>still waiting</text>
                </col>
            </row>
        </Lab>
    </window>
}

fn warmer(list) {
    let wait = list.map(t => nil)
    let stack = []
    let steps = [{ list: list, wait: wait, stack: stack, i: -1, note: "The stack holds the days that still wait for a warmer one" }]
    for t, i in list {
        // Everyone on top who is colder than today has found their day.
        while stack.length > 0 and list[stack[-1]] < t {
            let d = stack.pop()
            wait[d] = i - d
            steps.push({ list: list, wait: wait, stack: stack, i: i, note: "{t}° is warmer than day {d}: it waited {i - d}" })
        }
        stack.push(i)
        steps.push({ list: list, wait: wait, stack: stack, i: i, note: "Day {i} waits too" })
    }
    for d in stack { wait[d] = 0 }
    steps.push({ list: list, wait: wait, stack: [], i: -1, note: "Every day went on the stack once and off once: O(n), not O(n²)" })
    return steps
}
```

### Algorithm: `prefix-sums.qid`

```qid prefix-sums.qid
app PrefixSums {
    state list = [3, 1, 4, 1, 5, 9, 2, 6, 5, 3]
    state from = 2
    state to = 6
    let sums = running(list)

    <window title="Prefix sums" width={680} height={440} background={surface} color={on-surface}>
        <col width="fill" height="fill" padding={20} gap={16}>
            <text size={18} weight="semibold">Prefix sums: the sum of any part, at once</text>
            <box width="fill" grow={1} background={surface-low} radius={16}><col place="center" gap={18}>
                <row gap={6}>
                    <text width={44} size={12} color={on-surface-variant}>list</text>
                    <each v, i in list key={i}>
                        <button class="cell" background={i >= from and i <= to ? primary-container : surface-high} on-click={ if abs(i - from) <= abs(i - to) { from = min(i, to) } else { to = i } }>
                            <text place="center" font="mono" weight="semibold">{v}</text>
                        </button>
                    </each>
                </row>
                <row gap={6}>
                    <text width={44} size={12} color={on-surface-variant}>sums</text>
                    <each s, i in sums key={i}>
                        <box class="cell" background={i == to + 1 ? primary-container : i == from ? tertiary-container : surface-high}><text place="center" font="mono">{s}</text></box>
                    </each>
                </row>
                <text size={17}>sums[{to + 1}] - sums[{from}] = {sums[to + 1]} - {sums[from]} = {sums[to + 1] - sums[from]}</text>
            </col></box>
            <text color={on-surface-variant}>Click a number to move the nearer end of the part. However long the part is, it takes one subtraction.</text>
            <row gap={14} width="fill" align="center">
                <text width={44}>from</text><slider value={from} min={0} max={9} step={1} grow={1} on-change={ from = min(event.value, to) } />
                <text width={24}>to</text><slider value={to} min={0} max={9} step={1} grow={1} on-change={ to = max(event.value, from) } />
            </row>
        </col>
    </window>
}

// sums[i] is everything before number i.
fn running(list) {
    let sums = [0]
    for v in list { sums.push(sums.last + v) }
    return sums
}
style cell { width: 44; height: 44; radius: 10; animate: background 200ms }
```

### Algorithm: `radix-sort.qid`

```qid radix-sort.qid
use "lab.qid"

app RadixSort {
    state steps = radix-sort([329, 457, 657, 839, 436, 720, 355])
    state at = 0
    let now = steps[at]

    <window title="Radix sort" width={680} height={440} background={surface} color={on-surface}>
        <Lab title="Radix sort" note={now.note} at={at} last={steps.length - 1} go={n => { at = n }}>
            <col gap={18} align="center">
                <row gap={6}>
                    <each v, i in now.list key={i}><Cell value={v ?? ""} tone={v == nil ? "gone" : i == now.i ? "move" : ""} wide={52} /></each>
                </row>
                <row gap={6} align="end" height={150}>
                    <each b, d in now.buckets key={d}>
                        <col gap={4} align="center" justify="end">
                            <each v in b key={v}>
                                <box width={48} height={24} radius={7} background={secondary-container} enter="slide-down 200ms">
                                    <text place="center" font="mono" size={12}>{v}</text>
                                </box>
                            </each>
                            <box width={48} height={2} background={d == now.digit ? primary : outline-variant} />
                            <text font="mono" size={12} color={on-surface-variant}>{d}</text>
                        </col>
                    </each>
                </row>
            </col>
        </Lab>
    </window>
}

fn radix-sort(list) {
    let empty = range(10).map(d => [])
    let steps = [{ list: list, buckets: empty, i: -1, digit: -1, note: "Ten buckets, one for each digit. Nothing is ever compared" }]
    let names = ["ones", "tens", "hundreds"]

    for place, p in [1, 10, 100] {
        let buckets = empty
        let left = list
        for v, i in list {
            let digit = floor(v / place) % 10
            buckets[digit].push(v)
            left[i] = nil
            steps.push({ list: left, buckets: buckets, i: i, digit: digit, note: "The {names[p]} of {v} is {digit}" })
        }
        // Take them out again, bucket by bucket. Those with the same digit keep their order.
        list = []
        for b in buckets { list = list + b }
        steps.push({ list: list, buckets: empty, i: -1, digit: -1, note: "Collected: in order by their {names[p]}" })
    }
    steps.push({ list: list, buckets: empty, i: -1, digit: -1, note: "Sorted after three rounds, one for each digit. O(d · n)" })
    return steps
}
```

### Algorithm: `subsets.qid`

```qid subsets.qid
use "lab.qid"

app Subsets {
    state steps = choose(["A", "B", "C", "D"])
    state at = 0
    let now = steps[at]

    <window title="Subsets" width={680} height={440} background={surface} color={on-surface}>
        <Lab title="Every choice from four things (backtracking)" note={now.note} at={at} last={steps.length - 1} go={n => { at = n }}>
            <col gap={26} align="center">
                <row gap={8}>
                    <each x, i in now.list key={x}><Cell value={x} tone={now.chosen.contains(x) ? "move" : i < now.i ? "gone" : ""} under={i < now.i ? (now.chosen.contains(x) ? "in" : "out") : ""} wide={52} /></each>
                </row>
                <grid columns={8} gap={6}>
                    <each n in range(16) key={n}>
                        <box width={62} height={30} radius={8} background={n < now.found.length ? secondary-container : surface-high} animate="background 200ms">
                            <text place="center" font="mono" size={12}>{n < now.found.length ? (now.found[n] == "" ? "none" : now.found[n]) : ""}</text>
                        </box>
                    </each>
                </grid>
            </col>
        </Lab>
    </window>
}

fn choose(list) { return decide(list, 0, [], { found: [], steps: [{ list: list, i: 0, chosen: [], found: [], note: "For each thing there are two ways: with it, or without it" }] }).steps }

// out is passed along and handed back: a function cannot change what it was given for its caller.
fn decide(list, i, chosen, out) {
    if i == list.length {
        out.found.push(chosen.join(""))
        out.steps.push({ list: list, i: i, chosen: chosen, found: out.found, note: chosen.length > 0 ? "Everything decided: {chosen.join(" ")}" : "Everything decided: nothing at all" })
        return out
    }
    out.steps.push({ list: list, i: i + 1, chosen: chosen + [list[i]], found: out.found, note: "With {list[i]}" })
    out = decide(list, i + 1, chosen + [list[i]], out)
    out.steps.push({ list: list, i: i + 1, chosen: chosen, found: out.found, note: "Back, and now without {list[i]}" })
    return decide(list, i + 1, chosen, out)
}
```

### Algorithm: `topological-sort.qid`

```qid topological-sort.qid
use "lab.qid"

app TopologicalSort {
    state steps = order()
    state at = 0
    let now = steps[at]

    <window title="Topological sort" width={680} height={440} background={surface} color={on-surface}>
        <Lab title="Topological sort: what has to come first" note={now.note} at={at} last={steps.length - 1} go={n => { at = n }}>
            <col gap={12} align="center">
                <box width={580} height={190}>
                    <each l in links() key={"{l[0]}{l[1]}"}>
                        <Link a={places()[l[0]]} b={places()[l[1]]} tone={now.done.contains(l[0]) ? "done" : ""} />
                    </each>
                    <each name in places().keys() key={name}>
                        <Dot at={places()[name]} value={name} under={now.waits[name]}
                             tone={name == now.here ? "move" : now.done.contains(name) ? "done" : now.ready.contains(name) ? "look" : ""} />
                    </each>
                </box>
                <text size={12} color={on-surface-variant}>Below each: how many it still waits for</text>
                <row gap={6} height={58}>
                    <each name in now.done key={name}><Cell value={name} tone="done" /></each>
                </row>
            </col>
        </Lab>
    </window>
}

// Left has to be finished before right.
fn links() { return [["A", "C"], ["B", "C"], ["B", "D"], ["C", "E"], ["D", "E"], ["D", "F"], ["E", "G"], ["F", "G"]] }

fn places() {
    return { A: { x: 40, y: 40 }, B: { x: 40, y: 140 }, C: { x: 200, y: 40 }, D: { x: 200, y: 140 }, E: { x: 370, y: 40 }, F: { x: 370, y: 140 }, G: { x: 530, y: 90 } }
}

// Kahn's way: count what everyone waits for, and take whoever waits for nothing.
fn order() {
    let waits = { A: 0, B: 0, C: 0, D: 0, E: 0, F: 0, G: 0 }
    for l in links() { waits[l[1]] += 1 }
    let ready = waits.keys().filter(n => waits[n] == 0)
    let done = []
    let steps = [{ waits: waits, ready: ready, done: done, here: "", note: "{ready.join(" and ")} wait for nothing, so they can start" }]

    while ready.length > 0 {
        let n = ready.first
        ready.remove(0)
        done.push(n)
        let freed = []
        for l in links() {
            if l[0] == n {
                waits[l[1]] -= 1
                if waits[l[1]] == 0 { ready.push(l[1]); freed.push(l[1]) }
            }
        }
        steps.push({ waits: waits, ready: ready, done: done, here: n, note: freed.length > 0 ? "{n} is finished. {freed.join(", ")} can start now" : "{n} is finished" })
    }
    steps.push({ waits: waits, ready: [], done: done, here: "", note: done.length == 7 ? "An order that works: {done.join(", ")}" : "They wait for each other in a circle" })
    return steps
}
```

### Algorithm: `tortoise-hare.qid`

```qid tortoise-hare.qid
use "lab.qid"

app TortoiseHare {
    state steps = race([1, 2, 3, 4, 5, 6, 7, 8, 3])
    state at = 0
    let now = steps[at]

    <window title="Tortoise and hare" width={680} height={440} background={surface} color={on-surface}>
        <Lab title="Is there a circle in the list? (Floyd)" note={now.note} at={at} last={steps.length - 1} go={n => { at = n }}>
            <box width={600} height={250}>
                <each n in range(9) key={n}><Link a={spot(n)} b={spot(now.next[n])} tone={n == 8 ? "look" : ""} /></each>
                <each n in range(9) key={n}><Dot at={spot(n)} value={n} tone={n == now.slow and n == now.fast ? "done" : ""} /></each>
                <box x={spot(now.slow).x - 21} y={spot(now.slow).y - 46} class="tag" background={primary-container} animate="x 350ms ease-in-out, y 350ms ease-in-out"><text place="center" size={11}>slow</text></box>
                <box x={spot(now.fast).x - 21} y={spot(now.fast).y + 24} class="tag" background={tertiary-container} animate="x 350ms ease-in-out, y 350ms ease-in-out"><text place="center" size={11}>fast</text></box>
            </box>
        </Lab>
    </window>
}

fn spot(n) {
    if n < 3 { return { x: 50 + n * 90, y: 125 } }
    return { x: 420 - cos((n - 3) * 60) * 110, y: 125 - sin((n - 3) * 60) * 85 }
}

fn race(next) {
    let slow = 0
    let fast = 0
    let steps = [{ next: next, slow: 0, fast: 0, note: "Both start at 0. Slow goes one step at a time, fast goes two" }]
    while true {
        slow = next[slow]
        fast = next[next[fast]]
        steps.push({ next: next, slow: slow, fast: fast, note: slow == fast ? "They meet at {slow}, so there is a circle" : "Slow is at {slow}, fast at {fast}" })
        if slow == fast { break }
    }
    // From here and from the start it is equally far to where the circle begins.
    slow = 0
    steps.push({ next: next, slow: slow, fast: fast, note: "Slow goes back to the start. Now both go one step at a time" })
    while slow != fast {
        slow = next[slow]
        fast = next[fast]
        steps.push({ next: next, slow: slow, fast: fast, note: slow == fast ? "They meet at {slow}: that is where the circle begins" : "Slow is at {slow}, fast at {fast}" })
    }
    return steps
}
style tag { width: 42; height: 22; radius: full }
```

### Algorithm: `trie.qid`

```qid trie.qid
app Trie {
    state words = ["car", "card", "care", "cat", "dog", "door", "dot"]
    state typed = "ca"
    let tree = build(words)
    let here = walk(tree, typed.lower())
    let found = here == nil ? [] : collect(here, typed.lower())

    <window title="Trie" width={680} height={440} background={surface} color={on-surface}>
        <col width="fill" height="fill" padding={20} gap={14}>
            <text size={18} weight="semibold">Trie: words that share their beginning</text>
            <row gap={10} width="fill">
                <input bind={typed} placeholder="Type the start of a word" autofocus grow={1} class="field"
                       on-submit={ if typed != "" and not words.contains(typed.lower()) { words.push(typed.lower()) } } />
                <button class="key" on-click={ if typed != "" and not words.contains(typed.lower()) { words.push(typed.lower()) } }><text>Add the word</text></button>
            </row>
            <row gap={14} width="fill" grow={1}>
                <scroll width={300} height="fill" background={surface-low} radius={16} padding={14}>
                    <Branch at={tree} letter="" path="" typed={typed.lower()} deep={0} />
                </scroll>
                <col grow={1} gap={6}>
                    <text size={13} color={on-surface-variant}>{found.length} words begin with "{typed}"</text>
                    <each w in found key={w}>
                        <row class="word" enter="fade 150ms" animate="layout 200ms">
                            <text weight="bold">{w.slice(0, typed.length)}</text><text>{w.slice(typed.length)}</text>
                        </row>
                    </each>
                </col>
            </row>
        </col>
    </window>
}

// A place in the tree is a record: its letters, and whether a word ends here.
component Branch(at, letter, path, typed, deep) {
    <col gap={3}>
        <if when={letter != ""}>
            <row gap={8} align="center" padding={[0, 0, 0, deep * 18]}>
                <box width={26} height={26} radius={8} background={path != "" and typed.starts-with(path) ? primary-container : surface-high} animate="background 200ms">
                    <text place="center" font="mono" weight="semibold">{letter}</text>
                </box>
                <if when={at.word}><text size={12} color={on-surface-variant}>{path}</text></if>
            </row>
        </if>
        <each k in at.next.keys() key={k}>
            <Branch at={at.next[k]} letter={k} path={path + k} typed={typed} deep={letter == "" ? 0 : deep + 1} />
        </each>
    </col>
}

fn build(words) {
    let root = { word: false, next: {} }
    for w in words { root = insert(root, w) }
    return root
}

// Values are never changed behind your back: insert gives back a new tree.
fn insert(at, word) {
    if word == "" { at.word = true; return at }
    let c = word[0]
    at.next[c] = insert(at.next[c] ?? { word: false, next: {} }, word.slice(1))
    return at
}

fn walk(at, text) {
    if text == "" { return at }
    let next = at.next[text[0]]
    return next == nil ? nil : walk(next, text.slice(1))
}

fn collect(at, path) {
    let out = at.word ? [path] : []
    for k in at.next.keys() { out = out + collect(at.next[k], path + k) }
    return out
}

style field { background: surface-low; radius: 12; padding: 10 14 }
style key { background: surface-high; radius: 12; padding: 10 14; :hover { background: surface-highest } }
style word { background: surface-low; radius: 10; padding: 8 12; width: fill }
```

### Algorithm: `union-find.qid`

```qid union-find.qid
use "lab.qid"

app UnionFind {
    state steps = join-all(9, [[0, 1], [2, 3], [1, 3], [5, 6], [7, 8], [6, 8], [0, 2], [3, 8]])
    state at = 0
    let now = steps[at]

    <window title="Union-find" width={680} height={440} background={surface} color={on-surface}>
        <Lab title="Union-find: who belongs together" note={now.note} at={at} last={steps.length - 1} go={n => { at = n }}>
            <col gap={26} align="center">
                <row gap={12}>
                    <each p, i in now.parent key={i}>
                        <box width={48} height={48} radius="full" background={mix(surface-high, shade(top(now.parent, i)), 0.55)}
                             border={i == now.a or i == now.b ? on-surface : outline-variant} animate="background 300ms">
                            <text place="center" font="mono" weight="semibold">{i}</text>
                        </box>
                    </each>
                </row>
                <col gap={6} align="center">
                    <text size={12} color={on-surface-variant}>parent</text>
                    <row gap={12}>
                        <each p, i in now.parent key={i}><Cell value={p} tone={p == i ? "done" : ""} wide={48} under={i} /></each>
                    </row>
                </col>
                <text>{now.groups} groups</text>
            </col>
        </Lab>
    </window>
}

fn shade(i) { return [#c0605a, #c89b54, #8a9a4a, #6b9e78, #5a9a98, #5e81ac, #7a78b0, #a5718c, #8b7560][i] }

fn top(parent, i) {
    while parent[i] != i { i = parent[i] }
    return i
}

fn join-all(count, pairs) {
    let parent = range(count)
    let size = range(count).map(i => 1)
    let groups = count
    let steps = [{ parent: parent, a: -1, b: -1, groups: groups, note: "Everyone starts alone: each is its own parent" }]

    for pair in pairs {
        let a = top(parent, pair[0])
        let b = top(parent, pair[1])
        if a == b {
            steps.push({ parent: parent, a: pair[0], b: pair[1], groups: groups, note: "{pair[0]} and {pair[1]} already share the top {a}: nothing to do" })
        } else {
            // The smaller group goes below the larger one, so the way up stays short.
            if size[a] < size[b] { let t = a; a = b; b = t }
            parent[b] = a
            size[a] = size[a] + size[b]
            groups -= 1
            steps.push({ parent: parent, a: pair[0], b: pair[1], groups: groups, note: "Join {pair[0]} and {pair[1]}: the parent of {b} is now {a}" })
        }
    }
    return steps
}
```

---

## Final checklist before answering with `.qid` code

- [ ] One `app Name { ... }` or `shell Name { ... }` at top level.
- [ ] All UI inside `<window>` (for `app`) or `<surface>` (for `shell`).
- [ ] No HTML (`div`, `span`, `p`), no React (`className`, `onClick`), no JS (`const`, `function`).
- [ ] No `switch` / `case` — use `if / else if / else`, record lookup `{ ... }[key] ?? default`, or ternary `? :`.
- [ ] Spaces around `-` when subtracting (`a - b`).
- [ ] `<else-if>` / `<else>` sit immediately after `<if>` inside the same parent.
- [ ] `<each x in list key={x.id}>` uses a stable `key`, never the index `i` for dynamic lists.
- [ ] `animate` only names valid properties (use `layout`, never `padding` or `margin`).
- [ ] Colors use theme tokens (`surface`, `primary`, `on-surface`, etc.) instead of hardcoded dark hex values.
- [ ] Icons use valid dash-case Material Symbols names.
