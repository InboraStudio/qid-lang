# QID (.qid) — Official Documentation & Interactive Site

Official documentation, interactive Easy-to-Expert curriculum, live playground, compiler workflow preview, and full language reference for **QID (Quin Interface Design Language)** by **Inbora Studio**.

## Stack
- **Next.js 15** (App Router, static SSG) + **React 18** + **TypeScript**
- **Tailwind CSS v3** with obsidian Notion-style dark mode (default) and warm-paper light mode
- **Radix UI / shadcn-pattern** accessible components
- Built-in **SEO, AEO & GEO**: per-route metadata, dynamic Open Graph image, `sitemap.xml`, `robots.txt`, JSON-LD (`Organization`, `WebSite`, `ComputerLanguage`, `TechArticle`, `HowTo`, `FAQPage`, `BreadcrumbList`), `/llms.txt`, and `/llms-full.txt`

## Local Development
```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Easy Content Editing
Everything on the site is data-driven under `src/content/`:
- `src/content/site.ts` — site identity, URLs, sidebar & top navigation
- `src/content/stages.ts` — all 6 curriculum stages (Easy → Expert)
- `src/content/examples.ts` — Playground `.qid` source files & emitted C99 snippets
- `src/content/reference.ts` — style properties, colors, theme tokens, 23 nodes, 29 icons, 3D primitives, motion curves, built-ins, CLI
- `src/content/workflow.ts` — interactive compiler & runtime pipeline steps
- `src/content/faq.ts` — FAQ accordion & `FAQPage` JSON-LD

Push any change to `main` and Vercel rebuilds & deploys automatically.

## Build Check
```bash
npm run lint
npx tsc --noEmit
npm run build
```
