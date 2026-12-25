---
title: The desktop and its files
label: 11. Desktop and files
summary: Read the time, the music or a folder as if they were your own state, and ask Quin to do things.
level: Medium
minutes: 15
order: 11
---
## Values that change by themselves

`time`, `system`, `audio`, `music`, `network`, `weather` and others are there in every program. Use them like your own state. Whatever shows them follows, and a program that does not read one pays nothing for it.

```live apps/system
```

Something this computer does not have is `nil`. Write `{music?.title ?? "Nothing plays"}`, and your program works everywhere. [The full list](/reference/desktop).

> note: On this site a pretend desktop answers: made-up music, weather and files. Your clock is the only real thing in it. What a program asks for, such as starting an app, is shown below it instead.

## Dates

`time.format("dddd d MMMM HH:mm")` writes the time the way you like. `d`, `M`, `y`, `H`, `h`, `m` and `s` are the parts. Twice gives two digits, `ddd` and `MMM` a short name, `dddd` and `MMMM` the whole one, and `a` is am or pm.

`format(seconds, "d MMM yyyy")` does the same for a date given in seconds, like the `modified` of a file. `duration(90)` is `1:30` and `size(1500000)` is `1.5 MB`.

## Asking for something

```qid live ask.qid
app Ask {
    <window title="Ask" width={480} height={220} background={surface} color={on-surface}>
        <grid place="center" columns={2} gap={10}>
            <button class="key" on-click={ launch("Notepad") }><text>Start Notepad</text></button>
            <button class="key" on-click={ notify("Tea", "It is ready") }><text>Notify</text></button>
            <button class="key" on-click={ open("settings:network") }><text>Network settings</text></button>
            <button class="key" on-click={ copy("Hello from .qid") }><text>Copy a text</text></button>
        </grid>
    </window>
}
style key { width: 190; justify: center; background: surface-high; radius: 12; padding: 12 18; :hover { background: surface-highest } }
```

`launch("other.qid", folder)` starts another file from the same folder and passes it `folder`, which it finds in `arguments()`.

## Folders and files

`files.list(folder)` is what is in a folder, folders first. A list on the screen follows the folder by itself: a new picture shows up without a refresh.

```live apps/pictures
```

`files.copy`, `files.move` and `files.trash` work in the background. Nothing is ever written over, a second `notes.txt` becomes `notes 2.txt`, and `files.undo()` takes the last thing back. [Everything about files](/reference/files).

For a text of your own there are `read-file(path)` and `write-file(path, text)`.

> careful: Only an `app` can use files. A `shell`, which may be a theme from someone you don't know, cannot read or change them.

## Into a program of its own

`qidc emit` turns a `.qid` file into C, for a program that needs no `.qid` file next to it.

```bash
qidc emit hello.qid -o hello.c
```

Compile it and link with `-lqid -lquingui`.
