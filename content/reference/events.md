---
title: Events
summary: What can happen to a tag, and what event holds when it does.
order: 6
---
An event takes code between braces: `on-click={ count += 1 }`. Inside it, `event` has what belongs to it.

## The pointer

```list
on-click | pressed and let go on the same tag
on-double-click | twice in a row
on-right-click | with the right button
on-middle-click | with the middle one
on-press, on-release | the button goes down, and comes up
on-enter, on-leave | the pointer comes over it, and goes away
on-scroll | the wheel. `event.delta` is above 0 for up
on-drag | the pointer moves while the button is held
on-drop | something with `drag` landed here. `event.value` is what it carried
```

## Keys and controls

```list
on-key | a key. `event.key` is a letter, or a name such as `up`, `down`, `enter`, `escape` or `tab`
on-change | an input, slider or toggle was changed. `event.value` is the new value
on-submit | Enter in an input. `event.value` is the text
```

## Panels and windows

```list
on-dismiss | Escape, a press elsewhere, or someone closed the window
on-resize | the window has another size. `event.width` and `event.height`
```

## In event

```list
event.x, event.y | the pointer, inside the tag
event.window-x, event.window-y | the pointer, inside the window. A menu at the pointer needs these
event.shift, event.ctrl, event.alt | which keys are held
event.typing | true for a key that also goes to an input
event.value | what a control, or something that was dropped, holds
event.delta | how far the wheel went
event.key | which key
```

```qid live events.qid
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
