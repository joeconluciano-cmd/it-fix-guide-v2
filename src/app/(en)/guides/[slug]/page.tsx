import { guides } from "@/data/guides";
import { guideMetadata } from "@/lib/meta";
import { GuideView } from "@/views/GuideView";

// Every guide page is built ahead of time; unknown slugs return 404.
export const dynamicParams = false;
export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: PageProps<"/guides/[slug]">) {
  return guideMetadata("en", (await params).slug);
}

export default async function GuidePage({ params }: PageProps<"/guides/[slug]">) {
  return <GuideView lang="en" slug={(await params).slug} />;
}
