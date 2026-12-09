"use client";

import { useState } from "react";
import { Check, RotateCcw } from "lucide-react";
import { StepText } from "./StepText";
import { dict, type Lang } from "@/data/i18n";

/** Numbered steps the visitor can tick off as they go. */
export function StepChecklist({ steps, lang }: { steps: string[]; lang: Lang }) {
  const t = dict[lang];
  const [done, setDone] = useState<boolean[]>(() => steps.map(() => false));
  const count = done.filter(Boolean).length;
  const pct = Math.round((count / steps.length) * 100);

  return (
    <div>
      <div className="no-print mb-4 flex items-center gap-3">
        <div
          className="h-2 flex-1 overflow-hidden rounded-full bg-fg/10"
          role="progressbar"
          aria-label={t.progressLabel}
          aria-valuemin={0}
          aria-valuemax={steps.length}
          aria-valuenow={count}
        >
          <div className="h-full rounded-full bg-glow transition-[width] duration-500" style={{ width: `${pct}%` }} />
        </div>
        <span className="text-sm text-muted tabular-nums">
          {count}/{steps.length} {t.done}
        </span>
        {count > 0 && (
          <button
            type="button"
            onClick={() => setDone(steps.map(() => false))}
            className="flex cursor-pointer items-center gap-1 rounded-full px-2 py-1 text-sm text-muted hover:bg-fg/10 hover:text-fg"
          >
            <RotateCcw className="size-3.5" aria-hidden="true" />
            {t.reset}
          </button>
        )}
      </div>

      <ol className="space-y-3">
        {steps.map((step, i) => {
          const checked = done[i];
          return (
            <li key={i}>
              <label
                className={`glass flex cursor-pointer gap-4 rounded-2xl p-4 transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-link sm:p-5 ${
                  checked ? "opacity-70" : ""
                }`}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => setDone((d) => d.map((v, j) => (j === i ? !v : v)))}
                  className="peer sr-only"
                />
                <span
                  aria-hidden="true"
                  className={`grid size-8 shrink-0 place-items-center rounded-full border-2 text-sm font-semibold transition-colors ${
                    checked ? "border-ok bg-ok text-on-primary" : "border-line text-fg"
                  }`}
                >
                  {checked ? <Check className="size-4" strokeWidth={3} /> : i + 1}
                </span>
                <span className={`pt-1 leading-relaxed ${checked ? "line-through decoration-muted/60" : ""}`}>
                  <span className="sr-only">
                    {t.step} {i + 1}:{" "}
                  </span>
                  <StepText text={step} lang={lang} />
                </span>
              </label>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
