---
title: Panels for Quinland
label: 12. Panels for Quinland
summary: Make a bar, a panel that slides in, a launcher and widgets on the desktop.
level: Hard
minutes: 25
order: 12
---
In [Quinland](/quinland), everything around the windows is a `.qid` program: a `shell`. It has surfaces instead of windows. They share their state, because they are all part of the same program.

## A bar

```live shells/bar
```

`edge` says which side of the screen it is on, and `reserve` keeps windows out of that many pixels. `margin` keeps it away from the edges.

Press the clock. `open={open}` shows and hides the second surface, `enter` and `exit` say how it comes and goes, and `on-dismiss` runs on Escape and on a press elsewhere.

`glass` blurs what is behind the panel. Give it a background that is a little see-through, or there is nothing to see. When blur is switched off, or without a GPU, Quin draws the panel solid.

## A launcher

```live shells/launcher
```

`edge="none"` puts a surface in the middle. `focus="take"` gives it the keyboard, which it needs when you type in it. A bar should leave that alone: the default is `never`, and `click` takes the keyboard on a click.

`search(apps, typed, "name")` gives the best match first. `on-key` gets the keys an input has no use for as well, with their names in `event.key`: `up`, `down`, `enter`, `escape`, `tab` or a letter.

## Keys

`on shortcut("super")` runs when the Super key is pressed alone. `"super+e"` and `"super+shift+e"` are combinations, and any that [Quinland does not use itself](/quinland/keys) will do.

`volume-up`, `volume-down`, `volume-mute`, `music-toggle`, `music-next` and `music-previous` tell you that such a key was pressed. Quin has already done what it is for, so a theme only has to show it.

## Notifications and pop-ups

```live shells/popups
```

A shell that has `on notification` shows notifications itself, and Quin's own cards stay away while it runs. `event` has `app`, `title`, `text` and `icon`. During Do Not Disturb they still arrive in the list `notifications`, but `on notification` does not run.

## On the desktop

```live shells/widgets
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
