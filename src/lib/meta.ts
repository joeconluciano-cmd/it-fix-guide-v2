import type { Metadata } from "next";
import { getLocalizedGuide } from "@/data/guides";
import { dict, localePath, type Lang } from "@/data/i18n";

/** canonical + hreflang links so Google shows the right language. */
export function alternates(lang: Lang, path: string): Metadata["alternates"] {
  return {
    canonical: localePath(lang, path),
    languages: { en: localePath("en", path), tl: localePath("tl", path), "x-default": localePath("en", path) },
  };
}

export function homeMetadata(lang: Lang): Metadata {
  const t = dict[lang];
  return {
    title: { absolute: t.title },
    description: t.description,
    alternates: alternates(lang, "/"),
    openGraph: {
      type: "website",
      url: localePath(lang, "/"),
      title: t.title,
      description: t.description,
      locale: lang === "tl" ? "tl_PH" : "en_PH",
    },
    twitter: { card: "summary_large_image", title: t.title, description: t.description },
  };
}

export function guideMetadata(lang: Lang, slug: string): Metadata {
  const guide = getLocalizedGuide(lang, slug);
  if (!guide) return {};
  const description = dict[lang].describe(guide.title, guide.steps.length);
  const path = `/guides/${slug}`;
  return {
    title: guide.title,
    description,
    alternates: alternates(lang, path),
    openGraph: {
      type: "article",
      url: localePath(lang, path),
      title: guide.title,
      description,
      locale: lang === "tl" ? "tl_PH" : "en_PH",
    },
    twitter: { card: "summary_large_image", title: guide.title, description },
  };
}
