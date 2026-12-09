import { getLocalizedGuide, guides } from "@/data/guides";
import { dict, type Lang } from "@/data/i18n";
import { site } from "@/data/site";
import { ogCard } from "./ogCard";

export function homeOg(lang: Lang) {
  const t = dict[lang];
  return ogCard({ eyebrow: site.name, title: t.heading, footer: t.ogHome(guides.length, site.author) });
}

export function guideOg(lang: Lang, slug: string) {
  const t = dict[lang];
  const guide = getLocalizedGuide(lang, slug);
  return ogCard({
    eyebrow: `${site.name} · ${guide ? t.categories[guide.category] : "Guide"}`,
    title: guide?.title ?? t.heading,
    footer: guide ? t.ogGuide(guide.steps.length) : t.lead,
  });
}
