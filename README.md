# IT Fix Guide v2

**Live:** https://it-fix-guide-v2.vercel.app

Simple step-by-step fixes for common IT problems (Wi-Fi, printers, passwords, email, slow PCs, hardware, software), plus **when to ask IT for help**. Written from real IT support work.

This is the coded version of my original [IT Troubleshooting Guide](https://joeconluciano-cmd.github.io/it-fix-guide/), rebuilt with the same design language as my [portfolio](https://joeluciano.vercel.app).

![Home, night theme](docs/screenshots/home-dark.png)

## Features

- **English and Tagalog**: every page has a Tagalog version under `/tl` (for example `/tl/guides/printer-offline`), with a language switch in the navbar. Tagalog search also understands English words.
- **AI assistant** (chat bubble, bottom-right): describe the problem in English or Tagalog and it gives the first steps, when to ask IT, and a link to the right guide. It answers only from these guides. Uses the Google Gemini free tier.
- **Instant search** with highlighted matches. Press <kbd>/</kbd> to jump to search and <kbd>Esc</kbd> to clear it.
- **Category filters** with live counts.
- **A page for every guide** (`/guides/<slug>`), each with its own title, description, social preview image and HowTo structured data for search engines.
- **Checklist steps** with progress and reset, plus a one-click **Copy** button for commands like `ipconfig /flushdns`.
- **"Did this fix it?"**: answering "No" points you to the "Ask IT for help if" card.
- **Print-friendly**: the Print button gives a clean black-on-white checklist.
- **Day and night themes** with a sun/moon toggle, glass cards and a CSS-only sky (no canvas, no heavy JavaScript).
- Accessible: keyboard friendly, visible focus, skip link, reduced-motion support, WCAG AA contrast.
- **Lighthouse:** 97 / 100 / 100 / 100 on mobile and 100 on all four on desktop.

| Guide page (day) | Mobile |
| --- | --- |
| ![Guide page](docs/screenshots/guide-light.png) | ![Mobile](docs/screenshots/mobile-guide.png) |

## Tech stack

Next.js (App Router, fully static), TypeScript, Tailwind CSS v4, lucide-react.

## Edit the guides

All content lives in two files:

- `src/data/guides.ts`: the guides. Copy an entry to add a new one. Wrap commands in `backticks` to get a Copy button.
- `src/data/guides.tl.ts`: the Tagalog translation of each guide (same number of steps; the build stops if they don't match).
- `src/data/i18n.ts`: the interface text (heading, buttons, labels) in English and Tagalog.
- `src/data/site.ts`: the site name and links.

The home page, guide pages, sitemap, preview images and `/guides.json` (a list of all guides that the chatbot on my portfolio reads) update automatically.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Deploy

1. On [vercel.com](https://vercel.com), choose **Add New → Project** and import this repository.
2. Keep the default settings and click **Deploy**.

For the chat assistant, add a free Gemini API key from [Google AI Studio](https://aistudio.google.com/apikey): Project → Settings → Environment Variables → `GEMINI_API_KEY`. Without it, everything else works and the chat politely says it isn't set up. To test locally, put `GEMINI_API_KEY=your-key` in a `.env.local` file (git-ignored, never commit it).

The site reads its own Vercel URL for links and the sitemap. To use a custom domain, set `NEXT_PUBLIC_SITE_URL` (for example `https://example.com`).

---

These steps are general guidance. Always follow your own organization's IT policy first.
