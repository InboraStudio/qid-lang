---
title: Syntax
summary: What a .qid file can hold, and how values, statements and operators are written.
order: 2
---
## In a file

```list
app Name { } | a program with ordinary windows. Runs on both desktops
shell Name { } | a set of panels for Quinland
component Name(a, b) { } | a tag of your own. Its name begins with a capital
style name { } | a list of properties, used with `class="name"`
fn name(a, b) { } | a function
use "parts.qid" | brings in the components, styles and functions of another file in the same folder
// words | a note for yourself, up to the end of the line
```

A program has one `app` or `shell`. The order does not matter.

## In an app, a shell or a component

```list
state name = value | something that changes
let name = expression | worked out from other values, and follows them
fn name() { } | a function that can change the state here
watch value { } | runs when it has changed
every 1s { } | runs again and again
on start { } | when the program begins
on stop { } | when it ends
on theme { } | when the colours have changed
on notification { } | a notification came. In a shell
on shortcut("super+e") { } | that key was pressed. In a shell
<tag> ... </tag> | what is on the screen
```

## Values

```list
12, 0.5 | numbers
"text" | text. `"{n} files"` puts a value in it, and `{{` is a brace
true, false | yes and no
nil | nothing (also written `null`)
#1e1e24, #1e1e24cc | colours, the second with how solid it is
200ms, 1.5s, 2min | times. They are numbers, in thousandths of a second
[1, 2, 3] | a list
{ name: "Ada", age: 36 } | a record
x => x * 2 | a function without a name. `(a, b) => { ... }` for more
```

Names may have dashes, so a subtraction needs spaces: `a - b`.

Lists and records are values. Giving one to a function or another name makes a copy.

## Statements

```list
let x = 1 | a name for a value, inside this block
x = 2,  list[0] = 2,  a.b = 2 | give a new value
x += 1 | also `-=`, `*=`, `/=`, `%=`, `x++`, and `x--`
if a { } else if b { } else { } | choose between branches (see Control flow for switch/case patterns)
for x in list { } | go through a list. `for x, i in list` also gives the 0-based index
while a { } | repeat as long as `a` is true
break, continue | leave the loop, or skip to the next round
return value | return the answer of a function
after 200ms { } | run this block later, once
```

A line is a statement. `;` separates several on one line. For full examples of branching, loops, recursion, and switch/case dispatch tables, see [Control flow](/reference/control-flow).

## Operators

```list
+ - * / % | arithmetic. `+` also joins texts and lists. `%` is never negative for a positive divisor
== != < > <= >= | compare. Lists and records are equal when their contents match
and, or, not | logical operators. `&&`, `||` and `!` mean the same
a ? b : c | ternary: `b` when `a` is true, otherwise `c`
a ?? b | null-coalescing: `b` when `a` is `nil`
a?.b | optional chaining: `nil` when `a` is `nil`, instead of an error
list[0], list[-1] | the first, and the last. `nil` when out of bounds
```

## Logical tags in the middle of markup

```list
words {value} words | interpolated text on the screen
<if when={a}> | shows what is inside when `a` is true. `<else-if when={b}>` and `<else>` can follow
<each x in list key={x.id}> | repeats once per item. `<each x, i in list>` also gives the index
<slot /> | where the children passed to a component are inserted
```

See [Tags & Logical Tags](/reference/nodes) for every visual and logical tag with interactive examples.
