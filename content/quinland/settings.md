---
title: Settings and terminal
label: Settings and terminal
summary: Gaps, borders, your own keys, rules for windows, and the commands that do the same from a script.
order: 3
---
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

```list
layout | `dwindle` halves the window you are in, `master` has one large window with the others beside it, `float` does not tile
gaps_in | the space between windows, in pixels
gaps_out | the space around all of them
border_width | the thickness of the border
border_corner | how round the corners are
bind | gives a key something to do. It can be there many times
rule | what to do with windows that have a certain title
autostart | a program to start with Quinland
```

## Your own keys

A `bind` is a key, an equals sign, and one of these:

```list
exec:PROGRAM | start a program
kill | close the window
float, fullscreen, maximise | the same as the keys for them
layout | change the way of tiling
focus:left | go to the window on that side. Also `right`, `up` and `down`
swap:left | swap with the window on that side
ws:N | go to a workspace. They count from 0 here
move_ws:N | take the window to a workspace
reload | read this file again
lock, screenshot, record, clipboard | what their names say
session:quin | go back to Quin Desktop
event:NAME | tell the theme, which waits for it with `on shortcut("NAME")`
```

## Rules for windows

A `rule` is a text from the title of a window, a colon, and `float`, `fullscreen` or `ws:N`. `"Calculator:float"` lets every calculator float.

> note: A theme lays its own window settings over yours while it is in use, and yours come back when you leave it. What you change meanwhile is kept.

## From the terminal

```list
qctl shell status | what is going on, for scripts
qctl shell session quinland | go to Quinland. `quin` goes back
qctl shell layout dwindle | or `master`, or `float`
qctl shell gaps 6 10 | between windows, and around them
qctl shell border 2 14 8FD694 2A3A2E | thickness, corners, the colour of the window in use and of the others
qctl shell ws 2 | go to the third workspace
qctl shell move 2 | take the window there
qctl shell float | also `fullscreen` and `kill`
qctl shell titlebar 0 | no title bars. `1` brings them back
qctl shell layers | the panels on the screen
qctl shell reload | read the settings file again
```
