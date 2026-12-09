"use client";

import dynamic from "next/dynamic";
import { MessageCircle, X } from "lucide-react";
import { useCallback, useRef, useState } from "react";
import { dict, type Lang } from "@/data/i18n";

// The chat window downloads only when first needed, so pages stay fast.
const ChatPanel = dynamic(() => import("./ChatPanel"), { ssr: false });

/** Floating chat bubble (bottom-right). */
export function ChatWidget({ lang }: { lang: Lang }) {
  const [open, setOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const t = dict[lang].chat;

  const show = useCallback(() => {
    setLoaded(true);
    setOpen(true);
  }, []);
  const close = useCallback(() => {
    setOpen(false);
    buttonRef.current?.focus();
  }, []);

  return (
    <div className="no-print">
      {loaded && <ChatPanel lang={lang} open={open} onClose={close} />}
      <button
        ref={buttonRef}
        type="button"
        onClick={() => (open ? close() : show())}
        onPointerEnter={() => void import("./ChatPanel")}
        onFocus={() => void import("./ChatPanel")}
        aria-label={open ? t.close : t.open}
        title={open ? t.close : t.open}
        aria-expanded={open}
        aria-controls={open ? "chat-panel" : undefined}
        className="fixed right-3 bottom-5 z-50 grid size-14 cursor-pointer place-items-center rounded-full bg-primary text-on-primary shadow-[0_12px_32px_-8px_var(--glow)] transition-transform hover:-translate-y-0.5 sm:right-5"
      >
        {open ? <X className="size-6" aria-hidden="true" /> : <MessageCircle className="size-6" aria-hidden="true" />}
      </button>
    </div>
  );
}
