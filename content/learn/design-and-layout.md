---
title: Layout and looks
label: 5. Layout and looks
summary: Put things next to each other, give them room, and use colours that follow the wallpaper.
level: Easy
minutes: 15
order: 5
---
Everything is a box inside another box. Five tags decide how what is inside them is placed.

## Rows, columns and boxes

- `row` puts things next to each other.
- `col` puts them below each other.
- `box` puts them on top of each other, each at its `place`.
- `grid` makes `columns={3}`.
- `scroll` is a column that can be longer than the room it has.

```qid live layout.qid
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

```qid live align.qid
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

```qid live colours.qid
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
