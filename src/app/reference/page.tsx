import type { Metadata } from "next";
import { ReferenceView } from "@/components/reference-view";
import { SITE_URL } from "@/content/site";
import { JsonLd } from "@/components/json-ld";

export const metadata: Metadata = {
  title: "Language Reference",
  description:
    "Complete searchable reference for QID (.qid): style properties, 23 node kinds, 32 named colors, live theme tokens, 29 vector icons, 8 3D primitives, motion curves, built-ins, and qidc CLI.",
  alternates: { canonical: "/reference" },
};

export default async function ReferencePage({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string; q?: string }>;
}) {
  const sp = await searchParams;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: "QID (.qid) Language Reference",
    description: metadata.description,
    url: `${SITE_URL}/reference`,
  };

  return (
    <div className="mx-auto max-w-6xl px-6 py-10 lg:px-10">
      <JsonLd data={jsonLd} />
      <header className="mb-8 space-y-2">
        <div className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
          Reference
        </div>
        <h1 className="text-3xl font-semibold tracking-tight">
          QID Language Reference
        </h1>
        <p className="max-w-2xl text-sm text-muted-foreground">
          Verified directly against <code className="font-mono text-xs text-foreground">tools/qidc/qidc.c</code> and{" "}
          <code className="font-mono text-xs text-foreground">userspace/libqid/qid_runtime.h</code>. Click any color swatch or icon to copy it.
        </p>
      </header>
      <ReferenceView initialTab={sp?.tab || "props"} initialQuery={sp?.q || ""} />
    </div>
  );
}
