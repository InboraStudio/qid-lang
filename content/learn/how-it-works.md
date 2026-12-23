---
title: How a .qid program runs
label: How it works
summary: What happens between saving a file and seeing it, and why only a part of the screen is drawn again.
order: 80
---
## From a file to the screen

1. `qid` reads the file, and the ones it brings in with `use`.
2. It checks all of it: unknown tags, properties, names and colours, and tags that are not closed. With a mistake, nothing starts.
3. It works out the values, builds the tags and gives each its place.
4. It draws them. For a `shell` it asks Quinland for panels, for an `app` it opens a window.

After that it waits. A program in which nothing happens uses no processor time.

## When something changes

The engine remembers which part of the program has read which value. When `count` changes, it works out again only what used `count`, and draws again only the piece of the screen where that is. That is why you never have to say "draw", and why there is no difference between your own state and a value such as `time`.

A desktop value that no one reads is never fetched.

## Movement

An `animate` runs in the engine at the speed of the screen. When a whole panel comes or goes, Quin's compositor moves the finished picture, so a large panel slides as smoothly as a small one.

## Without the file

`qidc emit file.qid -o out.c` puts the program and the engine's start into C. Compile that and link with `-lqid -lquingui`, and you have an ordinary program.

## In this browser

This site has the same engine, compiled to WebAssembly: the same reader, checker, layout and drawing. Only the desktop around it is a pretend one. So what you see here is what you get on Quin, apart from the music, the weather, the windows and the files, which are made up.

Your programs stay in your browser. When you share one from the playground, its text is in the part of the address after `#`, which browsers do not send to the server.
