"use client";

import { Printer } from "lucide-react";
import { dict, type Lang } from "@/data/i18n";

export function PrintButton({ lang }: { lang: Lang }) {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="no-print flex cursor-pointer items-center gap-1.5 rounded-full border border-line px-3.5 py-1.5 text-sm font-medium transition-colors hover:bg-fg/10"
    >
      <Printer className="size-4" aria-hidden="true" />
      {dict[lang].print}
    </button>
  );
}
