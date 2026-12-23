---
title: The desktop
summary: What the desktop tells your program, and what your program can ask of it.
order: 10
---
These are values like any other. They change by themselves, and a program that does not read one pays nothing for it. One that the computer does not have is `nil`.

## What it tells you

```list
time | `hour`, `minute`, `second`, `day`, `month`, `year`, `weekday`. `time.format("ddd d MMM HH:mm")`
workspaces | a list: `id`, `active`, `windows`
workspace | the number of the one you see
windows | a list: `id`, `title`, `app`, `icon`, `workspace`, `focused`, `floating`, `fullscreen`, `minimised`, `x`, `y`, `width`, `height`
active | the window in use, or nil
audio | `volume` from 0 to 100, `muted`, `output`, `input`, `apps`
music | `playing`, `title`, `artist`, `picture`, `position`, `duration`, `bars`: 48 numbers from 0 to 1 while something plays
notifications | a list: `id`, `app`, `title`, `text`, `icon`, `time`
network | `online`, `name`, `kind`, `address`, `down` and `up` in bytes a second
system | `cpu` and `memory` in percent, `memory-used`, `memory-total`, `disk`, `disk-used`, `disk-total`, `uptime`, `cores`
weather | `temperature`, `high`, `low`, `humidity`, `wind`, `text`, `icon`, `place`, `day`. nil until Quin has fetched it
apps | a list: `name`, `icon`, `pinned`
theme | `dark`, `wallpaper`, `picture`
wallpapers | a list: `name`, `path`, `picture`, `own`
user | `name`, `full-name`, `home`, `picture`
desktop | `layout`, `gaps-in`, `gaps-out`, `border`, `radius`, `shadow`, `blur`, `follow`, `titlebars`, `motion`, `session`
quick | `quiet` for Do Not Disturb, `night`, `awake`, `keyboard`, `keyboards`
screen | `width`, `height`
files | `job`, `result`, `can-undo`, `found`, `searching`. See the page Files
battery | always nil, Quin cannot read one yet
```

## What you can ask for

```list
workspaces.go(n) | also `.next()`, `.previous()`, and `.send(window, n)`
windows.focus(id) | also `.close(id)`, `.move(id, n)`, `.float(id)`, `.fullscreen(id)`, `.minimise(id)`
windows.set-borders(active, other) | the colours of all borders, for as long as the program runs
audio.set-volume(n) | also `.set-muted(yes)` and `.set-app-volume(name, n)`
music.toggle() | also `.next()`, `.previous()`, `.seek(seconds)`
notifications.dismiss(id) | also `.clear()`
theme.set-dark(yes) | also `.set-wallpaper(path)`
desktop.set("gaps-in", 8) | for any of the values of `desktop`
quick.set("night", yes) | for `quiet`, `night` and `awake`. `quick.next-keyboard()`
system.lock() | also `.log-out()`, `.restart()`, `.power-off()`, `.sleep()`, `.screenshot()`, `.record()`
```

## Writing dates

```list
d, dd | 5, 05
ddd, dddd | Thu, Thursday
M, MM | 3, 03
MMM, MMMM | Mar, March
yy, yyyy | 26, 2026
H, HH | the hour up to 23
h, hh | the hour up to 12
m, mm, s, ss | minutes and seconds
a | am or pm
'at' | words between single quotes stay as they are
```
