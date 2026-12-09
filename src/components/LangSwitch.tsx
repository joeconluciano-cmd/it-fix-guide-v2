"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Languages } from "lucide-react";
import { dict, switchPath, type Lang } from "@/data/i18n";

/** Links to the same page in the other language. */
export function LangSwitch({ lang }: { lang: Lang }) {
  const pathname = usePathname();
  const target = switchPath(pathname);
  const t = dict[lang];
  return (
    <Link
      href={target.href}
      hrefLang={target.lang}
      lang={target.lang}
      aria-label={t.switchLabel}
      title={t.switchLabel}
      className="flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium text-muted transition-colors hover:bg-fg/10 hover:text-fg"
    >
      <Languages className="size-4" aria-hidden="true" />
      {target.lang === "tl" ? "TL" : "EN"}
    </Link>
  );
}
