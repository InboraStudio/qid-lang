---
title: Properties
summary: Every property a tag or a style can have.
order: 4
---
Words go in quotes and anything else in braces: `align="center"`, `gap={8}`. A property that is only on or off can stand alone: `glass`, `filled`, `clip`.

## Size and room

```list
width, height | pixels, `"50%"`, `"fill"` or `"auto"`
min-width, max-width | the least and the most
min-height, max-height | the same for the height
grow | takes its share of the room that is left: `1`, or `2` for twice as much
padding | the room inside. One to four numbers: top, right, bottom, left
margin | the room around it, in the same order
gap | the room between the things in a row, col or grid
```

## Place

```list
align | across the row or column: `start`, `center`, `end`, `stretch`
justify | along it: `start`, `center`, `end`, `between`, `around`
place | in a box: `top-left`, `top`, `top-right`, `left`, `center`, `right`, `bottom-left`, `bottom`, `bottom-right`
columns | how many columns a grid has
wrap | a row that goes on below when it is full
x, y | moves the tag this many pixels from its place, without moving the others
```

## Looks

```list
background | a colour or a `gradient(...)`
color | of the text and icons inside
opacity | `0` for invisible, `1` for solid
radius | how round the corners are. One to four numbers from the top left, or `"full"`
border | `border={outline}`, or with a thickness first: `border="2 outline"`
shadow | `none`, `control`, `card`, `popup`, `window`
shape | `cookie`, `cookie9`, `cookie7`, `cookie6`, `cookie4`, `flower`, `clover`, `pentagon`, `hexagon`, `squircle` or `none`
clip | cuts off what sticks out
scale | `1` is its own size
rotate | degrees, around the middle of the tag
visible | `{false}` hides it, and it takes no room
cursor | `arrow`, `hand`, `text`, `grab`, `move`
class | the names of the styles to use
```

```qid live shapes.qid
app Shapes {
    <window title="Shapes" width={620} height={250} background={surface} color={on-surface}>
        <grid place="center" columns={5} gap={16}>
            <each s, i in ["cookie", "cookie9", "cookie7", "cookie6", "cookie4", "flower", "clover", "pentagon", "hexagon", "squircle"] key={s}>
                <col align="center" gap={6}><box width={64} height={64} shape={s} background={i % 2 == 0 ? primary-container : tertiary-container} /><text size={12}>{s}</text></col>
            </each>
        </grid>
    </window>
}
```

## Text and icons

```list
size | in pixels, for text and icons
weight | `normal`, `medium`, `semibold`, `bold`, `extrabold`
font | `ui`, or `mono` where every letter is as wide
lines | the most lines. What does not fit ends in dots
text-align | `start`, `center`, `end`
line-height | the height of a line
tracking | extra room between letters
text | the words, instead of writing them between the tags
name | which icon
filled | the solid form of an icon
```

## Pictures and controls

```list
src | the file, or a picture the desktop gives you
fit | `cover` fills and cuts off, `contain` shows all of it, `fill` stretches
value | what a control shows
bind | ties a control to a state, in both directions
min, max, step | the range of a slider, and how far it jumps
track | the colour of the part that is not filled
thickness | of a ring
from, sweep | where a ring starts and how far it goes, in degrees
wave | the height of the wave in a progress bar
values | the numbers of a graph
placeholder, hint | what an empty input says
password | shows dots
autofocus | the input has the cursor when it appears
select | `"all"` selects its text, `"name"` leaves out the ending of a file name
disabled | cannot be used
drag | makes a tag something you can pick up. The value goes to `on-drop`
scroll-to | `{200}` puts that point at the top, `{[top, bottom]}` moves just far enough
window | which window a preview shows
```

## Panels and windows

```list
edge | `top`, `bottom`, `left`, `right`, or `none` for the middle
reserve | keeps windows out of this many pixels
layer | `background`, `bottom` below the windows, `top`, `overlay` above everything
open | shows and hides it
focus | the keyboard: `never`, `click`, `take`
glass | blurs what is behind
blur | how much
side | where a popover goes: `above`, `below`, `left`, `right`
title | of a window
floating | a window above the tiles
moves | a tag that drags its window along
```

## Motion

```list
animate | which properties move when they change, and how
enter, exit | how a tag comes and goes
```

These have [a page of their own](/reference/motion).

## For the language

```list
when | the condition of `if` and `else-if`
in | the list of `each`, as in `<each x in list>`
key | tells the items of a list apart
id | a name for the tag, for yourself
```

## Other spellings

These mean the same: `bg` for `background`, `font-size` for `size`, `font-weight` for `weight`, `font-family` for `font`, `border-radius` and `round` for `radius`, `space` for `gap`, `text-color` for `color`, `checked` for `value`, `w` for `width` and `h` for `height`.
