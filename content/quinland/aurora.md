---
title: Aurora
summary: The theme that comes with Quin. What is in it, and how to make it yours.
order: 4
---
Aurora has a bar, an overview with search, a dock, a sidebar, widgets on the desktop, pop-ups, a wallpaper picker, a power screen, its own settings and its own file manager. All of it is in `.qid`, and its colours come from your wallpaper.

![Aurora 1.4.0 running on Quin OS — top bar, shaped analog clock, weather, week calendar, greeting, system stats, music player and bottom audio visualizer.](/images/aurora/preview.png)

```bash
theme use aurora
```

## Gallery

Every panel below is rendered directly from Aurora 1.4.0's real `.qid` source files (`bar.qid`, `overview.qid`, `sidebar.qid`, `settings.qid`, `power.qid`, `files.qid`) using the same engine that powers this site.

```gallery
/images/aurora/desktop.png | Desktop & widgets | `shell.qid`, `bar.qid`, and `widgets.qid` — dynamic wallpaper colors with live CPU, memory, disk, clock, weather, and media cards.
/images/aurora/overview.png | Overview & search | `overview.qid` (press Super) — search apps or calculate sums, and jump across workspaces.
/images/aurora/sidebar.png | Quick sidebar | `sidebar.qid` — quick toggles, volume slider, notifications, and calendar.
/images/aurora/settings.png | Aurora settings | `settings.qid` — live light/dark switch, wallpaper accent palette, bar edge/style, dock, and desktop widget controls.
/images/aurora/power.png | Power screen | `power.qid` (Super+Escape) — lock, suspend, sign out, monitor, restart, and power off.
/images/aurora/files.png | File manager | `files.qid` & `file-parts.qid` (Super+E) — standalone `.qid` app with image thumbnails, grid/list view, search, and Trash.
```

## Using it

- Press Super for the overview. It shows your workspaces and windows, and typing searches.
- The dock comes when the pointer touches the bottom edge, and stays while a workspace is empty. Drag its icons to put them in another order, and right-click one to keep it there or take it out.
- Scroll on the bar to change the volume.
- Drag the widgets on the desktop to where you want them.
- Super+E is the file manager, Super+W the wallpaper picker, Super+Escape the power screen.

Its own settings window has the place and style of the bar, what is in it, the dock, the widgets and the pop-ups.

## Changing it

Make a copy, and look at it while you change it:

```bash
cp -r /etc/quinland/themes/aurora ~/mine
```

```bash
theme dev ~/mine
```

Save a file and the screen follows. When there is a mistake you get its file and line, and what was running stays. Ctrl+C brings back the theme you had.

When you like it, change the name in `theme.json` and install it:

```bash
theme install ~/mine
```

## What is where

```list
shell.qid | puts everything together: which panels there are, what the Super key does, and what is remembered
bar.qid | the parts of the bar: `Spaces`, `Load`, `Player`, `Clock`, `Tools`, `Status`
overview.qid | the overview and the search
sidebar.qid | the panel on the right: `Tile`, `Notes`, `Mixer`
widgets.qid | on the desktop: `DialClock`, `Weather`, `Week`, `Person`, `Machine`, `Song`
popups.qid | what shows up by itself: `VolumePop`, `SongPop`, `Toasts`, and `Seek`, the place in a song
dock.qid | the dock. `Program` is one icon with its windows and its menu
wallpapers.qid | the wallpaper picker
power.qid | the power screen
settings.qid | the settings window: `Section`, `Line`, `Switch`, `Choice`, `Stepper`
files.qid | the file manager, a program of its own
file-parts.qid | what the file manager is made of: `Place`, `Card`, `Entry`, `About`, `Menu`
parts.qid | the styles and functions they share
```

## Things to try

**Squarer panels.** In `parts.qid`, change `radius: 22` in `style panel`. It is the look of every panel.

**Something out of the bar.** Remove its tag in `shell.qid`. `<Clock ... />` is the clock.

**A button in the bar.** Put it in `Tools` in `bar.qid`, next to the others:

```qid part
<button class="chip" on-click={ launch("Notepad") }><icon name="edit" size={18} /></button>
```

**A key.** Add a line to `shell.qid`. Any key with Super works that Quinland does not use itself:

```qid part
on shortcut("super+n") { launch("Notepad") }
```

**A switch in the settings.** Use the component that is there. `prefs` is what Aurora remembers, and `set` changes and saves it:

```qid part
<Switch icon="schedule" name="Show the seconds" on={prefs.clock-seconds} change={v => { set("clock-seconds", v) }} />
```

**A line in the file manager's menu.** Add it to the list in `offers` in `files.qid`: an icon, the words, and what it does.

```qid part
["print", "Print", () => { launch("/bin/r3_print.elf", f.path) }]
```
