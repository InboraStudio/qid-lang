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
    "Documentation for .qid, the language for programs and desktops on Quin OS, and for Quinland, the desktop that is written in it. With lessons, a reference and a playground that runs the real engine.",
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
  items: { label: string; href: string; badge?: string }[];
}

const more = docsIn("learn").filter((d) => !d.level);

export const SIDEBAR_NAV: NavSection[] = [
  { title: "Start", items: [{ label: "Overview", href: "/" }, { label: "Playground", href: "/playground" }, { label: "Algorithm lab", href: "/logic-lab", badge: String(LAB_COUNT) }, { label: "What is new", href: "/releases" }] },
  { title: "Learn .qid", items: [{ label: "All lessons", href: "/learn" }, ...LESSONS.map((d) => ({ label: d.label, href: d.href })), ...more.map((d) => ({ label: d.label, href: d.href }))] },
  { title: "Quinland", items: QUINLAND.map((d) => ({ label: d.label, href: d.href })) },
  { title: "Reference", items: REFERENCE.map((d) => ({ label: d.label, href: d.href })) },
];

export const TOP_NAV = [
  { label: "Learn", href: "/learn" },
  { label: "Quinland", href: "/quinland" },
  { label: "Reference", href: "/reference" },
  { label: "Playground", href: "/playground" },
  { label: "Lab", href: "/logic-lab" },
] as const;
