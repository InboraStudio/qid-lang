export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "https://qid-lang.vercel.app");

export const SITE = {
  name: "QID",
  fullName: "QID — Quin Interface Design Language",
  extension: ".qid",
  tagline: "Write clean declarative UI. Compile straight to native C99.",
  description:
    "Official documentation, interactive curriculum, live playground, and language reference for QID (.qid) — the declarative programming and UI design language built by Inbora Studio for Quin OS and QuinLand.",
  author: "Inbora Studio",
  creator: "Dr Chamyoung (Alok)",
  repoUrl: "https://github.com/InboraStudio/qid-lang",
  orgUrl: "https://github.com/InboraStudio",
  email: "alokads06@gmail.com",
  compiler: "qidc",
  runtime: "libqid.a",
  version: "v5",
} as const;

export interface NavSection {
  title: string;
  items: {
    label: string;
    href: string;
    badge?: string;
    short?: string;
  }[];
}

export const SIDEBAR_NAV: NavSection[] = [
  {
    title: "Getting Started",
    items: [
      { label: "Overview", href: "/" },
      { label: "Curriculum Map", href: "/learn" },
      { label: "Workflow Pipeline", href: "/workflow", badge: "Live" },
    ],
  },
  {
    title: "Learn QID",
    items: [
      { label: "1. First Window & Styles", href: "/learn/easy-basics", badge: "Easy" },
      { label: "2. Design System & Layout", href: "/learn/design-and-layout", badge: "Medium" },
      { label: "3. State & Components", href: "/learn/state-and-components", badge: "Medium+" },
      { label: "4. Widgets & Motion", href: "/learn/widgets-and-motion", badge: "Hard" },
      { label: "5. Declarative 3D", href: "/learn/declarative-3d", badge: "Hard+" },
      { label: "6. OS Shell & C FFI", href: "/learn/os-shell-and-ffi", badge: "Expert" },
    ],
  },
  {
    title: "Tools",
    items: [
      { label: "Interactive Playground", href: "/playground", badge: "Try" },
      { label: "Language Reference", href: "/reference" },
    ],
  },
];

export const TOP_NAV = [
  { label: "Learn", href: "/learn" },
  { label: "Playground", href: "/playground" },
  { label: "Workflow", href: "/workflow" },
  { label: "Reference", href: "/reference" },
] as const;
