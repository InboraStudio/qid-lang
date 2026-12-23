---
title: Commands
summary: What to type in the terminal.
order: 12
---
## qid

```list
qid run file.qid | start it
qid check file.qid | look for mistakes without starting it. Several files can follow
```

A mistake looks like this, with the file, the line and the column:

```text
bar.qid:12:8: there is no style 'chp'; did you mean 'chip'?
```

## qidc

```list
qidc emit file.qid -o out.c | turns it into C, for a program that needs no `.qid` file next to it. Link with `-lqid -lquingui`
```

Files in the [first version](/learn/first-version) of the language, without `app` or `shell`, are compiled by `qidc` as before.

## theme

```list
theme new NAME | a folder with a small working theme
theme dev FOLDER | show it, and load it again at every save
theme check FOLDER | look for mistakes
theme install NAME | from the store, from GitHub with `owner/repo`, or a folder
theme list, theme use NAME, theme off | see, switch, none
theme update, theme remove NAME, theme log | new versions, take one away, what one has said
```

More in [Using themes](/quinland/themes).

## qctl shell

```list
qctl shell session quinland | go to Quinland, and with `quin` back
qctl shell status | what is going on, for scripts
```

The rest is in [Settings and terminal](/quinland/settings).
