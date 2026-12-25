---
title: Functions
summary: What is there without writing it yourself, for numbers, texts, lists and the system.
order: 10
---
## Numbers

```list
round(n), floor(n), ceil(n) | to a whole number: the nearest, below, above
abs(n) | without its sign
min(a, b, ...), max(a, b, ...) | the smallest, the largest
clamp(n, low, high) | kept between the two
sqrt(n) | the square root
sin(d), cos(d) | of an angle in degrees
random() | from 0 up to 1
random(a, b) | a whole number from `a` to `b`, both included
range(n) | `[0, 1, ... n - 1]`
range(a, b) | `[a, ... b]`, both included
mix(a, b, 0.5) | halfway between two numbers, or two colours
calc("2+3*4") | works out a sum someone typed, or nil. Knows `+ - * / % ^`, brackets, `sqrt`, `sin`, `cos`, `tan`, `ln`, `log`, `abs` and `pi`
number(text) | a text as a number
```

## Text

```list
text(value) | anything as a text
text.length | how many letters
.upper(), .lower(), .trim() | capitals, small letters, without spaces around it
.split(",") | a list of the parts
.contains(a), .starts-with(a), .ends-with(a) | true or false
.index-of(a) | where it begins, or -1
.replace(a, b) | every `a` becomes `b`
.slice(from, to) | a part, without `to`. Counts from the end when below 0
text[0] | one letter
pad(n, 2) | `07`
duration(seconds) | `1:30`
size(bytes) | `4.0 MB`
format(seconds, "d MMM yyyy") | a date given in seconds
```

## Lists

```list
list.length, list.first, list.last | how many, and the two ends
.push(v), .pop() | add at the end, take from the end
.insert(i, v), .remove(i) | at a number
.clear() | nothing left
.map(x => ...) | a new list of what the function gives. It also gets the number: `(x, i) => ...`
.filter(x => ...) | those for which it is true
.find(x => ...) | the first of them, or nil
.any(x => ...) | whether there is one
.contains(v), .index-of(v) | is it there, and where, or -1
.sort() | from small to large. `file 2` comes before `file 10`
.sort("age"), .sort(x => ...) | by a field, or by what a function gives
.reverse(), .slice(from, to) | the other way around, or a part
.sum(), .join(", ") | all added up, or as one text
a + b | one list after the other
search(list, text, "field") | those that match what someone typed, the best first
```

`push`, `pop`, `insert`, `remove` and `clear` change the list itself. The others give a new one. A list in the state can only be changed in an event, a function that an event calls, or a `watch`.

## Records

```list
record.name, record[name] | read a value. nil when it is not there
record.name = v | set it, or add it
record.keys() | a list of the names
```

## The system

```list
save("name", value) | keep something for the next time
load("name", otherwise) | read it again
launch("Notepad") | start an app, or a `.qid` file from the same folder
open("file or address") | with the app it belongs to. `open("settings:network")` is a page of Settings
web-search(text) | in the browser
notify(title, text) | a notification
copy(text), paste() | the clipboard
arguments() | the words the program was started with
now() | a clock in thousandths of a second, for measuring
type(value) | what kind of value it is, in words
print(value) | writes to the terminal, for finding a mistake
quit() | ends the program
read-file(path), write-file(path, text) | a text file. In an `app`
list-files(folder) | names only. `files.list` knows more
```

For anything about the desktop, such as windows or music, see [The desktop](/reference/desktop). For folders, see [Files](/reference/files).
