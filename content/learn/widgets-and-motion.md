---
title: Controls, pictures and motion
label: 7. Controls & motion
summary: Sliders, switches, icons and progress, and how to make a change move instead of jump.
level: Medium
minutes: 15
order: 7
---
## The controls

```live apps/controls
```

An `input` has `placeholder`, `password`, `autofocus` and `select`. It runs `on-change` at every letter and `on-submit` on Enter, with the text in `event.value`. A `slider` has `min`, `max` and `step`. `progress` and `ring` show a `value` between `min` and `max`, and `graph` draws a list of `values`.

## Icons and pictures

`<icon name="volume-up" />` is an icon from Material Symbols, `filled` for the solid one. Names have dashes. [Search the icons](/reference/icons).

`<image src="cat.png" />` is a file next to the program. `fit` is `cover`, `contain` or `fill`. Apps, songs, files and wallpapers bring a picture of their own, so `<image src={music.picture} />` works as well.

`shape` gives a box, a button or an image another outline: `cookie`, `flower`, `clover`, `hexagon` and [a few more](/reference/properties).

## Making it move

Say with `animate` which properties move and how. Then just change them.

```qid live move.qid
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

```live apps/motion
```

A spring that is sent somewhere else on the way keeps its speed. Click quickly twice to see it.

## Coming and going

`enter` and `exit` do the same for something that appears or leaves. `animate="layout 300ms"` moves a tag to its new place when something around it changes.

```qid live list.qid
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

```live apps/board
```

`on-drag` is for moving something yourself. A tag that sets its own `x` and `y` in it stays under the pointer while it is held, and follows its `animate` again once it is let go.

> tip: **Try changing this!** Open `move.qid`, change `spring` to `bouncy`, and add `rotate={wide ? 180 : 0}` plus `rotate 400ms bouncy` to `animate`.
