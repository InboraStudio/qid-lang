import type { Metadata } from "next";
import { PlaygroundView } from "@/components/playground-view";
import { SITE_URL } from "@/content/site";
import { JsonLd } from "@/components/json-ld";

export const metadata: Metadata = {
  title: "Interactive Playground",
  description:
    "Explore real .qid source files side by side with interactive live output and emitted AOT C99 code — from Hello Hybrid to declarative 3D scenes and QuinLand status bars.",
  alternates: { canonical: "/playground" },
};

export default async function PlaygroundPage({
  searchParams,
}: {
  searchParams: Promise<{ demo?: string }>;
}) {
  const sp = await searchParams;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "QID Interactive Playground",
    applicationCategory: "DeveloperApplication",
    operatingSystem: "Any",
    url: `${SITE_URL}/playground`,
  };

  return (
    <div className="mx-auto max-w-6xl px-6 py-10 lg:px-10">
      <JsonLd data={jsonLd} />
      <header className="mb-8 space-y-2">
        <div className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
          Playground
        </div>
        <h1 className="text-3xl font-semibold tracking-tight">
          Interactive QID Demos
        </h1>
        <p className="max-w-2xl text-sm text-muted-foreground">
          Switch across real examples from the QID repository, inspect both `.qid` source and emitted C99, copy or download starter files, and interact with every live preview.
        </p>
      </header>
      <PlaygroundView initialDemo={sp?.demo} />
    </div>
  );
}
