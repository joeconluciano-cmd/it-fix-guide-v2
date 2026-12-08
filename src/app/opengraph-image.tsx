import { guides } from "@/data/guides";
import { site } from "@/data/site";
import { ogCard, ogSize } from "@/lib/ogCard";

export const alt = site.title;
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogCard({
    eyebrow: site.name,
    title: site.heading,
    footer: `${guides.length} step-by-step guides · by ${site.author}`,
  });
}
