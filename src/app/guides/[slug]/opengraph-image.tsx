import { getGuide, guides } from "@/data/guides";
import { site } from "@/data/site";
import { ogCard, ogSize } from "@/lib/ogCard";

export const alt = "IT Fix Guide step-by-step fix";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = getGuide(slug);
  return ogCard({
    eyebrow: `${site.name} · ${guide?.category ?? "Guide"}`,
    title: guide?.title ?? site.heading,
    footer: guide ? `${guide.steps.length} steps to try, and when to ask IT for help` : site.lead,
  });
}
