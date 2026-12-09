import Link from "next/link";
import { Wrench } from "lucide-react";
import { site } from "@/data/site";
import { dict, localePath, type Lang } from "@/data/i18n";
import { ThemeToggle } from "./ThemeToggle";
import { LangSwitch } from "./LangSwitch";

export function Header({ lang }: { lang: Lang }) {
  return (
    <header className="no-print sticky top-0 z-40 px-4 pt-3 sm:px-6">
      <nav
        aria-label="Main"
        className="glass mx-auto flex max-w-5xl items-center justify-between rounded-full py-1.5 pr-1.5 pl-4 shadow-lg shadow-black/5"
      >
        <Link href={localePath(lang, "/")} className="flex items-center gap-2 rounded-full font-semibold tracking-tight">
          <span className="grid size-8 place-items-center rounded-full bg-primary text-on-primary">
            <Wrench className="size-4" aria-hidden="true" />
          </span>
          {site.name}
        </Link>
        <div className="flex items-center gap-1">
          <Link
            href={`${localePath(lang, "/")}#guides`}
            className="hidden rounded-full px-4 py-2 text-sm font-medium text-muted transition-colors hover:bg-fg/10 hover:text-fg sm:block"
          >
            {dict[lang].allGuides}
          </Link>
          <LangSwitch lang={lang} />
          <ThemeToggle lang={lang} />
        </div>
      </nav>
    </header>
  );
}
