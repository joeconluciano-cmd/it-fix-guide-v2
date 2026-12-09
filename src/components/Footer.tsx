import { site } from "@/data/site";
import { dict, type Lang } from "@/data/i18n";

export function Footer({ lang }: { lang: Lang }) {
  const t = dict[lang];
  return (
    <footer className="mx-auto max-w-5xl px-4 pt-16 pb-10 text-sm text-muted sm:px-6">
      <div className="no-print flex flex-col gap-2 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {site.name}
        </p>
        <p>
          {t.madeBy}{" "}
          <a href={site.authorUrl} className="font-medium text-link underline-offset-4 hover:underline">
            {site.author}
          </a>{" "}
          ·{" "}
          <a href={site.github} className="font-medium text-link underline-offset-4 hover:underline">
            {t.source}
          </a>
        </p>
      </div>
    </footer>
  );
}
