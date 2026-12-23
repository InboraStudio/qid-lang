// Made by scripts/programs.mjs from content/. Change it there.
export interface DocMeta { section: string; slug: string; href: string; title: string; summary: string; level: string; minutes: number; order: number; label: string; demo: string; headings: [string, string][]; names: [string, string, string][] }
export const DOC_INDEX: DocMeta[] = [
 {
  "section": "learn",
  "slug": "easy-basics",
  "href": "/learn/easy-basics",
  "title": "Your first window",
  "summary": "Write a window, start it, and let it react to a click.",
  "level": "Easy",
  "minutes": 10,
  "order": 1,
  "label": "1. Your first window",
  "demo": "",
  "headings": [
   [
    "a-program",
    "A program"
   ],
   [
    "start-it-on-quin",
    "Start it on Quin"
   ],
   [
    "what-each-part-does",
    "What each part does"
   ],
   [
    "properties",
    "Properties"
   ],
   [
    "lines-of-code",
    "Lines of code"
   ]
  ],
  "names": []
 },
 {
  "section": "learn",
  "slug": "design-and-layout",
  "href": "/learn/design-and-layout",
  "title": "Layout and looks",
  "summary": "Put things next to each other, give them room, and use colours that follow the wallpaper.",
  "level": "Easy",
  "minutes": 15,
  "order": 2,
  "label": "2. Layout and looks",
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
  "order": 3,
  "label": "3. State and components",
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
  "order": 4,
  "label": "4. Controls and motion",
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
  "order": 5,
  "label": "5. Functions and lists",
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
  "slug": "desktop-and-files",
  "href": "/learn/desktop-and-files",
  "title": "The desktop and its files",
  "summary": "Read the time, the music or a folder as if they were your own state, and ask Quin to do things.",
  "level": "Medium",
  "minutes": 15,
  "order": 6,
  "label": "6. Desktop and files",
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
  "order": 7,
  "label": "7. Panels for Quinland",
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
    "in-the-middle-of-tags",
    "In the middle of tags"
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
    "nothing",
    "values"
   ],
   [
    "#1e1e24, #1e1e24cc",
    "colours, the second with how solid it is",
    "values"
   ],
   [
    "200ms, 1.5s",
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
    "also `-=`, `*=` and `/=`",
    "statements"
   ],
   [
    "if a { } else if b { } else { }",
    "choose",
    "statements"
   ],
   [
    "for x in list { }",
    "go through a list. `for x, i in list` also gives the number",
    "statements"
   ],
   [
    "while a { }",
    "as long as it is true",
    "statements"
   ],
   [
    "break, continue",
    "leave the loop, or go on with the next round",
    "statements"
   ],
   [
    "return value",
    "the answer of a function",
    "statements"
   ],
   [
    "after 200ms { }",
    "do this later, once",
    "statements"
   ],
   [
    "+ - * / %",
    "sums. `+` also joins texts and lists. `%` is never negative for a positive divisor",
    "operators"
   ],
   [
    "== != < > <= >=",
    "compare. Lists and records are equal when what is in them is",
    "operators"
   ],
   [
    "and, or, not",
    "`&&`, `||` and `!` mean the same",
    "operators"
   ],
   [
    "a ? b : c",
    "`b` when `a` is true, otherwise `c`",
    "operators"
   ],
   [
    "a ?? b",
    "`b` when `a` is nil",
    "operators"
   ],
   [
    "a?.b",
    "nil when `a` is nil, instead of a mistake",
    "operators"
   ],
   [
    "list[0], list[-1]",
    "the first, and the last. nil when there is no such number",
    "operators"
   ],
   [
    "words {value} words",
    "text on the screen",
    "in-the-middle-of-tags"
   ],
   [
    "<if when={a}>",
    "shows what is inside when `a` is true. `<else-if when={b}>` and `<else>` can follow",
    "in-the-middle-of-tags"
   ],
   [
    "<each x in list key={x.id}>",
    "once for every item. `<each x, i in list>` also gives the number",
    "in-the-middle-of-tags"
   ],
   [
    "<slot />",
    "where the contents of a component go",
    "in-the-middle-of-tags"
   ]
  ]
 },
 {
  "section": "reference",
  "slug": "nodes",
  "href": "/reference/nodes",
  "title": "Tags",
  "summary": "Everything that can stand between < and >.",
  "level": "",
  "minutes": 0,
  "order": 3,
  "label": "Tags",
  "demo": "",
  "headings": [
   [
    "that-hold-others",
    "That hold others"
   ],
   [
    "that-show-something",
    "That show something"
   ],
   [
    "that-you-use",
    "That you use"
   ],
   [
    "the-outer-ones",
    "The outer ones"
   ],
   [
    "that-decide",
    "That decide"
   ]
  ],
  "names": [
   [
    "row",
    "next to each other. `gap`, `align`, `justify`, `wrap`",
    "that-hold-others"
   ],
   [
    "col",
    "below each other. `gap`, `align`, `justify`",
    "that-hold-others"
   ],
   [
    "box",
    "on top of each other. Each goes to its `place`",
    "that-hold-others"
   ],
   [
    "grid",
    "`columns={3}`, with `gap`",
    "that-hold-others"
   ],
   [
    "scroll",
    "a column that can be longer than its room. `scroll-to` brings something into view",
    "that-hold-others"
   ],
   [
    "text",
    "words. `size`, `weight`, `font`, `lines`, `text-align`, `line-height`, `tracking`",
    "that-show-something"
   ],
   [
    "icon",
    "`name` from Material Symbols, `filled`, `size`",
    "that-show-something"
   ],
   [
    "image",
    "`src` is a file next to the program or a picture the desktop gives you. `fit`",
    "that-show-something"
   ],
   [
    "progress",
    "a bar. `value`, `min`, `max`, `track`, and `wave={3}` for a wave",
    "that-show-something"
   ],
   [
    "ring",
    "the same in a circle. `thickness`, `from` and `sweep` in degrees",
    "that-show-something"
   ],
   [
    "graph",
    "a line through a list of `values`. `min`, `max`",
    "that-show-something"
   ],
   [
    "divider",
    "a thin line",
    "that-show-something"
   ],
   [
    "spacer",
    "takes the room that is left",
    "that-show-something"
   ],
   [
    "corner",
    "an inside corner: `<corner place=\"top-left\" size={24} color={surface} />` makes the screen",
    "that-show-something"
   ],
   [
    "preview",
    "a live window, small: `<preview window={w.id} />`. In Quinland",
    "that-show-something"
   ],
   [
    "button",
    "reacts to the pointer and to Enter. Its contents can be anything",
    "that-you-use"
   ],
   [
    "input",
    "a line of text. `bind` or `value`, `placeholder`, `password`, `autofocus`, `select`",
    "that-you-use"
   ],
   [
    "slider",
    "`bind` or `value`, `min`, `max`, `step`",
    "that-you-use"
   ],
   [
    "toggle",
    "a switch. `bind` or `value`",
    "that-you-use"
   ],
   [
    "window",
    "an ordinary window. `title`, `width`, `height`, and in a shell also `open` and `floating`",
    "the-outer-ones"
   ],
   [
    "surface",
    "a panel of a shell. `edge`, `reserve`, `margin`, `layer`, `open`, `focus`, `glass`",
    "the-outer-ones"
   ],
   [
    "popover",
    "a panel that belongs to the tag it is written in. `open`, and `side` says where it goes",
    "the-outer-ones"
   ],
   [
    "if, else-if, else",
    "`when` says whether what is inside is there",
    "that-decide"
   ],
   [
    "each",
    "`<each x in list key={x.id}>`",
    "that-decide"
   ],
   [
    "slot",
    "the place for the contents of a component",
    "that-decide"
   ]
  ]
 },
 {
  "section": "reference",
  "slug": "properties",
  "href": "/reference/properties",
  "title": "Properties",
  "summary": "Every property a tag or a style can have.",
  "level": "",
  "minutes": 0,
  "order": 4,
  "label": "Properties",
  "demo": "",
  "headings": [
   [
    "size-and-room",
    "Size and room"
   ],
   [
    "place",
    "Place"
   ],
   [
    "looks",
    "Looks"
   ],
   [
    "text-and-icons",
    "Text and icons"
   ],
   [
    "pictures-and-controls",
    "Pictures and controls"
   ],
   [
    "panels-and-windows",
    "Panels and windows"
   ],
   [
    "motion",
    "Motion"
   ],
   [
    "for-the-language",
    "For the language"
   ],
   [
    "other-spellings",
    "Other spellings"
   ]
  ],
  "names": [
   [
    "width, height",
    "pixels, `\"50%\"`, `\"fill\"` or `\"auto\"`",
    "size-and-room"
   ],
   [
    "min-width, max-width",
    "the least and the most",
    "size-and-room"
   ],
   [
    "min-height, max-height",
    "the same for the height",
    "size-and-room"
   ],
   [
    "grow",
    "takes its share of the room that is left: `1`, or `2` for twice as much",
    "size-and-room"
   ],
   [
    "padding",
    "the room inside. One to four numbers: top, right, bottom, left",
    "size-and-room"
   ],
   [
    "margin",
    "the room around it, in the same order",
    "size-and-room"
   ],
   [
    "gap",
    "the room between the things in a row, col or grid",
    "size-and-room"
   ],
   [
    "align",
    "across the row or column: `start`, `center`, `end`, `stretch`",
    "place"
   ],
   [
    "justify",
    "along it: `start`, `center`, `end`, `between`, `around`",
    "place"
   ],
   [
    "place",
    "in a box: `top-left`, `top`, `top-right`, `left`, `center`, `right`, `bottom-left`, `botto",
    "place"
   ],
   [
    "columns",
    "how many columns a grid has",
    "place"
   ],
   [
    "wrap",
    "a row that goes on below when it is full",
    "place"
   ],
   [
    "x, y",
    "moves the tag this many pixels from its place, without moving the others",
    "place"
   ],
   [
    "background",
    "a colour or a `gradient(...)`",
    "looks"
   ],
   [
    "color",
    "of the text and icons inside",
    "looks"
   ],
   [
    "opacity",
    "`0` for invisible, `1` for solid",
    "looks"
   ],
   [
    "radius",
    "how round the corners are. One to four numbers from the top left, or `\"full\"`",
    "looks"
   ],
   [
    "border",
    "`border={outline}`, or with a thickness first: `border=\"2 outline\"`",
    "looks"
   ],
   [
    "shadow",
    "`none`, `control`, `card`, `popup`, `window`",
    "looks"
   ],
   [
    "shape",
    "`cookie`, `cookie9`, `cookie7`, `cookie6`, `cookie4`, `flower`, `clover`, `pentagon`, `hex",
    "looks"
   ],
   [
    "clip",
    "cuts off what sticks out",
    "looks"
   ],
   [
    "scale",
    "`1` is its own size",
    "looks"
   ],
   [
    "rotate",
    "degrees, around the middle of the tag",
    "looks"
   ],
   [
    "visible",
    "`{false}` hides it, and it takes no room",
    "looks"
   ],
   [
    "cursor",
    "`arrow`, `hand`, `text`, `grab`, `move`",
    "looks"
   ],
   [
    "class",
    "the names of the styles to use",
    "looks"
   ],
   [
    "size",
    "in pixels, for text and icons",
    "text-and-icons"
   ],
   [
    "weight",
    "`normal`, `medium`, `semibold`, `bold`, `extrabold`",
    "text-and-icons"
   ],
   [
    "font",
    "`ui`, or `mono` where every letter is as wide",
    "text-and-icons"
   ],
   [
    "lines",
    "the most lines. What does not fit ends in dots",
    "text-and-icons"
   ],
   [
    "text-align",
    "`start`, `center`, `end`",
    "text-and-icons"
   ],
   [
    "line-height",
    "the height of a line",
    "text-and-icons"
   ],
   [
    "tracking",
    "extra room between letters",
    "text-and-icons"
   ],
   [
    "text",
    "the words, instead of writing them between the tags",
    "text-and-icons"
   ],
   [
    "name",
    "which icon",
    "text-and-icons"
   ],
   [
    "filled",
    "the solid form of an icon",
    "text-and-icons"
   ],
   [
    "src",
    "the file, or a picture the desktop gives you",
    "pictures-and-controls"
   ],
   [
    "fit",
    "`cover` fills and cuts off, `contain` shows all of it, `fill` stretches",
    "pictures-and-controls"
   ],
   [
    "value",
    "what a control shows",
    "pictures-and-controls"
   ],
   [
    "bind",
    "ties a control to a state, in both directions",
    "pictures-and-controls"
   ],
   [
    "min, max, step",
    "the range of a slider, and how far it jumps",
    "pictures-and-controls"
   ],
   [
    "track",
    "the colour of the part that is not filled",
    "pictures-and-controls"
   ],
   [
    "thickness",
    "of a ring",
    "pictures-and-controls"
   ],
   [
    "from, sweep",
    "where a ring starts and how far it goes, in degrees",
    "pictures-and-controls"
   ],
   [
    "wave",
    "the height of the wave in a progress bar",
    "pictures-and-controls"
   ],
   [
    "values",
    "the numbers of a graph",
    "pictures-and-controls"
   ],
   [
    "placeholder, hint",
    "what an empty input says",
    "pictures-and-controls"
   ],
   [
    "password",
    "shows dots",
    "pictures-and-controls"
   ],
   [
    "autofocus",
    "the input has the cursor when it appears",
    "pictures-and-controls"
   ],
   [
    "select",
    "`\"all\"` selects its text, `\"name\"` leaves out the ending of a file name",
    "pictures-and-controls"
   ],
   [
    "disabled",
    "cannot be used",
    "pictures-and-controls"
   ],
   [
    "drag",
    "makes a tag something you can pick up. The value goes to `on-drop`",
    "pictures-and-controls"
   ],
   [
    "scroll-to",
    "`{200}` puts that point at the top, `{[top, bottom]}` moves just far enough",
    "pictures-and-controls"
   ],
   [
    "window",
    "which window a preview shows",
    "pictures-and-controls"
   ],
   [
    "edge",
    "`top`, `bottom`, `left`, `right`, or `none` for the middle",
    "panels-and-windows"
   ],
   [
    "reserve",
    "keeps windows out of this many pixels",
    "panels-and-windows"
   ],
   [
    "layer",
    "`background`, `bottom` below the windows, `top`, `overlay` above everything",
    "panels-and-windows"
   ],
   [
    "open",
    "shows and hides it",
    "panels-and-windows"
   ],
   [
    "focus",
    "the keyboard: `never`, `click`, `take`",
    "panels-and-windows"
   ],
   [
    "glass",
    "blurs what is behind",
    "panels-and-windows"
   ],
   [
    "blur",
    "how much",
    "panels-and-windows"
   ],
   [
    "side",
    "where a popover goes: `above`, `below`, `left`, `right`",
    "panels-and-windows"
   ],
   [
    "title",
    "of a window",
    "panels-and-windows"
   ],
   [
    "floating",
    "a window above the tiles",
    "panels-and-windows"
   ],
   [
    "moves",
    "a tag that drags its window along",
    "panels-and-windows"
   ],
   [
    "animate",
    "which properties move when they change, and how",
    "motion"
   ],
   [
    "enter, exit",
    "how a tag comes and goes",
    "motion"
   ],
   [
    "when",
    "the condition of `if` and `else-if`",
    "for-the-language"
   ],
   [
    "in",
    "the list of `each`, as in `<each x in list>`",
    "for-the-language"
   ],
   [
    "key",
    "tells the items of a list apart",
    "for-the-language"
   ],
   [
    "id",
    "a name for the tag, for yourself",
    "for-the-language"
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
  "order": 5,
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
  "order": 6,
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
  "order": 7,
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
  "summary": "All the icons of Material Symbols, by name.",
  "level": "",
  "minutes": 0,
  "order": 8,
  "label": "Icons",
  "demo": "",
  "headings": [],
  "names": []
 },
 {
  "section": "reference",
  "slug": "builtins",
  "href": "/reference/builtins",
  "title": "Functions",
  "summary": "What is there without writing it yourself, for numbers, texts, lists and the system.",
  "level": "",
  "minutes": 0,
  "order": 9,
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
  "order": 10,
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
  "order": 11,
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
  "order": 12,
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
