---
title: Quinland
label: Getting started
summary: Quin's second desktop. Windows tile themselves, and everything around them is a theme that anyone can write in .qid.
order: 1
---
Quinland places your windows next to each other, so that you see all of them. The bar, the panels, the widgets and even the file manager are a theme, written in `.qid`. You can change every part of it, or make one of your own.

Quin Desktop is the first desktop and stays as it is. Nothing you do in Quinland changes its wallpaper, dock, icons or widgets.

![Quinland running Aurora 1.4.0 on Quin OS.](/images/aurora/preview.png)

## Getting in

1. Lock the screen or sign out.
2. On the lock screen, pick Quinland at the bottom right.
3. Sign in.

You can also use Settings > QuinLand, which has a button for each of the two desktops, or the terminal:

```bash
qctl shell session quinland
```

## Getting back

Press Super+Shift+E, use the same page in Settings, or type:

```bash
qctl shell session quin
```

## The first five minutes

Super is the Windows key.

1. Press Super+Return. A terminal opens and fills the screen.
2. Press it again. The second one takes half.
3. Hold Super and press the arrow keys to go from one to the other. Add Shift to swap them.
4. Press Super+2 to go to an empty workspace, and Super+1 to come back.
5. Press Super alone. In Aurora, the theme that comes with Quin, this opens the overview, where you can type to search.

Super+Q closes a window. [All the keys](/quinland/keys).

## If nothing is around your windows

Then no theme is in use. Put Aurora on:

```bash
theme use aurora
```

## How it fits together

The compositor in the kernel places the windows, draws them, and runs the movements of windows, workspaces and panels. It knows nothing about bars or launchers.

A theme is a program, `qid run shell.qid`, that asks for panels and says what is in them. The compositor tells it when a window opens, the volume changes or the wallpaper is another one, so the theme does not have to keep asking.

If a theme stops, your windows stay. Quin starts it again, and if it stops twice in its first seconds, the one from before comes back.

## Where to go from here

- [Settings](/quinland/settings): gaps, borders, your own keys and window rules.
- [Aurora](/quinland/aurora): what the theme that comes with Quin can do, and how to change it.
- [Themes](/quinland/themes): install, switch and remove them.
- [Make a theme](/quinland/make-a-theme): from an empty folder to a repository others can install.
- [Panels for Quinland](/learn/quinland-panels): the lesson about bars, launchers and pop-ups, with panels that run in the page.
