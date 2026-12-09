"use client";

import { Send, Sparkles, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { Fragment, useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { dict, type Lang } from "@/data/i18n";

type Message = { role: "user" | "assistant"; text: string; error?: boolean };

const MAX_CHARS = 500;
const MAX_QUESTIONS = 20; // per page visit

/** Turns URLs in a reply into links; links to this site open in the same tab. */
function linkify(text: string): ReactNode {
  return text.split(/(https?:\/\/[^\s)]+)/g).map((part, i) => {
    if (!/^https?:\/\//.test(part)) return <Fragment key={i}>{part}</Fragment>;
    const clean = part.replace(/[.,]$/, "");
    const trail = part.slice(clean.length);
    let href = clean;
    let label = clean;
    let internal = false;
    try {
      const u = new URL(clean);
      if (u.host === window.location.host || u.pathname.startsWith("/guides/") || u.pathname.startsWith("/tl/guides/")) {
        href = u.pathname; // show a short, readable link and stay on this site
        label = u.pathname;
        internal = true;
      }
    } catch {
      /* keep as-is */
    }
    return (
      <Fragment key={i}>
        <a
          href={href}
          {...(internal ? {} : { target: "_blank", rel: "noopener noreferrer" })}
          className="font-semibold break-all underline underline-offset-2"
        >
          {label}
        </a>
        {trail}
      </Fragment>
    );
  });
}

export default function ChatPanel({ lang, open, onClose }: { lang: Lang; open: boolean; onClose: () => void }) {
  const t = dict[lang].chat;
  const pathname = usePathname();
  const [messages, setMessages] = useState<Message[]>([{ role: "assistant", text: t.greeting }]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const asked = messages.filter((msg) => msg.role === "user").length;

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);
  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, loading]);

  async function send(text: string) {
    const question = text.trim().slice(0, MAX_CHARS);
    if (!question || loading) return;
    if (asked >= MAX_QUESTIONS) {
      setMessages((prev) => [...prev, { role: "assistant", text: t.limit, error: true }]);
      return;
    }
    const history = [...messages.filter((msg) => !msg.error), { role: "user" as const, text: question }];
    setMessages((prev) => [...prev, { role: "user", text: question }]);
    setInput("");
    setLoading(true);
    // Tell the server which guide the visitor is reading (if any).
    const slug = pathname.match(/\/guides\/([^/]+)/)?.[1];
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history.slice(1), lang, slug }),
      });
      const data = (await res.json().catch(() => ({}))) as { reply?: string; error?: string };
      setMessages((prev) => [
        ...prev,
        data.reply
          ? { role: "assistant", text: data.reply }
          : { role: "assistant", text: data.error ?? t.failed, error: true },
      ]);
    } catch {
      setMessages((prev) => [...prev, { role: "assistant", text: t.offline, error: true }]);
    } finally {
      setLoading(false);
      inputRef.current?.focus();
    }
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    void send(input);
  }

  if (!open) return null;

  return (
    <div
      id="chat-panel"
      role="dialog"
      aria-label={t.title}
      onKeyDown={(e) => e.key === "Escape" && onClose()}
      className="chat-pop fixed border border-line right-3 bottom-24 z-50 flex h-[min(34rem,calc(100dvh-8rem))] w-[calc(100vw-1.5rem)] flex-col overflow-hidden rounded-3xl shadow-2xl sm:right-5 sm:w-96"
    >
      <div className="flex items-center gap-3 border-b border-line px-5 py-4">
        <span className="grid size-9 shrink-0 place-items-center rounded-full bg-primary text-on-primary">
          <Sparkles className="size-4" aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="leading-tight font-bold">{t.title}</p>
          <p className="truncate text-xs text-muted">{t.subtitle}</p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label={t.close}
          className="grid size-9 cursor-pointer place-items-center rounded-full hover:bg-fg/10"
        >
          <X className="size-5" aria-hidden="true" />
        </button>
      </div>

      <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4" aria-live="polite">
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
            <p
              className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-[0.95rem] leading-relaxed whitespace-pre-wrap ${
                msg.role === "user"
                  ? "rounded-br-md bg-primary text-on-primary"
                  : msg.error
                    ? "rounded-bl-md border border-gold bg-surface text-fg"
                    : "rounded-bl-md bg-fg/[0.08] text-fg"
              }`}
            >
              <span className="sr-only">{msg.role === "user" ? t.you : t.assistant}</span>
              {msg.role === "assistant" ? linkify(msg.text) : msg.text}
            </p>
          </div>
        ))}

        {loading && (
          <div className="flex justify-start" role="status" aria-label={t.typing}>
            <span className="flex gap-1 rounded-2xl rounded-bl-md bg-fg/[0.08] px-4 py-3.5" aria-hidden="true">
              <span className="size-1.5 animate-bounce rounded-full bg-fg/60 [animation-delay:-0.3s]" />
              <span className="size-1.5 animate-bounce rounded-full bg-fg/60 [animation-delay:-0.15s]" />
              <span className="size-1.5 animate-bounce rounded-full bg-fg/60" />
            </span>
          </div>
        )}

        {asked === 0 && (
          <div className="flex flex-wrap gap-2 pt-1">
            {t.suggestions.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => void send(q)}
                className="cursor-pointer rounded-full border border-line bg-surface px-3 py-1.5 text-left text-sm font-medium transition-colors hover:border-glow"
              >
                {q}
              </button>
            ))}
          </div>
        )}
      </div>

      <form onSubmit={onSubmit} className="border-t border-line p-3">
        <div className="flex items-center gap-2">
          <label htmlFor="chat-input" className="sr-only">
            {t.inputLabel}
          </label>
          <input
            id="chat-input"
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            maxLength={MAX_CHARS}
            autoComplete="off"
            placeholder={t.placeholder}
            className="min-h-11 flex-1 rounded-full border border-line bg-surface px-4 text-[0.95rem] text-fg placeholder:text-muted focus:border-glow focus:outline-none"
          />
          <button
            type="submit"
            disabled={!input.trim() || loading}
            aria-label={t.send}
            className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full bg-primary text-on-primary transition-opacity disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Send className="size-4" aria-hidden="true" />
          </button>
        </div>
        <p className="mt-2 px-1 text-[0.7rem] leading-snug text-muted">{t.privacy}</p>
      </form>
    </div>
  );
}
