import { ShieldAlert } from "lucide-react";
import { guides } from "@/data/guides";
import { dict, type Lang } from "@/data/i18n";
import { GuideBrowser } from "@/components/GuideBrowser";

export function HomeView({ lang }: { lang: Lang }) {
  const t = dict[lang];
  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6">
      <section className="pt-16 pb-10 text-center sm:pt-24">
        <p className="rise inline-flex items-center gap-2 rounded-full border border-line px-3 py-1 text-sm text-muted">
          <span className="size-2 rounded-full bg-glow" aria-hidden="true" />
          {t.badge(guides.length)}
        </p>
        <h1
          className="rise mx-auto mt-6 max-w-4xl text-display font-bold tracking-tight text-balance"
          style={{ "--d": "60ms" } as React.CSSProperties}
        >
          {t.heading}
        </h1>
        <p
          className="rise mx-auto mt-6 max-w-xl text-lg text-pretty text-muted"
          style={{ "--d": "120ms" } as React.CSSProperties}
        >
          {t.lead}
        </p>
      </section>

      <GuideBrowser lang={lang} />

      <p className="mx-auto mt-12 flex max-w-xl items-start justify-center gap-2 text-center text-sm text-muted">
        <ShieldAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
        {t.disclaimer}
      </p>
    </div>
  );
}
