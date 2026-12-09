import type { ReactNode } from "react";
import { dict, type Lang } from "@/data/i18n";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { ChatWidget } from "./chat/ChatWidget";

/** Header, main and footer for one language; `lang` marks the Tagalog section for screen readers and search engines. */
export function SiteShell({ lang, children }: { lang: Lang; children: ReactNode }) {
  return (
    <div lang={dict[lang].htmlLang}>
      <a
        href="#main"
        className="no-print glass fixed top-3 left-3 z-[60] -translate-y-24 rounded-full px-4 py-2 font-medium focus:translate-y-0"
      >
        {dict[lang].skip}
      </a>
      <Header lang={lang} />
      <main id="main">{children}</main>
      <Footer lang={lang} />
      <ChatWidget lang={lang} />
    </div>
  );
}
