---
title: Make a theme
summary: Start from a small working theme, watch it change as you save, and share it.
order: 6
---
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

```list
theme.json | its name and settings
shell.qid | the bar and panels. It may be left out
parts.qid | more `.qid` files, if you like, brought in with `use "parts.qid"`
wallpaper.png | and whatever else it uses
```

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

```qid live shell.qid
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
