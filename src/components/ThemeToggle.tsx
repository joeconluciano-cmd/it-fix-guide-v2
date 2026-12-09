"use client";

import { useId } from "react";
import { useTheme } from "./ThemeProvider";
import { dict, type Lang } from "@/data/i18n";

/** One SVG that morphs sun ⇄ moon with CSS transitions (see globals.css). */
export function ThemeToggle({ lang }: { lang: Lang }) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";
  const maskId = useId();
  const label = isDark ? dict[lang].toDay : dict[lang].toNight;

  return (
    <button
      type="button"
      onClick={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        toggleTheme({ x: r.left + r.width / 2, y: r.top + r.height / 2 });
      }}
      aria-label={label}
      title={label}
      className="grid size-11 cursor-pointer place-items-center rounded-full text-fg transition-colors hover:bg-fg/10"
    >
      <svg viewBox="0 0 24 24" className="size-6 overflow-visible" aria-hidden="true">
        <mask id={maskId}>
          <rect width="24" height="24" fill="white" />
          <circle className="toggle-shadow" cx="17" cy="7" r="9" fill="black" />
        </mask>
        <circle className="toggle-core" cx="12" cy="12" r="9" fill="currentColor" mask={`url(#${maskId})`} />
        <g className="toggle-rays" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          {Array.from({ length: 8 }, (_, i) => {
            const a = (i * Math.PI) / 4;
            return (
              <line
                key={i}
                x1={12 + Math.cos(a) * 8}
                y1={12 + Math.sin(a) * 8}
                x2={12 + Math.cos(a) * 10.5}
                y2={12 + Math.sin(a) * 10.5}
              />
            );
          })}
        </g>
      </svg>
    </button>
  );
}
