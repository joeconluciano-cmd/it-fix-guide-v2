/**
 * Site-wide settings. Interface text lives in i18n.ts.
 *
 * The URL is picked up automatically on Vercel (VERCEL_PROJECT_PRODUCTION_URL),
 * so links, the sitemap and social previews use the real domain without a code change.
 */
const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const site = {
  url: process.env.NEXT_PUBLIC_SITE_URL ?? (vercelUrl ? `https://${vercelUrl}` : "http://localhost:3000"),
  name: "IT Fix Guide",
  author: "Joe Luciano",
  authorUrl: "https://joeluciano.vercel.app",
  github: "https://github.com/joeconluciano-cmd/it-fix-guide-v2",
} as const;
