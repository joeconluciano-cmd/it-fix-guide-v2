/**
 * Interface text in English and Tagalog. Guide content itself lives in
 * guides.ts (English) and guides.tl.ts (Tagalog).
 */
import type { Category } from "./guides";

export const langs = ["en", "tl"] as const;
export type Lang = (typeof langs)[number];

/** "/guides/x" → "/tl/guides/x" for Tagalog; English stays at the root. */
export function localePath(lang: Lang, path: string) {
  if (lang === "en") return path;
  return path === "/" ? "/tl" : `/tl${path}`;
}

/** The same page in the other language. */
export function switchPath(pathname: string): { lang: Lang; href: string } {
  if (pathname === "/tl" || pathname.startsWith("/tl/")) {
    return { lang: "en", href: pathname.slice(3) || "/" };
  }
  return { lang: "tl", href: localePath("tl", pathname) };
}

export const dict = {
  en: {
    htmlLang: "en",
    langName: "English",
    switchTo: "Tagalog",
    switchLabel: "Basahin sa Tagalog",
    title: "IT Fix Guide | Fix common IT problems yourself",
    description:
      "Simple step-by-step fixes for Wi-Fi, printers, passwords, email, slow PCs and more, plus when to ask IT for help. Written from real IT support work.",
    heading: "Fix common IT problems yourself.",
    lead: "Search the problem, follow the steps, and know when to ask IT for help. Written from real IT support work.",
    disclaimer: "These steps are general guidance. Always follow your own organization's IT policy first.",
    searchPlaceholder: "Search: wifi, printer, password, spill…",
    searchLabel: "Search guides",
    clearSearch: "Clear search",
    emptyState: "No guide matches that yet. Try a shorter word, or contact your IT team.",
    showAll: "Show all guides",
    filterLabel: "Filter by category",
    all: "All",
    found: (n: number) => `${n} ${n === 1 ? "guide" : "guides"} found`,
    badge: (n: number) => `${n} guides · free · no sign-up`,
    stepsToTry: (n: number) => `${n} steps to try`,
    openGuide: "Open guide",
    allGuides: "All guides",
    escalateLabel: "Ask IT for help if:",
    intro: "Try these steps in order. Tick each one off as you go.",
    stepsHeading: "Steps",
    step: "Step",
    progressLabel: "Steps done",
    done: "done",
    reset: "Reset",
    fixQuestion: "Did this fix it?",
    yes: "Yes",
    no: "No, still broken",
    yesMessage: "Great, glad it's fixed! 🎉",
    noMessage: "Sorry it's still not working. Here's when to ask IT for help.",
    print: "Print",
    more: (c: string) => `More ${c} guides`,
    previous: "Previous",
    next: "Next",
    prevNextLabel: "Previous and next guide",
    madeBy: "Made by",
    source: "Source",
    skip: "Skip to content",
    copy: "Copy",
    copied: "Copied",
    copyCommand: (v: string) => `Copy command: ${v}`,
    copiedAnnounce: "Copied to clipboard",
    toDay: "Switch to day theme",
    toNight: "Switch to night theme",
    describe: (title: string, n: number) => `${title}? Try these ${n} simple steps, and see when to ask IT for help.`,
    ogHome: (n: number, author: string) => `${n} step-by-step guides · by ${author}`,
    ogGuide: (n: number) => `${n} steps to try, and when to ask IT for help`,
    chat: {
      title: "Ask IT Fix Guide",
      subtitle: "AI assistant, answers from these guides",
      open: "Ask the assistant",
      close: "Close chat",
      greeting:
        "Hi! Tell me what's wrong with your device, and I'll point you to the right steps. Puwede ring mag-Tagalog.",
      suggestions: ["My printer shows offline", "Wi-Fi connected but no internet", "I spilled coffee on my laptop"],
      placeholder: "Describe the problem…",
      inputLabel: "Your question",
      send: "Send question",
      you: "You: ",
      assistant: "Assistant: ",
      typing: "Assistant is typing",
      limit: "That's the question limit for this visit. Please use the search above.",
      failed: "Something went wrong. Please try again.",
      offline: "You seem to be offline. Check your connection and try again.",
      privacy: "Powered by Google Gemini. Don't share passwords or personal information.",
    },
    categories: {
      Network: "Network",
      Printer: "Printer",
      Account: "Account",
      Email: "Email",
      "Slow PC": "Slow PC",
      Hardware: "Hardware",
      Software: "Software",
    } satisfies Record<Category, string>,
  },
  tl: {
    htmlLang: "tl",
    langName: "Tagalog",
    switchTo: "English",
    switchLabel: "Read in English",
    title: "IT Fix Guide | Ayusin ang mga karaniwang problema sa IT",
    description:
      "Simpleng step-by-step na solusyon para sa Wi-Fi, printer, password, email, mabagal na PC at iba pa, at kung kailan dapat humingi ng tulong sa IT. Mula sa totoong karanasan sa IT support.",
    heading: "Ikaw na ang mag-ayos ng mga karaniwang problema sa IT.",
    lead: "Hanapin ang problema, sundan ang mga hakbang, at alamin kung kailan dapat humingi ng tulong sa IT. Mula sa totoong karanasan sa IT support.",
    disclaimer:
      "Pangkalahatang gabay lamang ang mga hakbang na ito. Laging sundin muna ang IT policy ng inyong organisasyon.",
    searchPlaceholder: "Hanapin: wifi, printer, password, natapunan…",
    searchLabel: "Maghanap ng guide",
    clearSearch: "Burahin ang hinahanap",
    emptyState: "Wala pang guide para diyan. Sumubok ng mas maikling salita, o kontakin ang IT team ninyo.",
    showAll: "Ipakita lahat ng guide",
    filterLabel: "Salain ayon sa kategorya",
    all: "Lahat",
    found: (n: number) => `${n} guide ang nakita`,
    badge: (n: number) => `${n} guide · libre · walang sign-up`,
    stepsToTry: (n: number) => `${n} hakbang na susubukan`,
    openGuide: "Buksan ang guide",
    allGuides: "Lahat ng guide",
    escalateLabel: "Humingi ng tulong sa IT kung:",
    intro: "Sundan ang mga hakbang nang sunod-sunod. I-tsek ang bawat isa habang ginagawa mo.",
    stepsHeading: "Mga hakbang",
    step: "Hakbang",
    progressLabel: "Mga natapos na hakbang",
    done: "tapos",
    reset: "I-reset",
    fixQuestion: "Naayos ba?",
    yes: "Oo",
    no: "Hindi pa rin",
    yesMessage: "Ayos, buti naayos na! 🎉",
    noMessage: "Pasensya, hindi pa rin gumagana. Heto kung kailan dapat humingi ng tulong sa IT.",
    print: "I-print",
    more: (c: string) => `Iba pang ${c} guide`,
    previous: "Nakaraan",
    next: "Susunod",
    prevNextLabel: "Nakaraan at susunod na guide",
    madeBy: "Gawa ni",
    source: "Source",
    skip: "Lumaktaw sa nilalaman",
    copy: "Kopyahin",
    copied: "Nakopya",
    copyCommand: (v: string) => `Kopyahin ang command: ${v}`,
    copiedAnnounce: "Nakopya sa clipboard",
    toDay: "Lumipat sa day theme",
    toNight: "Lumipat sa night theme",
    describe: (title: string, n: number) =>
      `${title}? Subukan ang ${n} simpleng hakbang na ito, at alamin kung kailan hihingi ng tulong sa IT.`,
    ogHome: (n: number, author: string) => `${n} step-by-step na guide · gawa ni ${author}`,
    ogGuide: (n: number) => `${n} hakbang na susubukan, at kung kailan hihingi ng tulong sa IT`,
    chat: {
      title: "Magtanong sa IT Fix Guide",
      subtitle: "AI assistant, sumasagot mula sa mga guide",
      open: "Magtanong sa assistant",
      close: "Isara ang chat",
      greeting:
        "Hi! Sabihin mo kung ano ang problema ng device mo, at ituturo ko ang tamang mga hakbang. English is fine too.",
      suggestions: ["Offline ang printer ko", "May Wi-Fi pero walang internet", "Natapunan ng kape ang laptop ko"],
      placeholder: "Ilarawan ang problema…",
      inputLabel: "Ang tanong mo",
      send: "Ipadala ang tanong",
      you: "Ikaw: ",
      assistant: "Assistant: ",
      typing: "Nagta-type ang assistant",
      limit: "Naabot mo na ang limit ng tanong ngayong pagbisita. Gamitin muna ang search sa itaas.",
      failed: "May nagkaproblema. Pakisubukan ulit.",
      offline: "Mukhang offline ka. Tingnan ang koneksyon mo at subukan ulit.",
      privacy: "Gumagamit ng Google Gemini. Huwag ibigay ang password o personal na impormasyon.",
    },
    categories: {
      Network: "Network",
      Printer: "Printer",
      Account: "Account",
      Email: "Email",
      "Slow PC": "Mabagal na PC",
      Hardware: "Hardware",
      Software: "Software",
    } satisfies Record<Category, string>,
  },
} as const;

export type Dict = (typeof dict)[Lang];
