---
title: Your first window
label: 2. Your first window
summary: Understand tags, nesting, quotes vs braces, styles, and button clicks — and run your first .qid program on Quin OS or right here.
level: Easy
minutes: 10
order: 2
---
A `.qid` file is plain text that describes what is on the screen and what happens when someone uses it. Nothing has to be compiled: save the file and start it.

## Your first interactive program

```qid live hello.qid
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

```list
Quotes `"..."` | Fixed words: `align="center"`, `weight="bold"`, `title="Hello"`, `class="key"`
Braces `{...}` | Numbers, variables, colors, or formulas: `size={24}`, `gap={12}`, `background={surface}`, `width={w * 2}`
Flag alone | True/false switches turned on: `filled`, `clip`, `glass`, `wrap`, `disabled`, `password`
```

Braces work inside text too: `Pressed {count} times` or `Double is {count * 2}`. To show a literal `{` or `}`, type it twice (`{{` or `}}`).

## Running multiple steps on click

Inside `on-click={ ... }`, write one step per line or separate them with `;`:

```qid live steps.qid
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
