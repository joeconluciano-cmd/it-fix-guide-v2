import { guides, localizeGuides } from "@/data/guides";
import { dict, localePath } from "@/data/i18n";
import { site } from "@/data/site";

/**
 * Machine-readable list of every guide in both languages. The chatbot on
 * joeluciano.vercel.app reads this, so it can point visitors to the right page.
 * Built once at deploy time (static).
 */
export const dynamic = "force-static";

export function GET() {
  const tl = localizeGuides("tl");
  return Response.json({
    site: site.url,
    disclaimer: { en: dict.en.disclaimer, tl: dict.tl.disclaimer },
    guides: guides.map((g, i) => ({
      slug: g.slug,
      category: g.category,
      en: {
        title: g.title,
        url: `${site.url}${localePath("en", `/guides/${g.slug}`)}`,
        steps: g.steps,
        escalate: g.escalate,
      },
      tl: {
        title: tl[i].title,
        url: `${site.url}${localePath("tl", `/guides/${g.slug}`)}`,
        steps: tl[i].steps,
        escalate: tl[i].escalate,
      },
    })),
  });
}
