import type { MetadataRoute } from "next";
import { guides } from "@/data/guides";
import { localePath } from "@/data/i18n";
import { site } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const entry = (path: string, priority: number): MetadataRoute.Sitemap[number] => ({
    url: `${site.url}${localePath("en", path)}`,
    changeFrequency: "monthly",
    priority,
    alternates: {
      languages: { en: `${site.url}${localePath("en", path)}`, tl: `${site.url}${localePath("tl", path)}` },
    },
  });
  const paths = [{ path: "/", p: 1 }, ...guides.map((g) => ({ path: `/guides/${g.slug}`, p: 0.8 }))];
  return paths.flatMap(({ path, p }) => [entry(path, p), { ...entry(path, p), url: `${site.url}${localePath("tl", path)}` }]);
}
