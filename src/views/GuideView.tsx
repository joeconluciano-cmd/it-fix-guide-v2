import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, LifeBuoy } from "lucide-react";
import { localizeGuides } from "@/data/guides";
import { dict, localePath, type Lang } from "@/data/i18n";
import { categoryIcon } from "@/components/categoryIcons";
import { StepChecklist } from "@/components/StepChecklist";
import { FixPrompt } from "@/components/FixPrompt";
import { PrintButton } from "@/components/PrintButton";
import { NoBreakHyphens } from "@/components/NoBreakHyphens";

export function GuideView({ lang, slug }: { lang: Lang; slug: string }) {
  const t = dict[lang];
  const guides = localizeGuides(lang);
  const guide = guides.find((g) => g.slug === slug);
  if (!guide) notFound();

  const href = (s: string) => localePath(lang, `/guides/${s}`);
  const Icon = categoryIcon[guide.category];
  const categoryName = t.categories[guide.category];
  const index = guides.indexOf(guide);
  const prev = guides[index - 1];
  const next = guides[index + 1];
  const related = guides.filter((g) => g.category === guide.category && g.slug !== guide.slug);
  const escalateId = "ask-it";

  // Structured data so search engines can show the steps directly.
  const howTo = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    inLanguage: lang,
    name: guide.title,
    description: t.describe(guide.title, guide.steps.length),
    step: guide.steps.map((s, i) => ({ "@type": "HowToStep", position: i + 1, text: s.replace(/`/g, "") })),
  };

  return (
    <article className="mx-auto max-w-3xl px-4 pt-10 sm:px-6 sm:pt-14">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howTo) }} />

      <div className="no-print flex items-center justify-between gap-3">
        <Link
          href={`${localePath(lang, "/")}#guides`}
          className="flex items-center gap-1.5 rounded-full px-2 py-1 text-sm font-medium text-muted hover:bg-fg/10 hover:text-fg"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          {t.allGuides}
        </Link>
        <PrintButton lang={lang} />
      </div>

      <header className="mt-8">
        <p className="rise flex items-center gap-2 text-sm font-semibold tracking-wider text-gold uppercase">
          <Icon className="size-4" aria-hidden="true" />
          {categoryName}
        </p>
        <h1
          className="rise mt-3 text-4xl font-bold tracking-tight text-balance sm:text-5xl"
          style={{ "--d": "60ms" } as React.CSSProperties}
        >
          <NoBreakHyphens text={guide.title} />
        </h1>
        <p className="rise mt-4 text-muted" style={{ "--d": "120ms" } as React.CSSProperties}>
          {t.intro}
        </p>
      </header>

      <section aria-labelledby="steps-heading" className="mt-8">
        <h2 id="steps-heading" className="sr-only">
          {t.stepsHeading}
        </h2>
        <StepChecklist steps={guide.steps} lang={lang} />
      </section>

      <div className="mt-8">
        <FixPrompt escalateId={escalateId} lang={lang} />
      </div>

      <section
        id={escalateId}
        tabIndex={-1}
        aria-labelledby="escalate-heading"
        className="mt-4 scroll-mt-24 rounded-2xl border border-gold/50 bg-surface-strong p-5 outline-none sm:p-6"
      >
        <h2 id="escalate-heading" className="flex items-center gap-2 font-semibold text-gold">
          <LifeBuoy className="size-5" aria-hidden="true" />
          {t.escalateLabel}
        </h2>
        <p className="mt-2 leading-relaxed">{guide.escalate}</p>
      </section>

      <p className="mt-6 text-sm text-muted">{t.disclaimer}</p>

      {related.length > 0 && (
        <section aria-labelledby="related-heading" className="no-print mt-12">
          <h2 id="related-heading" className="text-sm font-semibold tracking-wider text-muted uppercase">
            {t.more(categoryName)}
          </h2>
          <ul className="mt-3 grid gap-3 sm:grid-cols-2">
            {related.map((g) => (
              <li key={g.slug}>
                <Link
                  href={href(g.slug)}
                  className="glass flex h-full items-center justify-between gap-3 rounded-2xl p-4 font-medium transition hover:-translate-y-0.5"
                >
                  {g.title}
                  <ArrowRight className="size-4 shrink-0 text-link" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <nav aria-label={t.prevNextLabel} className="no-print mt-10 grid gap-3 sm:grid-cols-2">
        {prev ? (
          <Link href={href(prev.slug)} className="glass rounded-2xl p-4 transition hover:-translate-y-0.5">
            <span className="flex items-center gap-1 text-sm text-muted">
              <ArrowLeft className="size-4" aria-hidden="true" /> {t.previous}
            </span>
            <span className="mt-1 block font-medium">{prev.title}</span>
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link href={href(next.slug)} className="glass rounded-2xl p-4 text-right transition hover:-translate-y-0.5">
            <span className="flex items-center justify-end gap-1 text-sm text-muted">
              {t.next} <ArrowRight className="size-4" aria-hidden="true" />
            </span>
            <span className="mt-1 block font-medium">{next.title}</span>
          </Link>
        )}
      </nav>
    </article>
  );
}
