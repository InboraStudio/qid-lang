---
title: Using themes
summary: Install, switch, update and remove themes, and what to do when one does not work.
order: 5
---
A theme changes how Quinland looks and what is on the screen: the wallpaper, how windows are spaced and framed, and the bar and panels. Quin Desktop is never touched by a theme.

## The commands

```list
theme install garden | get one from the store and use it
theme install owner/repo | get one from GitHub and use it
theme install ./mine | install a folder of your own
theme list | what is installed, and which is in use
theme use NAME | switch
theme off | no theme
theme update | get new versions of all of them
theme remove NAME | take one away
theme log | what a theme that stopped has said
```

Add `--only` to install without switching. Settings > QuinLand shows the installed themes with pictures. Click one to use it.

## Where a theme comes from

Themes from the store are signed packages, checked before they are installed.

> careful: A theme from GitHub is a program written by whoever owns that repository. It runs as you and can do what you can do, and nobody has checked it. `theme install` says so and waits for a yes. `--yes` answers in advance.

The language keeps a theme's panels away from your files: a `shell` has no way to read or change them. But a theme can bring programs of its own, and those can.

## When a theme does not work

A theme is checked completely before anything changes. If it has a mistake, the file and line are shown, and the theme you had stays.

If a theme closes twice in its first seconds, the one from before comes back. After an update, that is the version from before the update. `theme log` has what it said.

If you are left without a bar, Super+Return still opens a terminal. Type `theme use aurora` there.

## Your own settings

The window settings of a theme are laid over yours, and yours come back when you leave it. Something you change while a theme is in use, such as the gaps or the wallpaper, is kept.
