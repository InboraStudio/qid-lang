import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ReferenceSectionView } from "@/components/reference-section-view";
import { REF_SECTIONS, type RefSectionSlug } from "@/content/reference-sections";
import { SITE, SITE_URL } from "@/content/site";
import { JsonLd } from "@/components/json-ld";

export function generateStaticParams() {
  return REF_SECTIONS.map((s) => ({ section: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ section: string }>;
}): Promise<Metadata> {
  const { section } = await params;
  const meta = REF_SECTIONS.find((s) => s.slug === section);
  if (!meta) return {};
  return {
    title: `${meta.title} — Reference`,
    description: meta.desc,
    alternates: { canonical: `/reference/${meta.slug}` },
    openGraph: {
      title: `${meta.title} — ${SITE.name} Language Reference`,
      description: meta.desc,
      url: `${SITE_URL}/reference/${meta.slug}`,
    },
  };
}

export default async function ReferenceSectionPage({
  params,
  searchParams,
}: {
  params: Promise<{ section: string }>;
  searchParams: Promise<{ q?: string }>;
}) {
  const { section } = await params;
  const sp = await searchParams;
  const meta = REF_SECTIONS.find((s) => s.slug === section);
  if (!meta) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TechArticle",
        headline: `QID ${meta.title} Reference`,
        description: meta.desc,
        url: `${SITE_URL}/reference/${meta.slug}`,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Reference", item: `${SITE_URL}/reference` },
          { "@type": "ListItem", position: 3, name: meta.title, item: `${SITE_URL}/reference/${meta.slug}` },
        ],
      },
    ],
  };

  return (
    <div className="mx-auto max-w-7xl px-6 py-10 lg:px-10">
      <JsonLd data={jsonLd} />
      <ReferenceSectionView section={section as RefSectionSlug} initialQuery={sp?.q || ""} />
    </div>
  );
}
