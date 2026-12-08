/**
 * Site-wide settings. Edit text here, not inside components.
 *
 * The URL is picked up automatically on Vercel (VERCEL_PROJECT_PRODUCTION_URL),
 * so links, the sitemap and social previews use the real domain without a code change.
 */
const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const site = {
  url: process.env.NEXT_PUBLIC_SITE_URL ?? (vercelUrl ? `https://${vercelUrl}` : "http://localhost:3000"),
  name: "IT Fix Guide",
  title: "IT Fix Guide | Fix common IT problems yourself",
  description:
    "Simple step-by-step fixes for Wi-Fi, printers, passwords, email, slow PCs and more, plus when to ask IT for help. Written from real IT support work.",
  author: "Joe Luciano",
  authorUrl: "https://joeluciano.vercel.app",
  github: "https://github.com/joeconluciano-cmd/it-fix-guide-v2",

  heading: "Fix common IT problems yourself.",
  lead: "Search the problem, follow the steps, and know when to ask IT for help. Written from real IT support work.",
  disclaimer: "These steps are general guidance. Always follow your own organization's IT policy first.",
  searchPlaceholder: "Search: wifi, printer, password, spill…",
  emptyState: "No guide matches that yet. Try a shorter word, or contact your IT team.",
  escalateLabel: "Ask IT for help if:",
} as const;
