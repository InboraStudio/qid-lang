import type { MetadataRoute } from "next";
import { SITE_URL } from "@/content/site";
import { LEARNING_STAGES } from "@/content/stages";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const base: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, lastModified: now, changeFrequency: "weekly", priority: 1.0 },
    { url: `${SITE_URL}/learn`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/playground`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/workflow`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: `${SITE_URL}/reference`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
  ];

  const stages: MetadataRoute.Sitemap = LEARNING_STAGES.map((s) => ({
    url: `${SITE_URL}/learn/${s.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  return [...base, ...stages];
}
