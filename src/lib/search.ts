import type { Guide } from "@/data/guides";

/** Lower-case, strip code backticks, and fold accents so "café" matches "cafe". */
export function normalize(text: string) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/`/g, "");
}

export function queryWords(query: string) {
  return normalize(query).split(/\s+/).filter(Boolean);
}

/** Same rule as the original guide: every typed word must appear somewhere. */
export function matchesGuide(guide: Guide, words: string[]) {
  if (words.length === 0) return true;
  const haystack = normalize([guide.title, guide.keywords, guide.category, ...guide.steps, guide.escalate].join(" "));
  return words.every((w) => haystack.includes(w));
}

/**
 * When a word isn't in the title, return the first step that contains it,
 * so the card can show *why* it matched.
 */
export function matchingStep(guide: Guide, words: string[]) {
  const title = normalize(guide.title);
  const missing = words.filter((w) => !title.includes(w));
  if (missing.length === 0) return null;
  return guide.steps.find((s) => missing.some((w) => normalize(s).includes(w))) ?? null;
}
