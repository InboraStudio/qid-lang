---
title: Tags
summary: Everything that can stand between < and >.
order: 3
---
All tags take the size, look and motion [properties](/reference/properties). Listed here is what is special about each.

## That hold others

```list
row | next to each other. `gap`, `align`, `justify`, `wrap`
col | below each other. `gap`, `align`, `justify`
box | on top of each other. Each goes to its `place`
grid | `columns={3}`, with `gap`
scroll | a column that can be longer than its room. `scroll-to` brings something into view
```

## That show something

```list
text | words. `size`, `weight`, `font`, `lines`, `text-align`, `line-height`, `tracking`
icon | `name` from Material Symbols, `filled`, `size`
image | `src` is a file next to the program or a picture the desktop gives you. `fit`
progress | a bar. `value`, `min`, `max`, `track`, and `wave={3}` for a wave
ring | the same in a circle. `thickness`, `from` and `sweep` in degrees
graph | a line through a list of `values`. `min`, `max`
divider | a thin line
spacer | takes the room that is left
corner | an inside corner: `<corner place="top-left" size={24} color={surface} />` makes the screen look rounded below a bar
preview | a live window, small: `<preview window={w.id} />`. In Quinland
```

## That you use

```list
button | reacts to the pointer and to Enter. Its contents can be anything
input | a line of text. `bind` or `value`, `placeholder`, `password`, `autofocus`, `select`
slider | `bind` or `value`, `min`, `max`, `step`
toggle | a switch. `bind` or `value`
```

```qid live tags.qid
app Tags {
    state words = "Type here"
    state n = 40
    state on = true

    <window title="Tags" width={620} height={300} background={surface} color={on-surface}>
        <row width="fill" height="fill" padding={24} gap={30} align="center">
            <col gap={16} width={250}>
                <input bind={words} width="fill" background={surface-low} radius={12} padding="10 14" />
                <slider bind={n} max={100} width="fill" />
                <progress value={n} max={100} width="fill" />
                <progress value={n} max={100} width="fill" wave={3} />
                <row gap={12} align="center"><toggle bind={on} /><text>{on ? "On" : "Off"}</text></row>
            </col>
            <box width={120} height={120}><ring width={120} height={120} value={n} max={100} thickness={9} /><text place="center" size={24} weight="bold">{floor(n)}</text></box>
            <col gap={12} grow={1}>
                <graph values={range(24).map(i => 50 + sin(i * 30 + n * 4) * n / 2)} max={100} width="fill" height={90} />
                <row gap={12}><icon name="home" /><icon name="favorite" filled /><icon name="settings" /></row>
            </col>
        </row>
    </window>
}
```

## The outer ones

```list
window | an ordinary window. `title`, `width`, `height`, and in a shell also `open` and `floating`
surface | a panel of a shell. `edge`, `reserve`, `margin`, `layer`, `open`, `focus`, `glass`
popover | a panel that belongs to the tag it is written in. `open`, and `side` says where it goes
```

## That decide

```list
if, else-if, else | `when` says whether what is inside is there
each | `<each x in list key={x.id}>`
slot | the place for the contents of a component
```
