---
title: Properties
label: Design Properties
summary: Every design, layout, spacing, border, shadow, typography, control, panel and motion property a tag or style can have — with live playgrounds.
order: 4
---
Words go in quotes and expressions go in braces: `align="center"`, `gap={8}`, `background={surface-low}`. Boolean properties can stand alone as flags: `glass`, `filled`, `clip`, `wrap`, `disabled`, `password`, `autofocus`.

> tip: Any property can be written directly on a tag OR inside a reusable `style name { ... }` block with `:hover`, `:pressed`, `:focus`, `:disabled`, and `:dropping` states. Inline properties on a tag always override styles.

## Size and spacing

```list
width, height | Fixed pixels (`120`), percentage (`"50%"`), `"fill"` (match parent), or `"auto"` (fit content — the default)
min-width, max-width | Minimum and maximum width bounds (`px`, `"%"`, `"fill"`, or `"auto"`)
min-height, max-height | Minimum and maximum height bounds (`px`, `"%"`, `"fill"`, or `"auto"`)
grow | Flex share of remaining space inside a `row` or `col`. `grow={1}` fills leftover space; `grow={2}` takes twice as much as `grow={1}`. Boolean `grow` means `1`
padding | Inner space between a tag's edge and its children. 1 to 4 numbers: `all`, `vertical horizontal`, `top horizontal bottom`, or `top right bottom left`
margin | Outer space around a tag, using the same 1-to-4 number order as `padding`
gap | Space between neighboring children inside a `row`, `col`, `grid`, or `scroll`
```

Multi-value box shorthand works the same way for `padding`, `margin`, and `radius`:
- **1 value**: `padding={16}` → 16 on all four sides
- **2 values**: `padding="8 16"` → 8 top/bottom, 16 left/right
- **3 values**: `padding="8 16 12"` → 8 top, 16 left/right, 12 bottom
- **4 values**: `padding="6 12 18 24"` → top, right, bottom, left (clockwise)

```qid live box-spacing.qid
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

```list
align | Cross-axis alignment inside `row` or `col`: `start`, `center`, `end`, `stretch`
justify | Main-axis distribution inside `row` or `col`: `start`, `center`, `end`, `between`, `around`
place | Anchor position inside a `box` (9-point grid): `top-left`, `top`, `top-right`, `left`, `center`, `right`, `bottom-left`, `bottom`, `bottom-right`
columns | Number of equal-width columns inside a `grid`
wrap | Boolean on `row`. Lets items wrap onto new lines when a row fills up
x, y | Visual offset in pixels from the tag's laid-out position, without pushing siblings around
```

- Remember the axis rule: inside a **`row`**, `justify` moves left↔right and `align` moves top↕bottom. Inside a **`col`**, `justify` moves top↕bottom and `align` moves left↔right.
- Use **`place`** only for children inside a `<box>` (or directly positioned inside a window/surface).
- Use **`x` / `y`** for nudges, floating badges, drag interactions, and animated offsets (`animate="x 250ms spring, y 250ms spring"`).

```qid live align-place.qid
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

```list
background | Solid color token (`surface-low`), hex (`#1e1e24`), `rgba(...)`, or `gradient(angle, c1, c2, ...)` (up to 4 color stops; default angle 90°)
color | Text and icon color, inherited by child tags unless overridden
opacity | Transparency from `0` (invisible) to `1` (fully solid). Values outside `0..1` are clamped
radius | Corner rounding in pixels (1 to 4 values, clockwise from top-left) or `"full"` for pills and circles
border | 1px outline with `border={outline}`, width + color with `border="2 outline"`, or dynamic string `border={on ? "2 primary" : "1 outline"}`
shadow | Drop shadow preset: `none`, `control`, `card`, `popup`, `window`
shape | Expressive clip mask: `none`, `cookie`, `cookie9`, `cookie7`, `cookie6`, `cookie4`, `flower`, `clover`, `pentagon`, `hexagon`, `squircle`
clip | Boolean. Clips any child content that sticks out past the tag's rounded rect or border
scale | Uniform scale multiplier around the center (`1` = normal size, `0.96` = subtle press feedback)
rotate | Rotation in degrees around the center of the tag
visible | Boolean. `{false}` hides the tag completely and removes it from layout space
cursor | Pointer cursor on hover: `arrow`, `hand`, `text`, `grab`, `move`
class | Space-separated style names: `class="btn primary"` (later style wins; inline props win over all)
```

> note: `opacity={0}` keeps a tag's layout box reserved (useful for fade transitions), while `visible={false}` collapses its space to zero.

```qid live looks-transform.qid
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

