import type { MetadataRoute } from "next";
import { guides } from "@/data/guides";
import { site } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, changeFrequency: "monthly", priority: 1 },
    ...guides.map((g) => ({ url: `${site.url}/guides/${g.slug}`, changeFrequency: "monthly" as const, priority: 0.8 })),
  ];
}
