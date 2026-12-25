// Made by scripts/programs.mjs from content/. Change it there.
export interface DocMeta { section: string; slug: string; href: string; title: string; summary: string; level: string; minutes: number; order: number; label: string; demo: string; headings: [string, string][]; names: [string, string, string][] }
export const DOC_INDEX: DocMeta[] = [
 {
  "section": "learn",
  "slug": "start-from-zero",
  "href": "/learn/start-from-zero",
  "title": "Start from zero",
  "summary": "Never written a single line of code? Learn what a program is, how variables and types work, and read your first .qid app line by line.",
  "level": "Easy",
  "minutes": 12,
  "order": 1,
  "label": "1. Start from zero",
  "demo": "",
  "headings": [
   [
    "what-is-a-program",
    "What is a program?"
   ],
   [
    "variables-labeled-boxes-that-remember-values",
    "Variables: labeled boxes that remember values"
   ],
   [
    "the-four-basic-kinds-of-values-types",
    "The four basic kinds of values (types)"
   ],
   [
    "doing-math-and-combining-text",
    "Doing math and combining text"
   ],
   [
    "reading-error-messages-without-panicking",
    "Reading error messages without panicking"
   ],
   [
    "reading-a-tiny-qid-app-line-by-line",
    "Reading a tiny .qid app line by line"
   ]
  ],
  "names": [
   [
    "Number",
    "Whole or decimal numbers: `0`, `42`, `3.14`, `-10`. No quotes around them",
    "the-four-basic-kinds-of-values-types"
   ],
   [
    "Text",
    "Words, letters, or symbols inside double quotes: `\"Hello\"`, `\"Ada\"`, `\"42\"`",
    "the-four-basic-kinds-of-values-types"
   ],
   [
    "Boolean",
    "Only two values exist: `true` (yes / on) or `false` (no / off)",
    "the-four-basic-kinds-of-values-types"
   ],
   [
    "nil",
    "Means \"nothing here yet\" or \"empty\" (you can also write `null`)",
    "the-four-basic-kinds-of-values-types"
   ]
  ]
 },
 {
  "section": "learn",
  "slug": "easy-basics",
  "href": "/learn/easy-basics",
  "title": "Your first window",
  "summary": "Understand tags, nesting, quotes vs braces, styles, and button clicks — and run your first .qid program on Quin OS or right here.",
  "level": "Easy",
  "minutes": 10,
  "order": 2,
  "label": "2. Your first window",
  "demo": "",
  "headings": [
   [
    "your-first-interactive-program",
    "Your first interactive program"
   ],
   [
    "start-it-on-quin-os",
    "Start it on Quin OS"
   ],
   [
    "line-by-line-anatomy",
    "Line-by-line anatomy"
   ],
   [
    "nesting-tags-boxes-inside-boxes",
    "Nesting tags (boxes inside boxes)"
   ],
   [
    "quotes-vs-braces-the-golden-rule",
    "Quotes vs braces — the golden rule"
   ],
   [
    "running-multiple-steps-on-click",
    "Running multiple steps on click"
   ]
  ],
  "names": [
   [
    "Quotes `\"...\"`",
    "Fixed words: `align=\"center\"`, `weight=\"bold\"`, `title=\"Hello\"`, `class=\"key\"`",
    "quotes-vs-braces-the-golden-rule"
   ],
   [
    "Braces `{...}`",
    "Numbers, variables, colors, or formulas: `size={24}`, `gap={12}`, `background={surface}`, ",
    "quotes-vs-braces-the-golden-rule"
   ],
   [
    "Flag alone",
    "True/false switches turned on: `filled`, `clip`, `glass`, `wrap`, `disabled`, `password`",
    "quotes-vs-braces-the-golden-rule"
   ]
  ]
 },
 {
  "section": "learn",
  "slug": "decisions",
  "href": "/learn/decisions",
  "title": "Making decisions",
  "summary": "Teach your app to choose with if, else if, else, switch-case patterns, ternary shortcuts, null safety, and conditional UI tags.",
  "level": "Easy",
  "minutes": 15,
  "order": 3,
  "label": "3. Making decisions",
  "demo": "",
  "headings": [
   [
    "asking-yes-no-questions-comparisons",
    "Asking yes/no questions (comparisons)"
   ],
   [
    "if-else-if-and-else",
    "if, else if, and else"
   ],
   [
    "what-about-switch-case",
    "What about switch / case?"
   ],
   [
    "the-quick-shortcut-ternary",
    "The quick shortcut: ternary ? :"
   ],
   [
    "handling-nothing-safely-and",
    "Handling \"nothing\" safely: ?? and ?."
   ],
   [
    "choosing-what-appears-on-screen-if-else-if-else",
    "Choosing what appears on screen: <if>, <else-if>, <else>"
   ]
  ],
  "names": [
   [
    "== and !=",
    "Equal to (`a == 5`), and not equal to (`a != 5`)",
    "asking-yes-no-questions-comparisons"
   ],
   [
    "< and <=",
    "Less than (`a < 10`), and less than or equal (`a <= 10`)",
    "asking-yes-no-questions-comparisons"
   ],
   [
    "> and >=",
    "Greater than (`a > 0`), and greater than or equal (`a >= 0`)",
    "asking-yes-no-questions-comparisons"
   ],
   [
    "and, or, not",
    "Combine rules (`age >= 18 and has-id`, `a or b`, `not done`). `&&`, `||`, `!` mean the sam",
    "asking-yes-no-questions-comparisons"
   ]
  ]
 },
 {
  "section": "learn",
  "slug": "loops",
  "href": "/learn/loops",
  "title": "Loops & repeating work",
  "summary": "Stop copy-pasting code — repeat actions with for, while, range, break, continue, nested loops, and build dynamic UIs with <each>.",
  "level": "Easy",
  "minutes": 15,
  "order": 4,
  "label": "4. Loops & repeating",
  "demo": "",
  "headings": [
   [
    "for-visit-every-item-in-a-list",
    "for: visit every item in a list"
   ],
   [
    "making-number-lists-with-range",
    "Making number lists with range()"
   ],
   [
    "while-break-and-continue",
    "while, break, and continue"
   ],
   [
    "nested-loops-a-loop-inside-a-loop",
    "Nested loops (a loop inside a loop)"
   ],
   [
    "repeating-ui-tags-with-each-and-key",
    "Repeating UI tags with <each> and key"
   ]
  ],
  "names": [
   [
    "range(5)",
    "`[0, 1, 2, 3, 4]` — stops **before** 5 (5 items total)",
    "making-number-lists-with-range"
   ],
   [
    "range(1, 5)",
    "`[1, 2, 3, 4, 5]` — **includes** both 1 and 5!",
    "making-number-lists-with-range"
   ]
  ]
 },
 {
  "section": "learn",
  "slug": "design-and-layout",
  "href": "/learn/design-and-layout",
  "title": "Layout and looks",
  "summary": "Put things next to each other, give them room, and use colours that follow the wallpaper.",
  "level": "Easy",
  "minutes": 15,
  "order": 5,
  "label": "5. Layout and looks",
  "demo": "",
  "headings": [
   [
    "rows-columns-and-boxes",
    "Rows, columns and boxes"
   ],
   [
    "how-large-something-is",
    "How large something is"
   ],
   [
    "lining-things-up",
    "Lining things up"
   ],
   [
    "styles",
    "Styles"
   ],
   [
    "colours-that-fit",
    "Colours that fit"
   ]
  ],
  "names": []
 },
 {
  "section": "learn",
  "slug": "state-and-components",
  "href": "/learn/state-and-components",
  "title": "State and components",
  "summary": "Keep what changes in one place, work the rest out from it, and make tags of your own.",
  "level": "Medium",
  "minutes": 20,
  "order": 6,
  "label": "6. State & components",
  "demo": "",
  "headings": [
   [
    "what-changes-and-what-follows",
    "What changes, and what follows"
   ],
   [
    "when-something-has-to-happen",
    "When something has to happen"
   ],
   [
    "keeping-something-for-the-next-time",
    "Keeping something for the next time"
   ],
   [
    "sometimes-and-many-times",
    "Sometimes, and many times"
   ],
   [
    "a-tag-of-your-own",
    "A tag of your own"
   ],
   [
    "telling-the-one-who-uses-it",
    "Telling the one who uses it"
   ],
   [
    "more-than-one-file",
    "More than one file"
   ],
   [
    "three-things-that-go-wrong",
    "Three things that go wrong"
   ]
  ],
  "names": []
 },
 {
  "section": "learn",
  "slug": "widgets-and-motion",
  "href": "/learn/widgets-and-motion",
  "title": "Controls, pictures and motion",
  "summary": "Sliders, switches, icons and progress, and how to make a change move instead of jump.",
  "level": "Medium",
  "minutes": 15,
  "order": 7,
  "label": "7. Controls & motion",
  "demo": "",
  "headings": [
   [
    "the-controls",
    "The controls"
   ],
   [
    "icons-and-pictures",
    "Icons and pictures"
   ],
   [
    "making-it-move",
    "Making it move"
   ],
   [
    "the-curves",
    "The curves"
   ],
   [
    "coming-and-going",
    "Coming and going"
   ],
   [
    "dragging",
    "Dragging"
   ]
  ],
  "names": []
 },
 {
  "section": "learn",
  "slug": "logic-and-lists",
  "href": "/learn/logic-and-lists",
  "title": "Functions, lists and loops",
  "summary": "The part of the language that works things out, up to writing your own algorithms.",
  "level": "Medium",
  "minutes": 20,
  "order": 8,
  "label": "8. Functions & lists",
  "demo": "",
  "headings": [
   [
    "functions",
    "Functions"
   ],
   [
    "choosing-and-repeating",
    "Choosing and repeating"
   ],
   [
    "lists",
    "Lists"
   ],
   [
    "records",
    "Records"
   ],
   [
    "a-whole-algorithm",
    "A whole algorithm"
   ],
   [
    "limits",
    "Limits"
   ]
  ],
  "names": []
 },
 {
  "section": "learn",
  "slug": "debugging",
  "href": "/learn/debugging",
  "title": "Debugging & thinking like a programmer",
  "summary": "Learn how to break any app idea into small pieces, read errors calmly, use print(), and avoid the 8 most common .qid bugs.",
  "level": "Medium",
  "minutes": 15,
  "order": 9,
  "label": "9. Debugging & mindset",
  "demo": "",
  "headings": [
   [
    "how-to-plan-any-app-before-writing-a-line",
    "How to plan any app before writing a line"
   ],
   [
    "the-top-8-real-qid-mistakes-and-exact-fixes",
    "The top 8 real .qid mistakes (and exact fixes)"
   ],
   [
    "finding-sneaky-bugs-with-print",
    "Finding sneaky bugs with print()"
   ],
   [
    "defensive-coding-in-action",
    "Defensive coding in action"
   ]
  ],
  "names": [
   [
    "`a-b` instead of `a - b`",
    "Dashes belong to names! Always put spaces around `-` when subtracting.",
    "the-top-8-real-qid-mistakes-and-exact-fixes"
   ],
   [
    "`range(5)` vs `range(1, 5)`",
    "One number stops at `4`; two numbers **include** `5`. Check which one you meant.",
    "the-top-8-real-qid-mistakes-and-exact-fixes"
   ],
   [
    "Changing a list parameter",
    "Lists are value types! Calling `list.push(x)` inside a helper edits a **copy** — `return l",
    "the-top-8-real-qid-mistakes-and-exact-fixes"
   ],
   [
    "`key={i}` on a changing list",
    "Removing item `0` shifts every index down and confuses animations. Use a unique `key={item",
    "the-top-8-real-qid-mistakes-and-exact-fixes"
   ],
   [
    "Animating `padding` or `margin`",
    "Neither is animatable. Use `animate=\"layout 220ms emphasized\"` instead.",
    "the-top-8-real-qid-mistakes-and-exact-fixes"
   ],
   [
    "`switch` / `case` keyword",
    "Not in `.qid`. Use `if / else if / else`, record lookup `{ ... }[k] ?? default`, or ternar",
    "the-top-8-real-qid-mistakes-and-exact-fixes"
   ],
   [
    "`border=\"{w} primary\"`",
    "Quotes don't interpolate `{...}` on `border`. Use `border={w > 0 ? \"{floor(w)} primary\" : ",
    "the-top-8-real-qid-mistakes-and-exact-fixes"
   ],
   [
    "Parameter hides a built-in",
    "Naming a component prop `open` or `text` hides the built-in function of the same name. Ren",
    "the-top-8-real-qid-mistakes-and-exact-fixes"
   ]
  ]
 },
 {
  "section": "learn",
  "slug": "build-an-app",
  "href": "/learn/build-an-app",
  "title": "\"Capstone: build a full app\"",
  "summary": "Put everything together — state, derived let, persistence, timers, custom components, <slot />, <ring>, filtering, and smooth motion — in one polished Focus & Habit Tracker.",
  "level": "Hard",
  "minutes": 25,
  "order": 10,
  "label": "10. Capstone: full app",
  "demo": "",
  "headings": [
   [
    "play-with-the-finished-app",
    "Play with the finished app"
   ],
   [
    "why-this-architecture-scales",
    "Why this architecture scales"
   ]
  ],
  "names": []
 },
 {
  "section": "learn",
  "slug": "desktop-and-files",
  "href": "/learn/desktop-and-files",
  "title": "The desktop and its files",
  "summary": "Read the time, the music or a folder as if they were your own state, and ask Quin to do things.",
  "level": "Medium",
  "minutes": 15,
  "order": 11,
  "label": "11. Desktop and files",
  "demo": "",
  "headings": [
   [
    "values-that-change-by-themselves",
    "Values that change by themselves"
   ],
   [
    "dates",
    "Dates"
   ],
   [
    "asking-for-something",
    "Asking for something"
   ],
   [
    "folders-and-files",
    "Folders and files"
   ],
   [
    "into-a-program-of-its-own",
    "Into a program of its own"
   ]
  ],
  "names": []
 },
 {
  "section": "learn",
  "slug": "quinland-panels",
  "href": "/learn/quinland-panels",
  "title": "Panels for Quinland",
  "summary": "Make a bar, a panel that slides in, a launcher and widgets on the desktop.",
  "level": "Hard",
  "minutes": 25,
  "order": 12,
  "label": "12. Panels for Quinland",
  "demo": "",
  "headings": [
   [
    "a-bar",
    "A bar"
   ],
   [
    "a-launcher",
    "A launcher"
   ],
   [
    "keys",
    "Keys"
   ],
   [
    "notifications-and-pop-ups",
    "Notifications and pop-ups"
   ],
   [
    "on-the-desktop",
    "On the desktop"
   ],
   [
    "a-window-of-its-own",
    "A window of its own"
   ],
   [
    "try-it-on-quin",
    "Try it on Quin"
   ]
  ],
  "names": []
 },
 {
  "section": "learn",
  "slug": "dsa-foundations",
  "href": "/learn/dsa-foundations",
  "title": "Thinking in algorithms & Big-O",
  "summary": "Learn how to break down any logic problem in 5 steps and compare algorithm speed (O(1), O(log n), O(n), O(n log n), O(n²)) visually — no heavy math required.",
  "level": "Medium",
  "minutes": 18,
  "order": 13,
  "label": "13. Algorithms & Big-O",
  "demo": "",
  "headings": [
   [
    "the-5-step-logic-solving-framework",
    "The 5-step logic-solving framework"
   ],
   [
    "big-o-without-the-scary-math",
    "Big-O without the scary math"
   ],
   [
    "watch-growth-rates-diverge-live",
    "Watch growth rates diverge live"
   ],
   [
    "linear-search-vs-binary-search",
    "Linear search vs Binary search"
   ],
   [
    "try-them-in-the-interactive-algorithm-lab",
    "Try them in the interactive Algorithm Lab"
   ]
  ],
  "names": [
   [
    "O(1) — Constant",
    "Same number of steps no matter how huge `n` is (e.g. `list[0]`, `map[key]`).",
    "big-o-without-the-scary-math"
   ],
   [
    "O(log n) — Logarithmic",
    "Cuts the remaining work in half every step! 1,000,000 items takes ~20 steps (Binary Search",
    "big-o-without-the-scary-math"
   ],
   [
    "O(n) — Linear",
    "Checks each item once (e.g. finding the max in an unsorted list).",
    "big-o-without-the-scary-math"
   ],
   [
    "O(n log n) — Log-linear",
    "Fast sorting sweet spot (Merge Sort, Quick Sort, Heap Sort).",
    "big-o-without-the-scary-math"
   ],
   [
    "O(n²) — Quadratic",
    "A loop inside a loop comparing pairs (Bubble/Selection/Insertion Sort). Slow for large `n`",
    "big-o-without-the-scary-math"
   ]
  ]
 },
 {
  "section": "learn",
  "slug": "dsa-patterns",
  "href": "/learn/dsa-patterns",
  "title": "Core data structures & patterns",
  "summary": "Master the everyday tools behind 80% of coding problems — frequency maps, stacks, queues, linked lists, prefix sums, two pointers, and sliding windows.",
  "level": "Medium",
  "minutes": 22,
  "order": 14,
  "label": "14. Data structures & patterns",
  "demo": "",
  "headings": [
   [
    "choosing-the-right-structure",
    "Choosing the right structure"
   ],
   [
    "pattern-1-stack-bracket-matching",
    "Pattern 1: Stack (bracket matching)"
   ],
   [
    "pattern-2-sliding-window-o-n-instead-of-o-n",
    "Pattern 2: Sliding window (O(n) instead of O(n²))"
   ],
   [
    "pattern-3-two-pointers-prefix-sums",
    "Pattern 3: Two pointers & Prefix sums"
   ],
   [
    "step-through-these-in-the-algorithm-lab",
    "Step through these in the Algorithm Lab"
   ]
  ],
  "names": [
   [
    "List `[a, b, c]`",
    "Ordered collection. Instant read by index (`list[i]`), fast `push`/`pop` at the end.",
    "choosing-the-right-structure"
   ],
   [
    "Record `{ k: v }` (Hash Map)",
    "Key → value lookup. Great for frequency counts, grouping, caching, and deduplication.",
    "choosing-the-right-structure"
   ],
   [
    "Stack (LIFO)",
    "Last in, first out (`push` + `pop`). Perfect for undo history, nested brackets, DFS, and e",
    "choosing-the-right-structure"
   ],
   [
    "Queue (FIFO)",
    "First in, first out (`push` + `remove(0)`). Perfect for BFS shortest path, task scheduling",
    "choosing-the-right-structure"
   ],
   [
    "Linked List",
    "Nodes `{ value, next }` chained together. Instant insert/delete at the head.",
    "choosing-the-right-structure"
   ],
   [
    "Heap / Priority Queue",
    "Always hands you the smallest (or largest) item quickly — powers Dijkstra and scheduling.",
    "choosing-the-right-structure"
   ]
  ]
 },
 {
  "section": "learn",
  "slug": "dsa-trees-graphs",
  "href": "/learn/dsa-trees-graphs",
  "title": "Recursion, trees & graphs",
  "summary": "Learn how recursion really works, traverse binary trees, and solve graph problems with BFS, DFS, Dijkstra, Union-Find, and Topological Sort.",
  "level": "Hard",
  "minutes": 25,
  "order": 15,
  "label": "15. Recursion, trees & graphs",
  "demo": "",
  "headings": [
   [
    "how-recursion-works-two-rules",
    "How recursion works (two rules!)"
   ],
   [
    "trees-the-3-classic-traversals",
    "Trees & the 3 classic traversals"
   ],
   [
    "graphs-bfs-vs-dfs",
    "Graphs: BFS vs DFS"
   ],
   [
    "beyond-basics-advanced-graph-tree-tools",
    "Beyond basics: advanced graph & tree tools"
   ],
   [
    "step-through-these-in-the-algorithm-lab",
    "Step through these in the Algorithm Lab"
   ]
  ],
  "names": [
   [
    "Pre-order",
    "Visit **root** first, then left, then right — great for cloning/saving a tree.",
    "trees-the-3-classic-traversals"
   ],
   [
    "In-order",
    "Visit left, then **root**, then right — prints a Binary Search Tree in **sorted order**!",
    "trees-the-3-classic-traversals"
   ],
   [
    "Post-order",
    "Visit left, then right, then **root** — great for deleting folders or evaluating expressio",
    "trees-the-3-classic-traversals"
   ]
  ]
 },
 {
  "section": "learn",
  "slug": "dsa-dp-backtracking",
  "href": "/learn/dsa-dp-backtracking",
  "title": "Dynamic programming & backtracking",
  "summary": "Solve optimization and puzzle problems systematically with bottom-up DP tables, Kadane's algorithm, backtracking (try, recurse, undo), and string/math techniques.",
  "level": "Hard",
  "minutes": 25,
  "order": 16,
  "label": "16. DP & backtracking",
  "demo": "",
  "headings": [
   [
    "dynamic-programming-dp-remember-don-t-recompute",
    "Dynamic Programming (DP): remember, don't recompute"
   ],
   [
    "kadane-s-algorithm-o-n-dp-in-4-lines",
    "Kadane's algorithm (O(n) DP in 4 lines)"
   ],
   [
    "backtracking-try-recurse-undo",
    "Backtracking: try → recurse → undo"
   ],
   [
    "recommended-practice-ladder-in-the-algorithm-lab",
    "Recommended practice ladder in the Algorithm Lab"
   ]
  ],
  "names": []
 },
 {
  "section": "learn",
  "slug": "pro-state-machines",
  "href": "/learn/pro-state-machines",
  "title": "State machines & predictable flows",
  "summary": "Eliminate impossible UI bugs by replacing tangled boolean flags with explicit finite state machines and guarded transition tables.",
  "level": "Hard",
  "minutes": 18,
  "order": 17,
  "label": "17. State machines",
  "demo": "",
  "headings": [
   [
    "the-transition-table-pattern-in-qid",
    "The transition table pattern in .qid"
   ],
   [
    "live-interactive-state-machine",
    "Live interactive state machine"
   ],
   [
    "when-to-reach-for-a-state-machine",
    "When to reach for a state machine"
   ]
  ],
  "names": []
 },
 {
  "section": "learn",
  "slug": "pro-functional",
  "href": "/learn/pro-functional",
  "title": "Higher-order functions & pipelines",
  "summary": "Write cleaner, bug-resistant code by passing functions as values, building reusable transforms, and chaining map/filter/sort pipelines with live previews.",
  "level": "Hard",
  "minutes": 18,
  "order": 18,
  "label": "18. Functional pipelines",
  "demo": "",
  "headings": [
   [
    "functions-that-return-functions-factories",
    "Functions that return functions (factories)"
   ],
   [
    "pure-vs-impure-functions",
    "Pure vs impure functions"
   ],
   [
    "live-interactive-data-pipeline",
    "Live interactive data pipeline"
   ],
   [
    "why-pipelines-beat-imperative-loops",
    "Why pipelines beat imperative loops"
   ]
  ],
  "names": []
 },
 {
  "section": "learn",
  "slug": "pro-architecture",
  "href": "/learn/pro-architecture",
  "title": "Immutability, undo/redo & architecture",
  "summary": "Turn .qid's copy-on-assign value semantics into effortless time-travel Undo/Redo, command logs, and clean multi-file app architecture.",
  "level": "Hard",
  "minutes": 20,
  "order": 19,
  "label": "19. Undo/redo & architecture",
  "demo": "",
  "headings": [
   [
    "time-travel-undo-redo-in-12-lines",
    "Time-travel Undo/Redo in 12 lines"
   ],
   [
    "structuring-large-multi-file-qid-apps",
    "Structuring large multi-file .qid apps"
   ]
  ],
  "names": []
 },
 {
  "section": "learn",
  "slug": "pro-performance",
  "href": "/learn/pro-performance",
  "title": "Caching, debouncing & performance",
  "summary": "Keep real apps instant at scale using debouncing (after), memoization caches, smart derived values, and responsive layouts with live dynamic previews.",
  "level": "Hard",
  "minutes": 18,
  "order": 20,
  "label": "20. Performance & debounce",
  "demo": "",
  "headings": [
   [
    "1-debouncing-wait-until-the-user-stops-typing",
    "1. Debouncing (wait until the user stops typing)"
   ],
   [
    "2-memoization-cache-repeated-calculations",
    "2. Memoization (cache repeated calculations)"
   ],
   [
    "3-ui-performance-rules-in-qid",
    "3. UI performance rules in .qid"
   ]
  ],
  "names": []
 },
 {
  "section": "learn",
  "slug": "how-it-works",
  "href": "/learn/how-it-works",
  "title": "How a .qid program runs",
  "summary": "What happens between saving a file and seeing it, and why only a part of the screen is drawn again.",
  "level": "",
  "minutes": 0,
  "order": 80,
  "label": "How it works",
  "demo": "",
  "headings": [
   [
    "from-a-file-to-the-screen",
    "From a file to the screen"
   ],
   [
    "when-something-changes",
    "When something changes"
   ],
   [
    "movement",
    "Movement"
   ],
   [
    "without-the-file",
    "Without the file"
   ],
   [
    "in-this-browser",
    "In this browser"
   ]
  ],
  "names": []
 },
 {
  "section": "learn",
  "slug": "first-version",
  "href": "/learn/first-version",
  "title": "From the first version of QID",
  "summary": "What changed since QID v5, and how to rewrite an older file.",
  "level": "",
  "minutes": 0,
  "order": 90,
  "label": "Moving from the first version",
  "demo": "",
  "headings": [
   [
    "what-became-what",
    "What became what"
   ],
   [
    "what-is-not-there-any-more",
    "What is not there any more"
   ],
   [
    "the-same-program-twice",
    "The same program twice"
   ]
  ],
  "names": [
   [
    "window main() { return (...) }",
    "`app Name { <window> ... </window> }`",
    "what-became-what"
   ],
   [
    "layer \"Bar\" { role: bar }",
    "`shell Name { <surface edge=\"top\"> ... </surface> }`",
    "what-became-what"
   ],
   [
    "int n = 0;  string s = \"\";",
    "`state n = 0` and `state s = \"\"`, without a type or a semicolon",
    "what-became-what"
   ],
   [
    "derived total = a * b;",
    "`let total = a * b`",
    "what-became-what"
   ],
   [
    ".card { }",
    "`style card { }`",
    "what-became-what"
   ],
   [
    "tokens { --bg: ... } and var(--bg)",
    "the colour names: `surface`, `primary`, `on-surface`",
    "what-became-what"
   ],
   [
    "hover { } and active { }",
    "`:hover { }` and `:pressed { }`",
    "what-became-what"
   ],
   [
    "onClick={inc(n)}",
    "`on-click={ n += 1 }`",
    "what-became-what"
   ],
   [
    "action save_it() { }",
    "`fn save-it() { }`",
    "what-became-what"
   ],
   [
    "onStart { }",
    "`on start { }`",
    "what-became-what"
   ],
   [
    "<heading>, <subtext>, <badge>",
    "`<text size={24} weight=\"bold\">`, or a component of your own",
    "what-became-what"
   ],
   [
    "<vstack>, <hstack>, <card>",
    "`<col>`, `<row>` and a `style`",
    "what-became-what"
   ],
   [
    "for i in 1..6 { }",
    "`<each i in range(1, 6) key={i}>`",
    "what-became-what"
   ],
   [
    "round: 14px",
    "`radius: 14`",
    "what-became-what"
   ],
   [
    "claim notify",
    "`on notification { }`",
    "what-became-what"
   ],
   [
    "switch_ws(n)",
    "`workspaces.go(n)`",
    "what-became-what"
   ],
   [
    "save_file(p, t) and load_file(p)",
    "`write-file(p, t)` and `read-file(p)`, or `files.` for whole folders",
    "what-became-what"
   ],
   [
    "qidc check, qidc build",
    "`qid check` and `qid run`; `qidc emit` when you want C",
    "what-became-what"
   ]
  ]
 },
 {
  "section": "quinland",
  "slug": "index",
  "href": "/quinland",
  "title": "Quinland",
  "summary": "Quin's second desktop. Windows tile themselves, and everything around them is a theme that anyone can write in .qid.",
  "level": "",
  "minutes": 0,
  "order": 1,
  "label": "Getting started",
  "demo": "",
  "headings": [
   [
    "getting-in",
    "Getting in"
   ],
   [
    "getting-back",
    "Getting back"
   ],
   [
    "the-first-five-minutes",
    "The first five minutes"
   ],
   [
    "if-nothing-is-around-your-windows",
    "If nothing is around your windows"
   ],
   [
    "how-it-fits-together",
    "How it fits together"
   ],
   [
    "where-to-go-from-here",
    "Where to go from here"
   ]
  ],
  "names": []
 },
 {
  "section": "quinland",
  "slug": "keys",
  "href": "/quinland/keys",
  "title": "Keys and mouse",
  "summary": "Everything the keyboard and the mouse do in Quinland.",
  "level": "",
  "minutes": 0,
  "order": 2,
  "label": "Keys and mouse",
  "demo": "",
  "headings": [
   [
    "windows",
    "Windows"
   ],
   [
    "workspaces",
    "Workspaces"
   ],
   [
    "the-rest",
    "The rest"
   ],
   [
    "keys-that-belong-to-the-theme",
    "Keys that belong to the theme"
   ],
   [
    "the-mouse",
    "The mouse"
   ],
   [
    "other-keys",
    "Other keys"
   ]
  ],
  "names": [
   [
    "Super+Return",
    "open a terminal",
    "windows"
   ],
   [
    "Super+Q",
    "close the window you are in",
    "windows"
   ],
   [
    "Super+arrow, or Super with H, J or K",
    "go to the window on that side",
    "windows"
   ],
   [
    "Super+Shift+arrow",
    "swap the two windows",
    "windows"
   ],
   [
    "Super+Space",
    "let the window float, or put it back between the others",
    "windows"
   ],
   [
    "Super+F",
    "fill the screen with it",
    "windows"
   ],
   [
    "Super+Shift+F",
    "fill everything but the bar",
    "windows"
   ],
   [
    "Super+T",
    "change between the two ways of tiling",
    "windows"
   ],
   [
    "Super+1 to Super+8",
    "go to that workspace",
    "workspaces"
   ],
   [
    "Super+Shift+1 to Super+Shift+8",
    "take the window there with you",
    "workspaces"
   ],
   [
    "Super+V",
    "the clipboard",
    "the-rest"
   ],
   [
    "Super+Shift+S",
    "a screenshot",
    "the-rest"
   ],
   [
    "Super+Shift+R",
    "record the screen",
    "the-rest"
   ],
   [
    "Super+L",
    "lock",
    "the-rest"
   ],
   [
    "Super+Shift+C",
    "read the settings file again",
    "the-rest"
   ],
   [
    "Super+Shift+E",
    "go back to Quin Desktop",
    "the-rest"
   ],
   [
    "Super, alone",
    "the overview, with search",
    "keys-that-belong-to-the-theme"
   ],
   [
    "Super+E",
    "the file manager",
    "keys-that-belong-to-the-theme"
   ],
   [
    "Super+W",
    "the wallpaper picker",
    "keys-that-belong-to-the-theme"
   ],
   [
    "Super+Escape",
    "the power screen",
    "keys-that-belong-to-the-theme"
   ]
  ]
 },
 {
  "section": "quinland",
  "slug": "settings",
  "href": "/quinland/settings",
  "title": "Settings and terminal",
  "summary": "Gaps, borders, your own keys, rules for windows, and the commands that do the same from a script.",
  "level": "",
  "minutes": 0,
  "order": 3,
  "label": "Settings and terminal",
  "demo": "",
  "headings": [
   [
    "the-settings-file",
    "The settings file"
   ],
   [
    "your-own-keys",
    "Your own keys"
   ],
   [
    "rules-for-windows",
    "Rules for windows"
   ],
   [
    "from-the-terminal",
    "From the terminal"
   ]
  ],
  "names": [
   [
    "layout",
    "`dwindle` halves the window you are in, `master` has one large window with the others besi",
    "the-settings-file"
   ],
   [
    "gaps_in",
    "the space between windows, in pixels",
    "the-settings-file"
   ],
   [
    "gaps_out",
    "the space around all of them",
    "the-settings-file"
   ],
   [
    "border_width",
    "the thickness of the border",
    "the-settings-file"
   ],
   [
    "border_corner",
    "how round the corners are",
    "the-settings-file"
   ],
   [
    "bind",
    "gives a key something to do. It can be there many times",
    "the-settings-file"
   ],
   [
    "rule",
    "what to do with windows that have a certain title",
    "the-settings-file"
   ],
   [
    "autostart",
    "a program to start with Quinland",
    "the-settings-file"
   ],
   [
    "exec:PROGRAM",
    "start a program",
    "your-own-keys"
   ],
   [
    "kill",
    "close the window",
    "your-own-keys"
   ],
   [
    "float, fullscreen, maximise",
    "the same as the keys for them",
    "your-own-keys"
   ],
   [
    "layout",
    "change the way of tiling",
    "your-own-keys"
   ],
   [
    "focus:left",
    "go to the window on that side. Also `right`, `up` and `down`",
    "your-own-keys"
   ],
   [
    "swap:left",
    "swap with the window on that side",
    "your-own-keys"
   ],
   [
    "ws:N",
    "go to a workspace. They count from 0 here",
    "your-own-keys"
   ],
   [
    "move_ws:N",
    "take the window to a workspace",
    "your-own-keys"
   ],
   [
    "reload",
    "read this file again",
    "your-own-keys"
   ],
   [
    "lock, screenshot, record, clipboard",
    "what their names say",
    "your-own-keys"
   ],
   [
    "session:quin",
    "go back to Quin Desktop",
    "your-own-keys"
   ],
   [
    "event:NAME",
    "tell the theme, which waits for it with `on shortcut(\"NAME\")`",
    "your-own-keys"
   ],
   [
    "qctl shell status",
    "what is going on, for scripts",
    "from-the-terminal"
   ],
   [
    "qctl shell session quinland",
    "go to Quinland. `quin` goes back",
    "from-the-terminal"
   ],
   [
    "qctl shell layout dwindle",
    "or `master`, or `float`",
    "from-the-terminal"
   ],
   [
    "qctl shell gaps 6 10",
    "between windows, and around them",
    "from-the-terminal"
   ],
   [
    "qctl shell border 2 14 8FD694 2A3A2E",
    "thickness, corners, the colour of the window in use and of the others",
    "from-the-terminal"
   ],
   [
    "qctl shell ws 2",
    "go to the third workspace",
    "from-the-terminal"
   ],
   [
    "qctl shell move 2",
    "take the window there",
    "from-the-terminal"
   ],
   [
    "qctl shell float",
    "also `fullscreen` and `kill`",
    "from-the-terminal"
   ],
   [
    "qctl shell titlebar 0",
    "no title bars. `1` brings them back",
    "from-the-terminal"
   ],
   [
    "qctl shell layers",
    "the panels on the screen",
    "from-the-terminal"
   ],
   [
    "qctl shell reload",
    "read the settings file again",
    "from-the-terminal"
   ]
  ]
 },
 {
  "section": "quinland",
  "slug": "aurora",
  "href": "/quinland/aurora",
  "title": "Aurora",
  "summary": "The theme that comes with Quin. What is in it, and how to make it yours.",
  "level": "",
  "minutes": 0,
  "order": 4,
  "label": "Aurora",
  "demo": "",
  "headings": [
   [
    "gallery",
    "Gallery"
   ],
   [
    "using-it",
    "Using it"
   ],
   [
    "changing-it",
    "Changing it"
   ],
   [
    "what-is-where",
    "What is where"
   ],
   [
    "things-to-try",
    "Things to try"
   ]
  ],
  "names": [
   [
    "shell.qid",
    "puts everything together: which panels there are, what the Super key does, and what is rem",
    "what-is-where"
   ],
   [
    "bar.qid",
    "the parts of the bar: `Spaces`, `Load`, `Player`, `Clock`, `Tools`, `Status`",
    "what-is-where"
   ],
   [
    "overview.qid",
    "the overview and the search",
    "what-is-where"
   ],
   [
    "sidebar.qid",
    "the panel on the right: `Tile`, `Notes`, `Mixer`",
    "what-is-where"
   ],
   [
    "widgets.qid",
    "on the desktop: `DialClock`, `Weather`, `Week`, `Person`, `Machine`, `Song`",
    "what-is-where"
   ],
   [
    "popups.qid",
    "what shows up by itself: `VolumePop`, `SongPop`, `Toasts`, and `Seek`, the place in a song",
    "what-is-where"
   ],
   [
    "dock.qid",
    "the dock. `Program` is one icon with its windows and its menu",
    "what-is-where"
   ],
   [
    "wallpapers.qid",
    "the wallpaper picker",
    "what-is-where"
   ],
   [
    "power.qid",
    "the power screen",
    "what-is-where"
   ],
   [
    "settings.qid",
    "the settings window: `Section`, `Line`, `Switch`, `Choice`, `Stepper`",
    "what-is-where"
   ],
   [
    "files.qid",
    "the file manager, a program of its own",
    "what-is-where"
   ],
   [
    "file-parts.qid",
    "what the file manager is made of: `Place`, `Card`, `Entry`, `About`, `Menu`",
    "what-is-where"
   ],
   [
    "parts.qid",
    "the styles and functions they share",
    "what-is-where"
   ]
  ]
 },
 {
  "section": "quinland",
  "slug": "themes",
  "href": "/quinland/themes",
  "title": "Using themes",
  "summary": "Install, switch, update and remove themes, and what to do when one does not work.",
  "level": "",
  "minutes": 0,
  "order": 5,
  "label": "Using themes",
  "demo": "",
  "headings": [
   [
    "the-commands",
    "The commands"
   ],
   [
    "where-a-theme-comes-from",
    "Where a theme comes from"
   ],
   [
    "when-a-theme-does-not-work",
    "When a theme does not work"
   ],
   [
    "your-own-settings",
    "Your own settings"
   ]
  ],
  "names": [
   [
    "theme install garden",
    "get one from the store and use it",
    "the-commands"
   ],
   [
    "theme install owner/repo",
    "get one from GitHub and use it",
    "the-commands"
   ],
   [
    "theme install ./mine",
    "install a folder of your own",
    "the-commands"
   ],
   [
    "theme list",
    "what is installed, and which is in use",
    "the-commands"
   ],
   [
    "theme use NAME",
    "switch",
    "the-commands"
   ],
   [
    "theme off",
    "no theme",
    "the-commands"
   ],
   [
    "theme update",
    "get new versions of all of them",
    "the-commands"
   ],
   [
    "theme remove NAME",
    "take one away",
    "the-commands"
   ],
   [
    "theme log",
    "what a theme that stopped has said",
    "the-commands"
   ]
  ]
 },
 {
  "section": "quinland",
  "slug": "make-a-theme",
  "href": "/quinland/make-a-theme",
  "title": "Make a theme",
  "summary": "Start from a small working theme, watch it change as you save, and share it.",
  "level": "",
  "minutes": 0,
  "order": 6,
  "label": "Make a theme",
  "demo": "",
  "headings": [
   [
    "start",
    "Start"
   ],
   [
    "what-is-in-the-folder",
    "What is in the folder"
   ],
   [
    "theme-json",
    "theme.json"
   ],
   [
    "a-first-shell-qid",
    "A first shell.qid"
   ],
   [
    "check-it",
    "Check it"
   ],
   [
    "share-it",
    "Share it"
   ]
  ],
  "names": [
   [
    "theme.json",
    "its name and settings",
    "what-is-in-the-folder"
   ],
   [
    "shell.qid",
    "the bar and panels. It may be left out",
    "what-is-in-the-folder"
   ],
   [
    "parts.qid",
    "more `.qid` files, if you like, brought in with `use \"parts.qid\"`",
    "what-is-in-the-folder"
   ],
   [
    "wallpaper.png",
    "and whatever else it uses",
    "what-is-in-the-folder"
   ]
  ]
 },
 {
  "section": "reference",
  "slug": "index",
  "href": "/reference",
  "title": "Reference",
  "summary": "Everything the language has, sorted by what it is.",
  "level": "",
  "minutes": 0,
  "order": 1,
  "label": "Overview",
  "demo": "",
  "headings": [],
  "names": []
 },
 {
  "section": "reference",
  "slug": "syntax",
  "href": "/reference/syntax",
  "title": "Syntax",
  "summary": "What a .qid file can hold, and how values, statements and operators are written.",
  "level": "",
  "minutes": 0,
  "order": 2,
  "label": "Syntax",
  "demo": "",
  "headings": [
   [
    "in-a-file",
    "In a file"
   ],
   [
    "in-an-app-a-shell-or-a-component",
    "In an app, a shell or a component"
   ],
   [
    "values",
    "Values"
   ],
   [
    "statements",
    "Statements"
   ],
   [
    "operators",
    "Operators"
   ],
   [
    "logical-tags-in-the-middle-of-markup",
    "Logical tags in the middle of markup"
   ]
  ],
  "names": [
   [
    "app Name { }",
    "a program with ordinary windows. Runs on both desktops",
    "in-a-file"
   ],
   [
    "shell Name { }",
    "a set of panels for Quinland",
    "in-a-file"
   ],
   [
    "component Name(a, b) { }",
    "a tag of your own. Its name begins with a capital",
    "in-a-file"
   ],
   [
    "style name { }",
    "a list of properties, used with `class=\"name\"`",
    "in-a-file"
   ],
   [
    "fn name(a, b) { }",
    "a function",
    "in-a-file"
   ],
   [
    "use \"parts.qid\"",
    "brings in the components, styles and functions of another file in the same folder",
    "in-a-file"
   ],
   [
    "// words",
    "a note for yourself, up to the end of the line",
    "in-a-file"
   ],
   [
    "state name = value",
    "something that changes",
    "in-an-app-a-shell-or-a-component"
   ],
   [
    "let name = expression",
    "worked out from other values, and follows them",
    "in-an-app-a-shell-or-a-component"
   ],
   [
    "fn name() { }",
    "a function that can change the state here",
    "in-an-app-a-shell-or-a-component"
   ],
   [
    "watch value { }",
    "runs when it has changed",
    "in-an-app-a-shell-or-a-component"
   ],
   [
    "every 1s { }",
    "runs again and again",
    "in-an-app-a-shell-or-a-component"
   ],
   [
    "on start { }",
    "when the program begins",
    "in-an-app-a-shell-or-a-component"
   ],
   [
    "on stop { }",
    "when it ends",
    "in-an-app-a-shell-or-a-component"
   ],
   [
    "on theme { }",
    "when the colours have changed",
    "in-an-app-a-shell-or-a-component"
   ],
   [
    "on notification { }",
    "a notification came. In a shell",
    "in-an-app-a-shell-or-a-component"
   ],
   [
    "on shortcut(\"super+e\") { }",
    "that key was pressed. In a shell",
    "in-an-app-a-shell-or-a-component"
   ],
   [
    "<tag> ... </tag>",
    "what is on the screen",
    "in-an-app-a-shell-or-a-component"
   ],
   [
    "12, 0.5",
    "numbers",
    "values"
   ],
   [
    "\"text\"",
    "text. `\"{n} files\"` puts a value in it, and `{{` is a brace",
    "values"
   ],
   [
    "true, false",
    "yes and no",
    "values"
   ],
   [
    "nil",
    "nothing (also written `null`)",
    "values"
   ],
   [
    "#1e1e24, #1e1e24cc",
    "colours, the second with how solid it is",
    "values"
   ],
   [
    "200ms, 1.5s, 2min",
    "times. They are numbers, in thousandths of a second",
    "values"
   ],
   [
    "[1, 2, 3]",
    "a list",
    "values"
   ],
   [
    "{ name: \"Ada\", age: 36 }",
    "a record",
    "values"
   ],
   [
    "x => x * 2",
    "a function without a name. `(a, b) => { ... }` for more",
    "values"
   ],
   [
    "let x = 1",
    "a name for a value, inside this block",
    "statements"
   ],
   [
    "x = 2,  list[0] = 2,  a.b = 2",
    "give a new value",
    "statements"
   ],
   [
    "x += 1",
    "also `-=`, `*=`, `/=`, `%=`, `x++`, and `x--`",
    "statements"
   ],
   [
    "if a { } else if b { } else { }",
    "choose between branches (see Control flow for switch/case patterns)",
    "statements"
   ],
   [
    "for x in list { }",
    "go through a list. `for x, i in list` also gives the 0-based index",
    "statements"
   ],
   [
    "while a { }",
    "repeat as long as `a` is true",
    "statements"
   ],
   [
    "break, continue",
    "leave the loop, or skip to the next round",
    "statements"
   ],
   [
    "return value",
    "return the answer of a function",
    "statements"
   ],
   [
    "after 200ms { }",
    "run this block later, once",
    "statements"
   ],
   [
    "+ - * / %",
    "arithmetic. `+` also joins texts and lists. `%` is never negative for a positive divisor",
    "operators"
   ],
   [
    "== != < > <= >=",
    "compare. Lists and records are equal when their contents match",
    "operators"
   ],
   [
    "and, or, not",
    "logical operators. `&&`, `||` and `!` mean the same",
    "operators"
   ],
   [
    "a ? b : c",
    "ternary: `b` when `a` is true, otherwise `c`",
    "operators"
   ],
   [
    "a ?? b",
    "null-coalescing: `b` when `a` is `nil`",
    "operators"
   ],
   [
    "a?.b",
    "optional chaining: `nil` when `a` is `nil`, instead of an error",
    "operators"
   ],
   [
    "list[0], list[-1]",
    "the first, and the last. `nil` when out of bounds",
    "operators"
   ],
   [
    "words {value} words",
    "interpolated text on the screen",
    "logical-tags-in-the-middle-of-markup"
   ],
   [
    "<if when={a}>",
    "shows what is inside when `a` is true. `<else-if when={b}>` and `<else>` can follow",
    "logical-tags-in-the-middle-of-markup"
   ],
   [
    "<each x in list key={x.id}>",
    "repeats once per item. `<each x, i in list>` also gives the index",
    "logical-tags-in-the-middle-of-markup"
   ],
   [
    "<slot />",
    "where the children passed to a component are inserted",
    "logical-tags-in-the-middle-of-markup"
   ]
  ]
 },
 {
  "section": "reference",
  "slug": "nodes",
  "href": "/reference/nodes",
  "title": "Tags and logical tags",
  "summary": "Every tag that can stand between < and > — layout containers, display elements, interactive controls, outer shells, and logical tags (<if>, <else-if>, <else>, <each>, <slot>).",
  "level": "",
  "minutes": 0,
  "order": 3,
  "label": "Tags & Logical Tags",
  "demo": "",
  "headings": [
   [
    "layout-tags",
    "Layout tags"
   ],
   [
    "display-tags",
    "Display tags"
   ],
   [
    "interactive-control-tags",
    "Interactive control tags"
   ],
   [
    "outer-shell-tags",
    "Outer shell tags"
   ],
   [
    "logical-tags",
    "Logical tags"
   ]
  ],
  "names": [
   [
    "row",
    "Places children side by side from left to right. Supports `gap`, `align`, `justify`, and `",
    "layout-tags"
   ],
   [
    "col",
    "Stacks children vertically from top to bottom. Supports `gap`, `align`, and `justify`",
    "layout-tags"
   ],
   [
    "box",
    "Layers children on top of each other (stack/overlay). Each child positions itself using `p",
    "layout-tags"
   ],
   [
    "grid",
    "Arranges children in equal-width columns. Set `columns={3}` and `gap={12}`",
    "layout-tags"
   ],
   [
    "scroll",
    "A vertical column that scrolls when its content is taller than its room. Supports `gap`, `",
    "layout-tags"
   ],
   [
    "spacer",
    "An invisible flexible gap that pushes siblings apart inside a `row` or `col`",
    "layout-tags"
   ],
   [
    "text",
    "Words on screen. Supports `size`, `weight`, `font`, `lines`, `text-align`, `line-height`, ",
    "display-tags"
   ],
   [
    "icon",
    "Material Symbols vector icon. Set `name`, optional `filled`, `size`, and `color`. See [Ico",
    "display-tags"
   ],
   [
    "image",
    "Bitmap image from a local file (`src=\"photo.png\"`) or a desktop image source (`music.pictu",
    "display-tags"
   ],
   [
    "progress",
    "Linear progress bar between `min` and `max` showing `value`. Supports `track` color and `w",
    "display-tags"
   ],
   [
    "ring",
    "Circular progress gauge. Supports `value`, `min`, `max`, `thickness`, `track`, `from`, and",
    "display-tags"
   ],
   [
    "graph",
    "Line chart drawn across a list of numbers in `values`. Supports `min`, `max`, and `color`",
    "display-tags"
   ],
   [
    "divider",
    "A thin horizontal (or vertical inside a `row`) separator line. Style with `color` or `back",
    "display-tags"
   ],
   [
    "corner",
    "An inverted rounded corner cutout: `<corner place=\"top-left\" size={24} color={surface} />`",
    "display-tags"
   ],
   [
    "preview",
    "A live thumbnail of another desktop window: `<preview window={w.id} />`. Used inside Quinl",
    "display-tags"
   ],
   [
    "button",
    "Clickable container that also responds to Enter when focused. Holds any children (text, ic",
    "interactive-control-tags"
   ],
   [
    "input",
    "Single-line text field. Supports `bind` or `value`, `placeholder`/`hint`, `password`, `aut",
    "interactive-control-tags"
   ],
   [
    "slider",
    "Numeric range drag control. Supports `bind` or `value`, `min`, `max`, `step`, `track`, `di",
    "interactive-control-tags"
   ],
   [
    "toggle",
    "Boolean on/off switch. Supports `bind` or `value`, `disabled`, and `on-change`",
    "interactive-control-tags"
   ],
   [
    "window",
    "Standard application window. Takes `title`, `width`, `height`. Inside a `shell`, also supp",
    "outer-shell-tags"
   ],
   [
    "surface",
    "Desktop panel/overlay in a `shell`. Takes `edge` (`top`, `bottom`, `left`, `right`, `none`",
    "outer-shell-tags"
   ],
   [
    "popover",
    "Floating panel anchored to the tag it lives inside. Takes `open` and `side` (`above`, `bel",
    "outer-shell-tags"
   ],
   [
    "if",
    "Renders its children only when `when={condition}` is true. (`cond` and `test` also work as",
    "logical-tags"
   ],
   [
    "else-if",
    "Must immediately follow `<if>` or another `<else-if>`. Renders when all earlier branches w",
    "logical-tags"
   ],
   [
    "else",
    "Must immediately follow `<if>` or `<else-if>`. Takes no condition and renders when every e",
    "logical-tags"
   ],
   [
    "each",
    "Loops over a list: `<each item in list key={item.id}>`. Add a second name for the 0-based ",
    "logical-tags"
   ],
   [
    "slot",
    "Placeholder inside a `component` where the caller's child tags are inserted",
    "logical-tags"
   ]
  ]
 },
 {
  "section": "reference",
  "slug": "properties",
  "href": "/reference/properties",
  "title": "Properties",
  "summary": "Every design, layout, spacing, border, shadow, typography, control, panel and motion property a tag or style can have — with live playgrounds.",
  "level": "",
  "minutes": 0,
  "order": 4,
  "label": "Design Properties",
  "demo": "",
  "headings": [
   [
    "size-and-spacing",
    "Size and spacing"
   ],
   [
    "alignment-and-placement",
    "Alignment and placement"
   ],
   [
    "surface-looks-and-transforms",
    "Surface looks and transforms"
   ],
   [
    "typography-and-icons",
    "Typography and icons"
   ],
   [
    "media-and-controls",
    "Media and controls"
   ],
   [
    "panels-windows-and-glass",
    "Panels, windows and glass"
   ],
   [
    "motion-properties",
    "Motion properties"
   ],
   [
    "language-attributes",
    "Language attributes"
   ],
   [
    "property-aliases",
    "Property aliases"
   ]
  ],
  "names": [
   [
    "width, height",
    "Fixed pixels (`120`), percentage (`\"50%\"`), `\"fill\"` (match parent), or `\"auto\"` (fit cont",
    "size-and-spacing"
   ],
   [
    "min-width, max-width",
    "Minimum and maximum width bounds (`px`, `\"%\"`, `\"fill\"`, or `\"auto\"`)",
    "size-and-spacing"
   ],
   [
    "min-height, max-height",
    "Minimum and maximum height bounds (`px`, `\"%\"`, `\"fill\"`, or `\"auto\"`)",
    "size-and-spacing"
   ],
   [
    "grow",
    "Flex share of remaining space inside a `row` or `col`. `grow={1}` fills leftover space; `g",
    "size-and-spacing"
   ],
   [
    "padding",
    "Inner space between a tag's edge and its children. 1 to 4 numbers: `all`, `vertical horizo",
    "size-and-spacing"
   ],
   [
    "margin",
    "Outer space around a tag, using the same 1-to-4 number order as `padding`",
    "size-and-spacing"
   ],
   [
    "gap",
    "Space between neighboring children inside a `row`, `col`, `grid`, or `scroll`",
    "size-and-spacing"
   ],
   [
    "align",
    "Cross-axis alignment inside `row` or `col`: `start`, `center`, `end`, `stretch`",
    "alignment-and-placement"
   ],
   [
    "justify",
    "Main-axis distribution inside `row` or `col`: `start`, `center`, `end`, `between`, `around",
    "alignment-and-placement"
   ],
   [
    "place",
    "Anchor position inside a `box` (9-point grid): `top-left`, `top`, `top-right`, `left`, `ce",
    "alignment-and-placement"
   ],
   [
    "columns",
    "Number of equal-width columns inside a `grid`",
    "alignment-and-placement"
   ],
   [
    "wrap",
    "Boolean on `row`. Lets items wrap onto new lines when a row fills up",
    "alignment-and-placement"
   ],
   [
    "x, y",
    "Visual offset in pixels from the tag's laid-out position, without pushing siblings around",
    "alignment-and-placement"
   ],
   [
    "background",
    "Solid color token (`surface-low`), hex (`#1e1e24`), `rgba(...)`, or `gradient(angle, c1, c",
    "surface-looks-and-transforms"
   ],
   [
    "color",
    "Text and icon color, inherited by child tags unless overridden",
    "surface-looks-and-transforms"
   ],
   [
    "opacity",
    "Transparency from `0` (invisible) to `1` (fully solid). Values outside `0..1` are clamped",
    "surface-looks-and-transforms"
   ],
   [
    "radius",
    "Corner rounding in pixels (1 to 4 values, clockwise from top-left) or `\"full\"` for pills a",
    "surface-looks-and-transforms"
   ],
   [
    "border",
    "1px outline with `border={outline}`, width + color with `border=\"2 outline\"`, or dynamic s",
    "surface-looks-and-transforms"
   ],
   [
    "shadow",
    "Drop shadow preset: `none`, `control`, `card`, `popup`, `window`",
    "surface-looks-and-transforms"
   ],
   [
    "shape",
    "Expressive clip mask: `none`, `cookie`, `cookie9`, `cookie7`, `cookie6`, `cookie4`, `flowe",
    "surface-looks-and-transforms"
   ],
   [
    "clip",
    "Boolean. Clips any child content that sticks out past the tag's rounded rect or border",
    "surface-looks-and-transforms"
   ],
   [
    "scale",
    "Uniform scale multiplier around the center (`1` = normal size, `0.96` = subtle press feedb",
    "surface-looks-and-transforms"
   ],
   [
    "rotate",
    "Rotation in degrees around the center of the tag",
    "surface-looks-and-transforms"
   ],
   [
    "visible",
    "Boolean. `{false}` hides the tag completely and removes it from layout space",
    "surface-looks-and-transforms"
   ],
   [
    "cursor",
    "Pointer cursor on hover: `arrow`, `hand`, `text`, `grab`, `move`",
    "surface-looks-and-transforms"
   ],
   [
    "class",
    "Space-separated style names: `class=\"btn primary\"` (later style wins; inline props win ove",
    "surface-looks-and-transforms"
   ],
   [
    "size",
    "Font or icon size in pixels (`size={14}`)",
    "typography-and-icons"
   ],
   [
    "weight",
    "Named weight (`normal` = 400, `medium` = 500, `semibold` = 600, `bold` = 700, `extrabold` ",
    "typography-and-icons"
   ],
   [
    "font",
    "Font family: `ui` (proportional default) or `mono` (fixed-width, ideal for code, counters,",
    "typography-and-icons"
   ],
   [
    "lines",
    "Maximum visible lines on `<text>`. Overflow ends in an ellipsis (`...`)",
    "typography-and-icons"
   ],
   [
    "text-align",
    "Horizontal alignment of multi-line text: `start`, `center`, `end`",
    "typography-and-icons"
   ],
   [
    "line-height",
    "Height of each text line in pixels",
    "typography-and-icons"
   ],
   [
    "tracking",
    "Extra letter spacing in pixels",
    "typography-and-icons"
   ],
   [
    "text",
    "Text string passed as an attribute instead of between `<text>...</text>`",
    "typography-and-icons"
   ],
   [
    "name",
    "Material Symbols icon name (for `<icon />`), using dash-case like `\"settings\"` or `\"volume",
    "typography-and-icons"
   ],
   [
    "filled",
    "Boolean flag on `<icon />` to draw the solid filled glyph variant",
    "typography-and-icons"
   ],
   [
    "src",
    "File path next to the program, or a system image source (like `music.picture`)",
    "media-and-controls"
   ],
   [
    "fit",
    "How an `<image>` fills its box: `cover` (fill & crop), `contain` (fit inside), `fill` (str",
    "media-and-controls"
   ],
   [
    "value",
    "Current value displayed by `input`, `slider`, `toggle`, `progress`, or `ring`",
    "media-and-controls"
   ],
   [
    "bind",
    "Two-way binding between a state variable and `input`, `slider`, or `toggle`",
    "media-and-controls"
   ],
   [
    "min, max, step",
    "Range limits and snap step for `slider`, `progress`, `ring`, and `graph`",
    "media-and-controls"
   ],
   [
    "track",
    "Unfilled background track color on `slider`, `progress`, or `ring`",
    "media-and-controls"
   ],
   [
    "thickness",
    "Stroke thickness in pixels on `<ring>`",
    "media-and-controls"
   ],
   [
    "from, sweep",
    "Start angle and arc length in degrees on `<ring>` (e.g. `from={135} sweep={270}`)",
    "media-and-controls"
   ],
   [
    "wave",
    "Wave amplitude in pixels on `<progress>` (`wave={3}` for an animated wave bar)",
    "media-and-controls"
   ],
   [
    "values",
    "List of numeric samples plotted by `<graph>`",
    "media-and-controls"
   ],
   [
    "placeholder, hint",
    "Placeholder text shown inside an empty `<input>`",
    "media-and-controls"
   ],
   [
    "password",
    "Boolean on `<input>` that masks typed characters with dots",
    "media-and-controls"
   ],
   [
    "autofocus",
    "Boolean on `<input>` that focuses the field immediately when it appears",
    "media-and-controls"
   ],
   [
    "select",
    "Auto-selection mode when an `<input>` focuses: `none`, `all`, or `name` (excludes file ext",
    "media-and-controls"
   ],
   [
    "disabled",
    "Boolean that grays out a control and blocks interaction",
    "media-and-controls"
   ],
   [
    "drag",
    "Marks a tag as draggable and sets the payload received as `event.value` in `on-drop`",
    "media-and-controls"
   ],
   [
    "scroll-to",
    "On `<scroll>`: `{y}` puts that offset at the top; `{[top, bottom]}` scrolls just enough to",
    "media-and-controls"
   ],
   [
    "window",
    "Window ID passed to `<preview window={w.id} />` in a Quinland shell",
    "media-and-controls"
   ],
   [
    "title",
    "Window title text on `<window>`",
    "panels-windows-and-glass"
   ],
   [
    "floating",
    "Boolean on a `<window>` inside a `shell` to float above tiled windows",
    "panels-windows-and-glass"
   ],
   [
    "moves",
    "Boolean marking a tag (like a custom titlebar) that drags its window when held",
    "panels-windows-and-glass"
   ],
   [
    "open",
    "Boolean showing or hiding a `<surface>`, `<popover>`, or shell `<window>`",
    "panels-windows-and-glass"
   ],
   [
    "edge",
    "Screen edge where a `<surface>` docks: `top`, `bottom`, `left`, `right`, or `none` (center",
    "panels-windows-and-glass"
   ],
   [
    "reserve",
    "Space in pixels kept clear for a docked `<surface>` so tiled windows never slide underneat",
    "panels-windows-and-glass"
   ],
   [
    "layer",
    "Stacking plane for a `<surface>`: `background`, `bottom`, `top`, or `overlay`",
    "panels-windows-and-glass"
   ],
   [
    "focus",
    "Keyboard focus rule for a `<surface>`: `never`, `click`, or `take`",
    "panels-windows-and-glass"
   ],
   [
    "glass",
    "Boolean that blurs what sits behind a `<surface>` or frosted panel",
    "panels-windows-and-glass"
   ],
   [
    "blur",
    "Blur radius strength used with `glass`",
    "panels-windows-and-glass"
   ],
   [
    "side",
    "Anchor direction for a `<popover>`: `above`, `below`, `left`, `right`",
    "panels-windows-and-glass"
   ],
   [
    "animate",
    "Transitions properties when they change: `\"width 400ms spring, background 200ms\"`",
    "motion-properties"
   ],
   [
    "enter",
    "Entrance animation when a tag or surface appears: `\"fade 200ms, slide-up 250ms emphasized\"",
    "motion-properties"
   ],
   [
    "exit",
    "Exit animation when a tag or surface disappears: `\"fade 150ms, scale 150ms\"`",
    "motion-properties"
   ],
   [
    "when",
    "Condition expression for `<if>` and `<else-if>` (`cond` and `test` are accepted aliases)",
    "language-attributes"
   ],
   [
    "in",
    "List expression iterated by `<each x in list>`",
    "language-attributes"
   ],
   [
    "key",
    "Unique identity expression on `<each>` so animations and focus track the right item when l",
    "language-attributes"
   ],
   [
    "id",
    "Optional identifier name on a tag",
    "language-attributes"
   ],
   [
    "bg",
    "Same as `background`",
    "property-aliases"
   ],
   [
    "w, h",
    "Same as `width` and `height`",
    "property-aliases"
   ],
   [
    "font-size",
    "Same as `size`",
    "property-aliases"
   ],
   [
    "font-weight",
    "Same as `weight`",
    "property-aliases"
   ],
   [
    "font-family",
    "Same as `font`",
    "property-aliases"
   ],
   [
    "border-radius, round",
    "Same as `radius`",
    "property-aliases"
   ],
   [
    "space",
    "Same as `gap`",
    "property-aliases"
   ],
   [
    "text-color",
    "Same as `color`",
    "property-aliases"
   ],
   [
    "checked",
    "Same as `value` (useful on `toggle`)",
    "property-aliases"
   ],
   [
    "cond, test",
    "Same as `when` (on `<if>` and `<else-if>`)",
    "property-aliases"
   ]
  ]
 },
 {
  "section": "reference",
  "slug": "control-flow",
  "href": "/reference/control-flow",
  "title": "Control flow",
  "summary": "Complete guide to programming logic in .qid — if / else if / else, switch-case patterns, ternary, null-coalescing, for and while loops, break, continue, recursion, and list pipelines.",
  "level": "",
  "minutes": 0,
  "order": 5,
  "label": "Control Flow",
  "demo": "",
  "headings": [
   [
    "choosing-if-else-if-else",
    "Choosing: if, else if, else"
   ],
   [
    "switch-case-in-qid",
    "Switch / case in .qid"
   ],
   [
    "null-safety-and",
    "Null safety: ?? and ?."
   ],
   [
    "for-loops-and-range",
    "for loops and range()"
   ],
   [
    "while-loops-break-and-continue",
    "while loops, break, and continue"
   ],
   [
    "nested-loops-2d-grids",
    "Nested loops & 2D grids"
   ],
   [
    "functions-defaults-lambdas-recursion",
    "Functions, defaults, lambdas & recursion"
   ],
   [
    "reactive-control-flow-let-watch-every-after",
    "Reactive control flow: let, watch, every, after"
   ],
   [
    "limits-and-safety",
    "Limits and safety"
   ]
  ],
  "names": [
   [
    "a ?? b",
    "Null-coalescing: evaluates to `b` when `a` is `nil`, otherwise `a`",
    "null-safety-and"
   ],
   [
    "a?.field",
    "Safe field access: evaluates to `nil` when `a` is `nil` instead of raising an error",
    "null-safety-and"
   ],
   [
    "for x in list { }",
    "Visits every item in `list`",
    "for-loops-and-range"
   ],
   [
    "for x, i in list { }",
    "Visits every item along with its 0-based index `i`",
    "for-loops-and-range"
   ],
   [
    "range(n)",
    "Builds `[0, 1, ..., n - 1]` (exclusive end)",
    "for-loops-and-range"
   ],
   [
    "range(a, b)",
    "Builds `[a, a + 1, ..., b]` (both `a` and `b` are included!)",
    "for-loops-and-range"
   ],
   [
    "state count = 0",
    "Mutable variable that triggers UI updates whenever assigned",
    "reactive-control-flow-let-watch-every-after"
   ],
   [
    "let doubled = count * 2",
    "Derived value that automatically stays in sync (cannot be assigned directly)",
    "reactive-control-flow-let-watch-every-after"
   ],
   [
    "watch value { }",
    "Runs automatically whenever `value` changes. Receives previous/new context in `event`",
    "reactive-control-flow-let-watch-every-after"
   ],
   [
    "every 1s { }",
    "Repeats on a timer (`200ms`, `1s`, `1min` — times are milliseconds)",
    "reactive-control-flow-let-watch-every-after"
   ],
   [
    "after 400ms { }",
    "Runs once after a delay (valid inside events, functions, `watch`, or `on`)",
    "reactive-control-flow-let-watch-every-after"
   ]
  ]
 },
 {
  "section": "reference",
  "slug": "events",
  "href": "/reference/events",
  "title": "Events",
  "summary": "What can happen to a tag, and what event holds when it does.",
  "level": "",
  "minutes": 0,
  "order": 6,
  "label": "Events",
  "demo": "",
  "headings": [
   [
    "the-pointer",
    "The pointer"
   ],
   [
    "keys-and-controls",
    "Keys and controls"
   ],
   [
    "panels-and-windows",
    "Panels and windows"
   ],
   [
    "in-event",
    "In event"
   ]
  ],
  "names": [
   [
    "on-click",
    "pressed and let go on the same tag",
    "the-pointer"
   ],
   [
    "on-double-click",
    "twice in a row",
    "the-pointer"
   ],
   [
    "on-right-click",
    "with the right button",
    "the-pointer"
   ],
   [
    "on-middle-click",
    "with the middle one",
    "the-pointer"
   ],
   [
    "on-press, on-release",
    "the button goes down, and comes up",
    "the-pointer"
   ],
   [
    "on-enter, on-leave",
    "the pointer comes over it, and goes away",
    "the-pointer"
   ],
   [
    "on-scroll",
    "the wheel. `event.delta` is above 0 for up",
    "the-pointer"
   ],
   [
    "on-drag",
    "the pointer moves while the button is held",
    "the-pointer"
   ],
   [
    "on-drop",
    "something with `drag` landed here. `event.value` is what it carried",
    "the-pointer"
   ],
   [
    "on-key",
    "a key. `event.key` is a letter, or a name such as `up`, `down`, `enter`, `escape` or `tab`",
    "keys-and-controls"
   ],
   [
    "on-change",
    "an input, slider or toggle was changed. `event.value` is the new value",
    "keys-and-controls"
   ],
   [
    "on-submit",
    "Enter in an input. `event.value` is the text",
    "keys-and-controls"
   ],
   [
    "on-dismiss",
    "Escape, a press elsewhere, or someone closed the window",
    "panels-and-windows"
   ],
   [
    "on-resize",
    "the window has another size. `event.width` and `event.height`",
    "panels-and-windows"
   ],
   [
    "event.x, event.y",
    "the pointer, inside the tag",
    "in-event"
   ],
   [
    "event.window-x, event.window-y",
    "the pointer, inside the window. A menu at the pointer needs these",
    "in-event"
   ],
   [
    "event.shift, event.ctrl, event.alt",
    "which keys are held",
    "in-event"
   ],
   [
    "event.typing",
    "true for a key that also goes to an input",
    "in-event"
   ],
   [
    "event.value",
    "what a control, or something that was dropped, holds",
    "in-event"
   ],
   [
    "event.delta",
    "how far the wheel went",
    "in-event"
   ],
   [
    "event.key",
    "which key",
    "in-event"
   ]
  ]
 },
 {
  "section": "reference",
  "slug": "colors",
  "href": "/reference/colors",
  "title": "Colours",
  "summary": "The names that follow the wallpaper, in light and in dark, and how to make other colours.",
  "level": "",
  "minutes": 0,
  "order": 7,
  "label": "Colours",
  "demo": "",
  "headings": [
   [
    "the-names",
    "The names"
   ],
   [
    "your-own",
    "Your own"
   ]
  ],
  "names": [
   [
    "primary",
    "the main colour of the wallpaper. For what matters most",
    "the-names"
   ],
   [
    "secondary, tertiary",
    "calmer, and a different one, for the rest",
    "the-names"
   ],
   [
    "error",
    "something is wrong, or cannot be undone",
    "the-names"
   ],
   [
    "primary-container",
    "a quiet form, for chips and chosen items. Also for the other three",
    "the-names"
   ],
   [
    "surface",
    "behind everything",
    "the-names"
   ],
   [
    "surface-low, surface-mid, surface-high, surface-highest",
    "cards and fields, each a step further from it",
    "the-names"
   ],
   [
    "on-surface",
    "text on any surface",
    "the-names"
   ],
   [
    "on-surface-variant",
    "text that matters less",
    "the-names"
   ],
   [
    "outline, outline-variant",
    "borders and lines, clear and faint",
    "the-names"
   ],
   [
    "inverse-surface, on-inverse-surface",
    "the other way around, for a hint that has to stand out",
    "the-names"
   ],
   [
    "on-primary, on-primary-container",
    "text on `primary` and its container. Every colour has these two",
    "the-names"
   ],
   [
    "#1e1e24, #1e1e24cc",
    "red, green, blue, and how solid it is",
    "your-own"
   ],
   [
    "rgb(30, 30, 36)",
    "the same with numbers up to 255",
    "your-own"
   ],
   [
    "rgba(30, 30, 36, 0.8)",
    "with how solid it is, up to 1",
    "your-own"
   ],
   [
    "alpha(colour, 0.5)",
    "the same colour, see-through",
    "your-own"
   ],
   [
    "mix(a, b, 0.5)",
    "between two. `0` is `a`, `1` is `b`",
    "your-own"
   ],
   [
    "readable(colour)",
    "black or white, whichever can be read on it",
    "your-own"
   ],
   [
    "gradient(90, a, b)",
    "from `a` to `b` at an angle, for `background`. More colours can follow",
    "your-own"
   ]
  ]
 },
 {
  "section": "reference",
  "slug": "motion",
  "href": "/reference/motion",
  "title": "Motion",
  "summary": "Let a change move instead of jump, and say how things come and go.",
  "level": "",
  "minutes": 0,
  "order": 8,
  "label": "Motion",
  "demo": "",
  "headings": [
   [
    "what-can-move",
    "What can move"
   ],
   [
    "curves",
    "Curves"
   ],
   [
    "coming-and-going",
    "Coming and going"
   ]
  ],
  "names": [
   [
    "layout",
    "the tag moves to its new place when something around it changes",
    "what-can-move"
   ],
   [
    "x, y",
    "its distance from its place",
    "what-can-move"
   ],
   [
    "width, height",
    "its size",
    "what-can-move"
   ],
   [
    "opacity, scale, rotate, radius",
    "what their names say",
    "what-can-move"
   ],
   [
    "background, color, border",
    "from one colour to another",
    "what-can-move"
   ],
   [
    "value",
    "the filled part of a slider, progress or ring",
    "what-can-move"
   ],
   [
    "all",
    "everything above",
    "what-can-move"
   ],
   [
    "linear",
    "always the same speed. For clocks and progress",
    "curves"
   ],
   [
    "ease, ease-in, ease-out, ease-in-out",
    "the ones you may know from the web",
    "curves"
   ],
   [
    "standard",
    "quick and quiet, for small things",
    "curves"
   ],
   [
    "emphasized",
    "sets off fast and arrives slowly. Right for most things",
    "curves"
   ],
   [
    "emphasized-in, emphasized-out",
    "for things that leave, and things that arrive",
    "curves"
   ],
   [
    "spring",
    "like a spring. When it is sent elsewhere on the way it keeps its speed",
    "curves"
   ],
   [
    "bouncy",
    "a spring that goes too far and comes back",
    "curves"
   ],
   [
    "curve(a, b, c, d)",
    "your own, with the four numbers of a cubic Bézier curve",
    "curves"
   ],
   [
    "fade",
    "from see-through to solid",
    "coming-and-going"
   ],
   [
    "slide-up, slide-down, slide-left, slide-right",
    "the way it moves",
    "coming-and-going"
   ],
   [
    "slide",
    "for a surface: from its own edge",
    "coming-and-going"
   ],
   [
    "pop, scale",
    "from a little smaller",
    "coming-and-going"
   ],
   [
    "none",
    "at once",
    "coming-and-going"
   ]
  ]
 },
 {
  "section": "reference",
  "slug": "icons",
  "href": "/reference/icons",
  "title": "Icons",
  "summary": "Browse and search all 3,967 Material Symbols icons available in .qid, with live size preview, filled variants, categories, and interactive examples.",
  "level": "",
  "minutes": 0,
  "order": 9,
  "label": "Icons",
  "demo": "",
  "headings": [
   [
    "properties",
    "Properties"
   ],
   [
    "live-icon-patterns",
    "Live icon patterns"
   ],
   [
    "browse-all-3-967-icons",
    "Browse all 3,967 icons"
   ]
  ],
  "names": [
   [
    "name",
    "Dash-case icon name from the Material Symbols library below",
    "properties"
   ],
   [
    "filled",
    "Boolean flag that switches from the outlined glyph to the solid filled glyph",
    "properties"
   ],
   [
    "size",
    "Icon size in pixels (default inherits the surrounding text size)",
    "properties"
   ],
   [
    "color",
    "Icon tint color — use theme tokens like `primary`, `error`, or `on-surface-variant`",
    "properties"
   ]
  ]
 },
 {
  "section": "reference",
  "slug": "builtins",
  "href": "/reference/builtins",
  "title": "Functions",
  "summary": "What is there without writing it yourself, for numbers, texts, lists and the system.",
  "level": "",
  "minutes": 0,
  "order": 10,
  "label": "Functions",
  "demo": "",
  "headings": [
   [
    "numbers",
    "Numbers"
   ],
   [
    "text",
    "Text"
   ],
   [
    "lists",
    "Lists"
   ],
   [
    "records",
    "Records"
   ],
   [
    "the-system",
    "The system"
   ]
  ],
  "names": [
   [
    "round(n), floor(n), ceil(n)",
    "to a whole number: the nearest, below, above",
    "numbers"
   ],
   [
    "abs(n)",
    "without its sign",
    "numbers"
   ],
   [
    "min(a, b, ...), max(a, b, ...)",
    "the smallest, the largest",
    "numbers"
   ],
   [
    "clamp(n, low, high)",
    "kept between the two",
    "numbers"
   ],
   [
    "sqrt(n)",
    "the square root",
    "numbers"
   ],
   [
    "sin(d), cos(d)",
    "of an angle in degrees",
    "numbers"
   ],
   [
    "random()",
    "from 0 up to 1",
    "numbers"
   ],
   [
    "random(a, b)",
    "a whole number from `a` to `b`, both included",
    "numbers"
   ],
   [
    "range(n)",
    "`[0, 1, ... n - 1]`",
    "numbers"
   ],
   [
    "range(a, b)",
    "`[a, ... b]`, both included",
    "numbers"
   ],
   [
    "mix(a, b, 0.5)",
    "halfway between two numbers, or two colours",
    "numbers"
   ],
   [
    "calc(\"2+3*4\")",
    "works out a sum someone typed, or nil. Knows `+ - * / % ^`, brackets, `sqrt`, `sin`, `cos`",
    "numbers"
   ],
   [
    "number(text)",
    "a text as a number",
    "numbers"
   ],
   [
    "text(value)",
    "anything as a text",
    "text"
   ],
   [
    "text.length",
    "how many letters",
    "text"
   ],
   [
    ".upper(), .lower(), .trim()",
    "capitals, small letters, without spaces around it",
    "text"
   ],
   [
    ".split(\",\")",
    "a list of the parts",
    "text"
   ],
   [
    ".contains(a), .starts-with(a), .ends-with(a)",
    "true or false",
    "text"
   ],
   [
    ".index-of(a)",
    "where it begins, or -1",
    "text"
   ],
   [
    ".replace(a, b)",
    "every `a` becomes `b`",
    "text"
   ],
   [
    ".slice(from, to)",
    "a part, without `to`. Counts from the end when below 0",
    "text"
   ],
   [
    "text[0]",
    "one letter",
    "text"
   ],
   [
    "pad(n, 2)",
    "`07`",
    "text"
   ],
   [
    "duration(seconds)",
    "`1:30`",
    "text"
   ],
   [
    "size(bytes)",
    "`4.0 MB`",
    "text"
   ],
   [
    "format(seconds, \"d MMM yyyy\")",
    "a date given in seconds",
    "text"
   ],
   [
    "list.length, list.first, list.last",
    "how many, and the two ends",
    "lists"
   ],
   [
    ".push(v), .pop()",
    "add at the end, take from the end",
    "lists"
   ],
   [
    ".insert(i, v), .remove(i)",
    "at a number",
    "lists"
   ],
   [
    ".clear()",
    "nothing left",
    "lists"
   ],
   [
    ".map(x => ...)",
    "a new list of what the function gives. It also gets the number: `(x, i) => ...`",
    "lists"
   ],
   [
    ".filter(x => ...)",
    "those for which it is true",
    "lists"
   ],
   [
    ".find(x => ...)",
    "the first of them, or nil",
    "lists"
   ],
   [
    ".any(x => ...)",
    "whether there is one",
    "lists"
   ],
   [
    ".contains(v), .index-of(v)",
    "is it there, and where, or -1",
    "lists"
   ],
   [
    ".sort()",
    "from small to large. `file 2` comes before `file 10`",
    "lists"
   ],
   [
    ".sort(\"age\"), .sort(x => ...)",
    "by a field, or by what a function gives",
    "lists"
   ],
   [
    ".reverse(), .slice(from, to)",
    "the other way around, or a part",
    "lists"
   ],
   [
    ".sum(), .join(\", \")",
    "all added up, or as one text",
    "lists"
   ],
   [
    "a + b",
    "one list after the other",
    "lists"
   ],
   [
    "search(list, text, \"field\")",
    "those that match what someone typed, the best first",
    "lists"
   ],
   [
    "record.name, record[name]",
    "read a value. nil when it is not there",
    "records"
   ],
   [
    "record.name = v",
    "set it, or add it",
    "records"
   ],
   [
    "record.keys()",
    "a list of the names",
    "records"
   ],
   [
    "save(\"name\", value)",
    "keep something for the next time",
    "the-system"
   ],
   [
    "load(\"name\", otherwise)",
    "read it again",
    "the-system"
   ],
   [
    "launch(\"Notepad\")",
    "start an app, or a `.qid` file from the same folder",
    "the-system"
   ],
   [
    "open(\"file or address\")",
    "with the app it belongs to. `open(\"settings:network\")` is a page of Settings",
    "the-system"
   ],
   [
    "web-search(text)",
    "in the browser",
    "the-system"
   ],
   [
    "notify(title, text)",
    "a notification",
    "the-system"
   ],
   [
    "copy(text), paste()",
    "the clipboard",
    "the-system"
   ],
   [
    "arguments()",
    "the words the program was started with",
    "the-system"
   ],
   [
    "now()",
    "a clock in thousandths of a second, for measuring",
    "the-system"
   ],
   [
    "type(value)",
    "what kind of value it is, in words",
    "the-system"
   ],
   [
    "print(value)",
    "writes to the terminal, for finding a mistake",
    "the-system"
   ],
   [
    "quit()",
    "ends the program",
    "the-system"
   ],
   [
    "read-file(path), write-file(path, text)",
    "a text file. In an `app`",
    "the-system"
   ],
   [
    "list-files(folder)",
    "names only. `files.list` knows more",
    "the-system"
   ]
  ]
 },
 {
  "section": "reference",
  "slug": "desktop",
  "href": "/reference/desktop",
  "title": "The desktop",
  "summary": "What the desktop tells your program, and what your program can ask of it.",
  "level": "",
  "minutes": 0,
  "order": 11,
  "label": "The desktop",
  "demo": "",
  "headings": [
   [
    "what-it-tells-you",
    "What it tells you"
   ],
   [
    "what-you-can-ask-for",
    "What you can ask for"
   ],
   [
    "writing-dates",
    "Writing dates"
   ]
  ],
  "names": [
   [
    "time",
    "`hour`, `minute`, `second`, `day`, `month`, `year`, `weekday`. `time.format(\"ddd d MMM HH:",
    "what-it-tells-you"
   ],
   [
    "workspaces",
    "a list: `id`, `active`, `windows`",
    "what-it-tells-you"
   ],
   [
    "workspace",
    "the number of the one you see",
    "what-it-tells-you"
   ],
   [
    "windows",
    "a list: `id`, `title`, `app`, `icon`, `workspace`, `focused`, `floating`, `fullscreen`, `m",
    "what-it-tells-you"
   ],
   [
    "active",
    "the window in use, or nil",
    "what-it-tells-you"
   ],
   [
    "audio",
    "`volume` from 0 to 100, `muted`, `output`, `input`, `apps`",
    "what-it-tells-you"
   ],
   [
    "music",
    "`playing`, `title`, `artist`, `picture`, `position`, `duration`, `bars`: 48 numbers from 0",
    "what-it-tells-you"
   ],
   [
    "notifications",
    "a list: `id`, `app`, `title`, `text`, `icon`, `time`",
    "what-it-tells-you"
   ],
   [
    "network",
    "`online`, `name`, `kind`, `address`, `down` and `up` in bytes a second",
    "what-it-tells-you"
   ],
   [
    "system",
    "`cpu` and `memory` in percent, `memory-used`, `memory-total`, `disk`, `disk-used`, `disk-t",
    "what-it-tells-you"
   ],
   [
    "weather",
    "`temperature`, `high`, `low`, `humidity`, `wind`, `text`, `icon`, `place`, `day`. nil unti",
    "what-it-tells-you"
   ],
   [
    "apps",
    "a list: `name`, `icon`, `pinned`",
    "what-it-tells-you"
   ],
   [
    "theme",
    "`dark`, `wallpaper`, `picture`",
    "what-it-tells-you"
   ],
   [
    "wallpapers",
    "a list: `name`, `path`, `picture`, `own`",
    "what-it-tells-you"
   ],
   [
    "user",
    "`name`, `full-name`, `home`, `picture`",
    "what-it-tells-you"
   ],
   [
    "desktop",
    "`layout`, `gaps-in`, `gaps-out`, `border`, `radius`, `shadow`, `blur`, `follow`, `titlebar",
    "what-it-tells-you"
   ],
   [
    "quick",
    "`quiet` for Do Not Disturb, `night`, `awake`, `keyboard`, `keyboards`",
    "what-it-tells-you"
   ],
   [
    "screen",
    "`width`, `height`",
    "what-it-tells-you"
   ],
   [
    "files",
    "`job`, `result`, `can-undo`, `found`, `searching`. See the page Files",
    "what-it-tells-you"
   ],
   [
    "battery",
    "always nil, Quin cannot read one yet",
    "what-it-tells-you"
   ],
   [
    "workspaces.go(n)",
    "also `.next()`, `.previous()`, and `.send(window, n)`",
    "what-you-can-ask-for"
   ],
   [
    "windows.focus(id)",
    "also `.close(id)`, `.move(id, n)`, `.float(id)`, `.fullscreen(id)`, `.minimise(id)`",
    "what-you-can-ask-for"
   ],
   [
    "windows.set-borders(active, other)",
    "the colours of all borders, for as long as the program runs",
    "what-you-can-ask-for"
   ],
   [
    "audio.set-volume(n)",
    "also `.set-muted(yes)` and `.set-app-volume(name, n)`",
    "what-you-can-ask-for"
   ],
   [
    "music.toggle()",
    "also `.next()`, `.previous()`, `.seek(seconds)`",
    "what-you-can-ask-for"
   ],
   [
    "notifications.dismiss(id)",
    "also `.clear()`",
    "what-you-can-ask-for"
   ],
   [
    "theme.set-dark(yes)",
    "also `.set-wallpaper(path)`",
    "what-you-can-ask-for"
   ],
   [
    "desktop.set(\"gaps-in\", 8)",
    "for any of the values of `desktop`",
    "what-you-can-ask-for"
   ],
   [
    "quick.set(\"night\", yes)",
    "for `quiet`, `night` and `awake`. `quick.next-keyboard()`",
    "what-you-can-ask-for"
   ],
   [
    "system.lock()",
    "also `.log-out()`, `.restart()`, `.power-off()`, `.sleep()`, `.screenshot()`, `.record()`",
    "what-you-can-ask-for"
   ],
   [
    "d, dd",
    "5, 05",
    "writing-dates"
   ],
   [
    "ddd, dddd",
    "Thu, Thursday",
    "writing-dates"
   ],
   [
    "M, MM",
    "3, 03",
    "writing-dates"
   ],
   [
    "MMM, MMMM",
    "Mar, March",
    "writing-dates"
   ],
   [
    "yy, yyyy",
    "26, 2026",
    "writing-dates"
   ],
   [
    "H, HH",
    "the hour up to 23",
    "writing-dates"
   ],
   [
    "h, hh",
    "the hour up to 12",
    "writing-dates"
   ],
   [
    "m, mm, s, ss",
    "minutes and seconds",
    "writing-dates"
   ],
   [
    "a",
    "am or pm",
    "writing-dates"
   ],
   [
    "'at'",
    "words between single quotes stay as they are",
    "writing-dates"
   ]
  ]
 },
 {
  "section": "reference",
  "slug": "files",
  "href": "/reference/files",
  "title": "Files",
  "summary": "Folders that keep themselves up to date, copying, the Trash and searching.",
  "level": "",
  "minutes": 0,
  "order": 12,
  "label": "Files",
  "demo": "",
  "headings": [
   [
    "looking",
    "Looking"
   ],
   [
    "changing",
    "Changing"
   ],
   [
    "the-trash",
    "The Trash"
   ],
   [
    "searching",
    "Searching"
   ],
   [
    "the-clipboard",
    "The clipboard"
   ]
  ],
  "names": [
   [
    "files.list(folder)",
    "what is in it, folders first, then by name. nil when it cannot be opened",
    "looking"
   ],
   [
    "files.list(folder, true)",
    "with the hidden ones",
    "looking"
   ],
   [
    "files.info(path)",
    "one of them. A folder also has `items`, how many it holds",
    "looking"
   ],
   [
    "files.peek(path)",
    "the beginning of a text, or nil when it is not one",
    "looking"
   ],
   [
    "files.places()",
    "the home folder, the ones in it, and the drives: `name`, `path`, `icon`, `drive`, `free`, ",
    "looking"
   ],
   [
    "name, path",
    "what it is called, and where it is",
    "looking"
   ],
   [
    "folder",
    "true or false",
    "looking"
   ],
   [
    "size",
    "in bytes. `size(f.size)` writes it nicely",
    "looking"
   ],
   [
    "modified",
    "in seconds. `format(f.modified, \"d MMM yyyy\")`",
    "looking"
   ],
   [
    "kind",
    "`folder`, `picture`, `music`, `video`, `document`, `table`, `slides`, `text`, `code`, `arc",
    "looking"
   ],
   [
    "picture, large",
    "a small and a bigger picture for `<image>`, made in the background",
    "looking"
   ],
   [
    "files.make-folder(folder, name)",
    "gives the path. Without a name it chooses one",
    "changing"
   ],
   [
    "files.make-file(folder, name)",
    "the same for an empty file",
    "changing"
   ],
   [
    "files.rename(path, name)",
    "true when it worked",
    "changing"
   ],
   [
    "files.copy(paths, folder)",
    "in the background",
    "changing"
   ],
   [
    "files.move(paths, folder)",
    "in the background",
    "changing"
   ],
   [
    "files.undo()",
    "takes back the last copy, move, rename, new file or Trash",
    "changing"
   ],
   [
    "files.stop()",
    "ends what is being done",
    "changing"
   ],
   [
    "files.trash(paths)",
    "moves them there. It is the same Trash as in Quin's File Manager",
    "the-trash"
   ],
   [
    "files.trashed()",
    "what is in it. Each also has `id`, `in` for where it came from, and `deleted`",
    "the-trash"
   ],
   [
    "files.restore(ids)",
    "puts them back",
    "the-trash"
   ],
   [
    "files.delete(ids)",
    "deletes them for good. Only what is in the Trash can be deleted",
    "the-trash"
   ]
  ]
 },
 {
  "section": "reference",
  "slug": "cli",
  "href": "/reference/cli",
  "title": "Commands",
  "summary": "What to type in the terminal.",
  "level": "",
  "minutes": 0,
  "order": 13,
  "label": "Commands",
  "demo": "",
  "headings": [
   [
    "qid",
    "qid"
   ],
   [
    "qidc",
    "qidc"
   ],
   [
    "theme",
    "theme"
   ],
   [
    "qctl-shell",
    "qctl shell"
   ]
  ],
  "names": [
   [
    "qid run file.qid",
    "start it",
    "qid"
   ],
   [
    "qid check file.qid",
    "look for mistakes without starting it. Several files can follow",
    "qid"
   ],
   [
    "qidc emit file.qid -o out.c",
    "turns it into C, for a program that needs no `.qid` file next to it. Link with `-lqid -lqu",
    "qidc"
   ],
   [
    "theme new NAME",
    "a folder with a small working theme",
    "theme"
   ],
   [
    "theme dev FOLDER",
    "show it, and load it again at every save",
    "theme"
   ],
   [
    "theme check FOLDER",
    "look for mistakes",
    "theme"
   ],
   [
    "theme install NAME",
    "from the store, from GitHub with `owner/repo`, or a folder",
    "theme"
   ],
   [
    "theme list, theme use NAME, theme off",
    "see, switch, none",
    "theme"
   ],
   [
    "theme update, theme remove NAME, theme log",
    "new versions, take one away, what one has said",
    "theme"
   ],
   [
    "qctl shell session quinland",
    "go to Quinland, and with `quin` back",
    "qctl-shell"
   ],
   [
    "qctl shell status",
    "what is going on, for scripts",
    "qctl-shell"
   ]
  ]
 }
];
