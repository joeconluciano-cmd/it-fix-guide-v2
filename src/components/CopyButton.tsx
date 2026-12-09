"use client";

import { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";
import { dict, type Lang } from "@/data/i18n";

export function CopyButton({ value, lang }: { value: string; lang: Lang }) {
  const t = dict[lang];
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const t = window.setTimeout(() => setCopied(false), 1600);
    return () => window.clearTimeout(t);
  }, [copied]);

  return (
    <button
      type="button"
      onClick={async (e) => {
        e.preventDefault(); // don't toggle the step checkbox
        e.stopPropagation();
        try {
          await navigator.clipboard.writeText(value);
          setCopied(true);
        } catch {
          /* clipboard blocked: the command is still visible to copy by hand */
        }
      }}
      aria-label={copied ? t.copied : t.copyCommand(value)}
      title={copied ? t.copied : t.copy}
      className="no-print grid size-7 cursor-pointer place-items-center rounded-md text-muted transition-colors hover:bg-fg/10 hover:text-fg"
    >
      {copied ? <Check className="size-4 text-ok" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
      <span className="sr-only" aria-live="polite">
        {copied ? t.copiedAnnounce : ""}
      </span>
    </button>
  );
}
