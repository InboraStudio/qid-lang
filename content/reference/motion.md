---
title: Motion
summary: Let a change move instead of jump, and say how things come and go.
order: 7
---
```qid part
animate="width 400ms spring, background 200ms, layout 300ms emphasized"
```

Each part is a property, a time and a curve. A second time is a delay: `opacity 200ms 100ms`. Then change the property, and it moves.

```live apps/motion
```

## What can move

```list
layout | the tag moves to its new place when something around it changes
x, y | its distance from its place
width, height | its size
opacity, scale, rotate, radius | what their names say
background, color, border | from one colour to another
value | the filled part of a slider, progress or ring
all | everything above
```

## Curves

```list
linear | always the same speed. For clocks and progress
ease, ease-in, ease-out, ease-in-out | the ones you may know from the web
standard | quick and quiet, for small things
emphasized | sets off fast and arrives slowly. Right for most things
emphasized-in, emphasized-out | for things that leave, and things that arrive
spring | like a spring. When it is sent elsewhere on the way it keeps its speed
bouncy | a spring that goes too far and comes back
curve(a, b, c, d) | your own, with the four numbers of a cubic Bézier curve
```

## Coming and going

`enter="slide-up 300ms emphasized"` and `exit="fade 150ms"` are for a tag that appears or leaves, and for a surface that opens or closes. Two can go together: `exit="fade 150ms, scale 150ms"`.

```list
fade | from see-through to solid
slide-up, slide-down, slide-left, slide-right | the way it moves
slide | for a surface: from its own edge
pop, scale | from a little smaller
none | at once
```
