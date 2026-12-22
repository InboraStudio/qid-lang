import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LEARNING_STAGES } from "@/content/stages";
import { SITE, SITE_URL } from "@/content/site";
import { StageView } from "@/components/stage-view";
import { JsonLd } from "@/components/json-ld";

export function generateStaticParams() {
  return LEARNING_STAGES.map((s) => ({ stage: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ stage: string }>;
}): Promise<Metadata> {
  const { stage: slug } = await params;
  const stage = LEARNING_STAGES.find((s) => s.slug === slug);
  if (!stage) return {};
  return {
    title: `Stage ${stage.number}: ${stage.title}`,
    description: stage.description,
    alternates: { canonical: `/learn/${stage.slug}` },
    openGraph: {
      title: `Stage ${stage.number}: ${stage.title} — ${SITE.name}`,
      description: stage.description,
      url: `${SITE_URL}/learn/${stage.slug}`,
    },
  };
}

export default async function StagePage({
  params,
}: {
  params: Promise<{ stage: string }>;
}) {
  const { stage: slug } = await params;
  const idx = LEARNING_STAGES.findIndex((s) => s.slug === slug);
  if (idx === -1) notFound();

  const stage = LEARNING_STAGES[idx];
  const prev = idx > 0 ? LEARNING_STAGES[idx - 1] : undefined;
  const next = idx < LEARNING_STAGES.length - 1 ? LEARNING_STAGES[idx + 1] : undefined;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TechArticle",
        headline: stage.title,
        description: stage.description,
        proficiencyLevel: stage.level,
        url: `${SITE_URL}/learn/${stage.slug}`,
        author: { "@type": "Organization", name: SITE.author },
        publisher: { "@type": "Organization", name: SITE.author },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Learn", item: `${SITE_URL}/learn` },
          { "@type": "ListItem", position: 3, name: stage.title, item: `${SITE_URL}/learn/${stage.slug}` },
        ],
      },
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <StageView
        stage={stage}
        prev={prev ? { slug: prev.slug, title: prev.title, number: prev.number } : undefined}
        next={next ? { slug: next.slug, title: next.title, number: next.number } : undefined}
      />
    </>
  );
}
