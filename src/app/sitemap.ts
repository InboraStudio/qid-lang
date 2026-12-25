import type { MetadataRoute } from "next";
import { SITE_URL } from "@/content/site";
import { DOC_INDEX } from "@/content/docs-index.gen";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return ["/", "/learn", "/knowledge", "/playground", "/logic-lab", "/releases", ...DOC_INDEX.map((d) => d.href)].map((p) => ({
    url: `${SITE_URL}${p}`, lastModified: now, changeFrequency: "weekly", priority: p === "/" ? 1 : 0.8,
  }));
}
