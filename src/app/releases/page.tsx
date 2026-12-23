import type { Metadata } from "next";
import { Markdown } from "@/components/markdown";
import { LAB_COUNT } from "@/content/site";

export const metadata: Metadata = {
  title: "What is new",
  description: "What has changed in the .qid language, in Quinland and on this site.",
  alternates: { canonical: "/releases" },
};

const TEXT = `
## December 2026: a new language

The language has been written anew. A \`.qid\` file runs as it is, one program can be a whole desktop, and mistakes come with their line and a suggestion. Older files still compile. [What became what](/learn/first-version).

- \`app\` and \`shell\` take the place of \`window\` and \`layer\`. All panels of a shell share their state.
- \`state\`, \`let\`, \`watch\`, \`every\` and \`after\`, without types.
- Components with slots, functions as values, lists and records.
- Values from the desktop: time, windows, workspaces, sound, music, network, weather, notifications.
- Colours from the wallpaper, in light and in dark.
- Movement with springs, and \`layout\` for things that make room for each other.
- Files, copying, the Trash and searching, for an \`app\`.

## Quinland

- Themes: install, switch, make and share them with the \`theme\` command.
- Aurora comes with Quin: a bar, an overview, a dock, a sidebar, widgets, pop-ups, a wallpaper picker, a power screen and a file manager, all in \`.qid\`.
- [Documentation](/quinland) for all of it.

## This site

- The real engine runs in the page. Every example is a working program, and the [playground](/playground) shows the same mistakes as \`qid check\`.
- The [algorithm lab](/logic-lab) has ${LAB_COUNT} labs. The new ones are \`.qid\` programs you can open and change.
- The code beside the older labs is \`.qid\` now, and has been tried with real numbers.
`;

export default function ReleasesPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-10 sm:px-6 lg:px-10">
      <h1 className="text-3xl font-semibold tracking-tight">What is new</h1>
      <Markdown text={TEXT} />
    </div>
  );
}
