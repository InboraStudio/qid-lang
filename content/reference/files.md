---
title: Files
summary: Folders that keep themselves up to date, copying, the Trash and searching.
order: 12
---
These are for an `app`. A `shell` cannot read or change files. `~` is the home folder.

```live apps/pictures
```

## Looking

```list
files.list(folder) | what is in it, folders first, then by name. nil when it cannot be opened
files.list(folder, true) | with the hidden ones
files.info(path) | one of them. A folder also has `items`, how many it holds
files.peek(path) | the beginning of a text, or nil when it is not one
files.places() | the home folder, the ones in it, and the drives: `name`, `path`, `icon`, `drive`, `free`, `total`
```

Each file has:

```list
name, path | what it is called, and where it is
folder | true or false
size | in bytes. `size(f.size)` writes it nicely
modified | in seconds. `format(f.modified, "d MMM yyyy")`
kind | `folder`, `picture`, `music`, `video`, `document`, `table`, `slides`, `text`, `code`, `archive`, `program`, `font` or `file`
picture, large | a small and a bigger picture for `<image>`, made in the background
```

A list on the screen follows its folder by itself.

## Changing

```list
files.make-folder(folder, name) | gives the path. Without a name it chooses one
files.make-file(folder, name) | the same for an empty file
files.rename(path, name) | true when it worked
files.copy(paths, folder) | in the background
files.move(paths, folder) | in the background
files.undo() | takes back the last copy, move, rename, new file or Trash
files.stop() | ends what is being done
```

Nothing is ever written over: a second `notes.txt` becomes `notes 2.txt`.

While something is going on, `files.job` has `doing`, `name` and `percent`. `files.result` tells how it ended, with `doing`, `done`, `failed`, `name` and `why`. Wait for it with `watch files.result { }`.

## The Trash

```list
files.trash(paths) | moves them there. It is the same Trash as in Quin's File Manager
files.trashed() | what is in it. Each also has `id`, `in` for where it came from, and `deleted`
files.restore(ids) | puts them back
files.delete(ids) | deletes them for good. Only what is in the Trash can be deleted
```

## Searching

`files.search(folder, text)` looks through a folder and the ones in it. What it finds comes in `files.found`, up to 400 of them, and `files.searching` is true until it is finished.

## The clipboard

`files.pick-up(paths, cut)` puts files on the clipboard, and `files.picked-up()` says what is there. It is shared with the rest of Quin.
