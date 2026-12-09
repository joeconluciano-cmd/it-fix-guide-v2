import { guides } from "@/data/guides";
import { ogSize } from "@/lib/ogCard";
import { guideOg } from "@/lib/ogImages";

export const alt = "IT Fix Guide hakbang-hakbang na solusyon";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  return guideOg("tl", (await params).slug);
}
