import { LESSONS, QUINLAND, REFERENCE, docsIn } from "./docs";
import { PROGRAMS } from "./programs";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "https://qid-lang.vercel.app");

export const SITE = {
  name: "QID",
  fullName: "QID, the language of Quin OS",
  extension: ".qid",
  description:
    "Documentation for .qid, the language for programs and desktops on Quin OS, and for Quinland, the desktop that is written in it. With lessons, a reference, downloadable AI knowledge packs, and a playground that runs the real engine.",
  author: "Inbora Studio",
  creator: "Dr Chamyoung (Alok)",
  repoUrl: "https://github.com/InboraStudio/qid-lang",
  orgUrl: "https://github.com/InboraStudio",
  email: "alokads06@gmail.com",
} as const;

/** the animated labs written for the site itself, next to the ones in programs/dsa */
export const DRAWN_LABS = 27;
export const LAB_COUNT = DRAWN_LABS + PROGRAMS.filter((p) => p.group === "Algorithms").length;

export interface NavSection {
  title: string;
  collapsible?: boolean;
  items: { label: string; href: string; badge?: string }[];
}

const more = docsIn("learn").filter((d) => !d.level);
const pickRef = (slugs: string[]) =>
  slugs
    .map((s) => REFERENCE.find((d) => d.slug === s))
    .filter((d): d is (typeof REFERENCE)[number] => Boolean(d))
    .map((d) => ({ label: d.label, href: d.href }));

export const REFERENCE_GROUPS = [
  {
    title: "Language Core",
    description: "Program structure, syntax, branching, loops, switch/case patterns, and built-in functions.",
    slugs: ["syntax", "control-flow", "builtins"],
  },
  {
    title: "UI & Design",
    description: "All 27 tags, logical tags, design properties, themes, motion, icons, and interactive events.",
    slugs: ["nodes", "properties", "events", "colors", "motion", "icons"],
  },
  {
    title: "Quin OS & Tooling",
    description: "Live desktop values, filesystem helpers, and command-line tools.",
    slugs: ["desktop", "files", "cli"],
  },
] as const;

export const SIDEBAR_NAV: NavSection[] = [
  {
    title: "Start",
    collapsible: false,
    items: [
      { label: "Overview", href: "/" },
      { label: "Knowledge Panel", href: "/knowledge", badge: "MD" },
      { label: "Playground", href: "/playground" },
      { label: "Algorithm lab", href: "/logic-lab", badge: String(LAB_COUNT) },
      { label: "What is new", href: "/releases" },
    ],
  },
  {
    title: "Reference · Core",
    collapsible: true,
    items: [{ label: "Overview", href: "/reference" }, ...pickRef(["syntax", "control-flow", "builtins"])],
  },
  {
    title: "Reference · UI & Design",
    collapsible: true,
    items: pickRef(["nodes", "properties", "events", "colors", "motion", "icons"]),
  },
  {
    title: "Reference · Quin OS",
    collapsible: true,
    items: pickRef(["desktop", "files", "cli"]),
  },
  {
    title: "Learn .qid",
    collapsible: true,
    items: [
      { label: "All lessons", href: "/learn" },
      ...LESSONS.map((d) => ({ label: d.label, href: d.href })),
      ...more.map((d) => ({ label: d.label, href: d.href })),
    ],
  },
  {
    title: "Quinland",
    collapsible: true,
    items: QUINLAND.map((d) => ({ label: d.label, href: d.href })),
  },
];

export const TOP_NAV = [
  { label: "Learn", href: "/learn" },
  { label: "Reference", href: "/reference" },
  { label: "Knowledge", href: "/knowledge" },
  { label: "Playground", href: "/playground" },
  { label: "Lab", href: "/logic-lab" },
  { label: "Quinland", href: "/quinland" },
] as const;