```qid live shapes.qid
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

```list
size | Font or icon size in pixels (`size={14}`)
weight | Named weight (`normal` = 400, `medium` = 500, `semibold` = 600, `bold` = 700, `extrabold` = 800) or numeric weight (`weight={600}`)
font | Font family: `ui` (proportional default) or `mono` (fixed-width, ideal for code, counters, and tables)
lines | Maximum visible lines on `<text>`. Overflow ends in an ellipsis (`...`)
text-align | Horizontal alignment of multi-line text: `start`, `center`, `end`
line-height | Height of each text line in pixels
tracking | Extra letter spacing in pixels
text | Text string passed as an attribute instead of between `<text>...</text>`
name | Material Symbols icon name (for `<icon />`), using dash-case like `"settings"` or `"volume-up"`
filled | Boolean flag on `<icon />` to draw the solid filled glyph variant
```

```qid live typography.qid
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

```list
src | File path next to the program, or a system image source (like `music.picture`)
fit | How an `<image>` fills its box: `cover` (fill & crop), `contain` (fit inside), `fill` (stretch)
value | Current value displayed by `input`, `slider`, `toggle`, `progress`, or `ring`
bind | Two-way binding between a state variable and `input`, `slider`, or `toggle`
min, max, step | Range limits and snap step for `slider`, `progress`, `ring`, and `graph`
track | Unfilled background track color on `slider`, `progress`, or `ring`
thickness | Stroke thickness in pixels on `<ring>`
from, sweep | Start angle and arc length in degrees on `<ring>` (e.g. `from={135} sweep={270}`)
wave | Wave amplitude in pixels on `<progress>` (`wave={3}` for an animated wave bar)
values | List of numeric samples plotted by `<graph>`
placeholder, hint | Placeholder text shown inside an empty `<input>`
password | Boolean on `<input>` that masks typed characters with dots
autofocus | Boolean on `<input>` that focuses the field immediately when it appears
select | Auto-selection mode when an `<input>` focuses: `none`, `all`, or `name` (excludes file extension)
disabled | Boolean that grays out a control and blocks interaction
drag | Marks a tag as draggable and sets the payload received as `event.value` in `on-drop`
scroll-to | On `<scroll>`: `{y}` puts that offset at the top; `{[top, bottom]}` scrolls just enough to reveal the range
window | Window ID passed to `<preview window={w.id} />` in a Quinland shell
```

## Panels, windows and glass

```list
title | Window title text on `<window>`
floating | Boolean on a `<window>` inside a `shell` to float above tiled windows
moves | Boolean marking a tag (like a custom titlebar) that drags its window when held
open | Boolean showing or hiding a `<surface>`, `<popover>`, or shell `<window>`
edge | Screen edge where a `<surface>` docks: `top`, `bottom`, `left`, `right`, or `none` (centered/floating)
reserve | Space in pixels kept clear for a docked `<surface>` so tiled windows never slide underneath it
layer | Stacking plane for a `<surface>`: `background`, `bottom`, `top`, or `overlay`
focus | Keyboard focus rule for a `<surface>`: `never`, `click`, or `take`
glass | Boolean that blurs what sits behind a `<surface>` or frosted panel
blur | Blur radius strength used with `glass`
side | Anchor direction for a `<popover>`: `above`, `below`, `left`, `right`
```

## Motion properties

```list
animate | Transitions properties when they change: `"width 400ms spring, background 200ms"`
enter | Entrance animation when a tag or surface appears: `"fade 200ms, slide-up 250ms emphasized"`
exit | Exit animation when a tag or surface disappears: `"fade 150ms, scale 150ms"`
```

See [Motion](/reference/motion) for every animatable property, curve preset, delay syntax, and interactive spring demos.

## Language attributes

```list
when | Condition expression for `<if>` and `<else-if>` (`cond` and `test` are accepted aliases)
in | List expression iterated by `<each x in list>`
key | Unique identity expression on `<each>` so animations and focus track the right item when lists change
id | Optional identifier name on a tag
```

## Property aliases

These shorthand spellings resolve directly to their canonical names in the compiler:

```list
bg | Same as `background`
w, h | Same as `width` and `height`
font-size | Same as `size`
font-weight | Same as `weight`
font-family | Same as `font`
border-radius, round | Same as `radius`
space | Same as `gap`
text-color | Same as `color`
checked | Same as `value` (useful on `toggle`)
cond, test | Same as `when` (on `<if>` and `<else-if>`)
```
