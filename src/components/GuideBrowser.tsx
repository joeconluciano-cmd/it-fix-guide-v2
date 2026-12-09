"use client";

import Link from "next/link";
import { useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, Search, X } from "lucide-react";
import { categories, localizeGuides, type Category } from "@/data/guides";
import { dict, localePath, type Lang } from "@/data/i18n";
import { matchesGuide, matchingStep, queryWords } from "@/lib/search";
import { categoryIcon } from "./categoryIcons";
import { Highlight } from "./Highlight";

export function GuideBrowser({ lang }: { lang: Lang }) {
  const t = dict[lang];
  const guides = useMemo(() => localizeGuides(lang), [lang]);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<Category | "All">("All");
  const inputRef = useRef<HTMLInputElement>(null);
  const deferred = useDeferredValue(query);
  const words = useMemo(() => queryWords(deferred), [deferred]);

  const results = useMemo(
    () => guides.filter((g) => (category === "All" || g.category === category) && matchesGuide(g, words)),
    [guides, category, words],
  );

  // "/" jumps to search from anywhere (like GitHub / YouTube).
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      const typing = t.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(t.tagName);
      if (e.key === "/" && !typing && !e.metaKey && !e.ctrlKey && !e.altKey) {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const countFor = (c: Category | "All") =>
    guides.filter((g) => (c === "All" || g.category === c) && matchesGuide(g, words)).length;

  return (
    <div id="guides" className="scroll-mt-24">
      <div className="rise mx-auto max-w-2xl" style={{ "--d": "200ms" } as React.CSSProperties}>
        <label htmlFor="search" className="sr-only">
          {t.searchLabel}
        </label>
        <div className="glass group flex items-center gap-3 rounded-2xl px-4 shadow-xl shadow-black/5 focus-within:ring-2 focus-within:ring-link">
          <Search className="size-5 shrink-0 text-muted" aria-hidden="true" />
          <input
            ref={inputRef}
            id="search"
            type="search"
            autoComplete="off"
            spellCheck={false}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Escape") setQuery("");
            }}
            placeholder={t.searchPlaceholder}
            aria-describedby="result-count"
            className="h-14 w-full bg-transparent text-lg text-fg outline-none placeholder:text-muted/80 [&::-webkit-search-cancel-button]:hidden"
          />
          {query ? (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                inputRef.current?.focus();
              }}
              aria-label={t.clearSearch}
              className="grid size-8 shrink-0 cursor-pointer place-items-center rounded-full text-muted hover:bg-fg/10 hover:text-fg"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          ) : (
            <kbd
              aria-hidden="true"
              className="hidden shrink-0 rounded-md border border-line px-2 py-0.5 font-mono text-xs text-muted sm:block"
            >
              /
            </kbd>
          )}
        </div>
      </div>

      <div
        role="group"
        aria-label={t.filterLabel}
        className="rise mx-auto mt-5 flex max-w-3xl flex-wrap justify-center gap-2"
        style={{ "--d": "280ms" } as React.CSSProperties}
      >
        {(["All", ...categories] as const).map((c) => {
          const active = category === c;
          const Icon = c === "All" ? null : categoryIcon[c];
          return (
            <button
              key={c}
              type="button"
              aria-pressed={active}
              onClick={() => setCategory(c)}
              className={`flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors ${
                active
                  ? "border-primary bg-primary text-on-primary"
                  : "glass text-fg hover:border-fg/30"
              }`}
            >
              {Icon && <Icon className="size-3.5" aria-hidden="true" />}
              {c === "All" ? t.all : t.categories[c]}
              <span className={active ? "opacity-75" : "text-muted"}>{countFor(c)}</span>
            </button>
          );
        })}
      </div>

      <p id="result-count" className="sr-only" aria-live="polite">
        {t.found(results.length)}
      </p>

      {results.length > 0 ? (
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((g) => {
            const Icon = categoryIcon[g.category];
            const step = matchingStep(g, words);
            return (
              <li key={g.slug}>
                <Link
                  href={localePath(lang, `/guides/${g.slug}`)}
                  className="glass group flex h-full flex-col rounded-3xl p-5 transition duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/10"
                >
                  <span className="flex items-center gap-2 text-xs font-semibold tracking-wider text-gold uppercase">
                    <Icon className="size-4" aria-hidden="true" />
                    {t.categories[g.category]}
                  </span>
                  <span className="mt-3 text-lg leading-snug font-semibold">
                    <Highlight text={g.title} words={words} />
                  </span>
                  {step ? (
                    <span className="mt-2 line-clamp-2 text-sm text-muted">
                      <Highlight text={step.replace(/`/g, "")} words={words} />
                    </span>
                  ) : (
                    <span className="mt-2 text-sm text-muted">{t.stepsToTry(g.steps.length)}</span>
                  )}
                  <span className="mt-auto flex items-center gap-1 pt-4 text-sm font-medium text-link">
                    {t.openGuide}
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      ) : (
        <div className="glass mx-auto mt-10 max-w-md rounded-3xl p-8 text-center">
          <p className="font-medium">{t.emptyState}</p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setCategory("All");
            }}
            className="mt-4 cursor-pointer rounded-full bg-primary px-5 py-2 text-sm font-medium text-on-primary"
          >
            {t.showAll}
          </button>
        </div>
      )}
    </div>
  );
}
