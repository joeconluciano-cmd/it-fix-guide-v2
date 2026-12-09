import { guides } from "@/data/guides";
import { guideMetadata } from "@/lib/meta";
import { GuideView } from "@/views/GuideView";

export const dynamicParams = false;
export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: PageProps<"/tl/guides/[slug]">) {
  return guideMetadata("tl", (await params).slug);
}

export default async function GuidePageTl({ params }: PageProps<"/tl/guides/[slug]">) {
  return <GuideView lang="tl" slug={(await params).slug} />;
}
