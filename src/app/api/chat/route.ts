/**
 * POST /api/chat: the assistant's server side.
 *
 * Runs on Vercel's servers, never in the visitor's browser, so the
 * GEMINI_API_KEY environment variable stays secret.
 */
import { guides } from "@/data/guides";
import { chatPrompt } from "@/lib/chat-prompt";

const MAX_MESSAGE_CHARS = 500;
const MAX_HISTORY = 10;
const MAX_OUTPUT_TOKENS = 1024;
const RATE_LIMIT = 12; // messages per visitor...
const RATE_WINDOW_MS = 10 * 60 * 1000; // ...per 10 minutes

// "-latest" aliases follow Google's newest models; GEMINI_MODEL can force one.
const MODELS = [process.env.GEMINI_MODEL, "gemini-flash-lite-latest", "gemini-flash-latest"].filter(
  (m): m is string => Boolean(m),
);
const API_BASE = process.env.GEMINI_API_BASE ?? "https://generativelanguage.googleapis.com/v1beta";

type ChatMessage = { role: "user" | "assistant"; text: string };

// In-memory rate limit per IP: a speed bump; Google's free quota is the hard ceiling.
const hits = new Map<string, number[]>();
function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > RATE_LIMIT;
}

const errors = {
  en: {
    foreign: "This chat only works on the IT Fix Guide website.",
    setup: "The assistant isn't set up yet. Please use the search above.",
    rate: "That's a lot of questions! Please wait a few minutes and try again.",
    invalid: "Invalid request.",
    timeout: "The assistant took too long to answer. Please try again.",
    quota: "The assistant is resting (daily limit reached). Please use the search above or try again later.",
    down: "The assistant is unavailable right now. Please use the search above.",
    empty: "Sorry, I couldn't come up with an answer. Try asking another way.",
  },
  tl: {
    foreign: "Gumagana lang ang chat na ito sa IT Fix Guide website.",
    setup: "Hindi pa naka-set up ang assistant. Gamitin muna ang search sa itaas.",
    rate: "Ang dami mo nang tanong! Maghintay ng ilang minuto at subukan ulit.",
    invalid: "Hindi wastong request.",
    timeout: "Natagalan sumagot ang assistant. Pakisubukan ulit.",
    quota: "Nagpapahinga muna ang assistant (naabot na ang limit ngayong araw). Gamitin muna ang search sa itaas o subukan mamaya.",
    down: "Hindi available ang assistant ngayon. Gamitin muna ang search sa itaas.",
    empty: "Pasensya, wala akong maisagot. Subukang itanong sa ibang paraan.",
  },
};

function reply(body: { reply?: string; error?: string }, status = 200) {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

function parseBody(input: unknown) {
  if (!input || typeof input !== "object") return null;
  const { messages: raw, lang, slug } = input as { messages?: unknown; lang?: unknown; slug?: unknown };
  if (!Array.isArray(raw)) return null;
  const messages: ChatMessage[] = [];
  for (const m of raw.slice(-MAX_HISTORY)) {
    if (!m || typeof m !== "object") return null;
    const { role, text } = m as { role?: unknown; text?: unknown };
    if ((role !== "user" && role !== "assistant") || typeof text !== "string") return null;
    const trimmed = text.trim().slice(0, MAX_MESSAGE_CHARS);
    if (trimmed) messages.push({ role, text: trimmed });
  }
  if (!messages.length || messages[messages.length - 1].role !== "user") return null;
  while (messages.length && messages[0].role !== "user") messages.shift();
  return {
    messages,
    lang: lang === "tl" ? ("tl" as const) : ("en" as const),
    // Only accept real guide slugs.
    slug: typeof slug === "string" && guides.some((g) => g.slug === slug) ? slug : undefined,
  };
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return reply({ error: errors.en.invalid }, 400);
  }
  const lang = (body as { lang?: unknown })?.lang === "tl" ? "tl" : "en";
  const e = errors[lang];

  // Only accept calls from this website's own pages.
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  if (origin && host) {
    let originHost = "";
    try {
      originHost = new URL(origin).host;
    } catch {
      /* malformed Origin header */
    }
    if (originHost !== host) return reply({ error: e.foreign }, 403);
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return reply({ error: e.setup }, 503);

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) return reply({ error: e.rate }, 429);

  const parsed = parseBody(body);
  if (!parsed) return reply({ error: e.invalid }, 400);

  const payload = {
    systemInstruction: { parts: [{ text: chatPrompt({ lang: parsed.lang, slug: parsed.slug }) }] },
    contents: parsed.messages.map((m) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.text }],
    })),
    generationConfig: { maxOutputTokens: MAX_OUTPUT_TOKENS, temperature: 0.3 },
  };

  for (const model of MODELS) {
    let res: Response;
    try {
      res = await fetch(`${API_BASE}/models/${encodeURIComponent(model)}:generateContent`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(20_000),
      });
    } catch {
      return reply({ error: e.timeout }, 504);
    }
    if (res.status === 404) continue; // model renamed or retired: try the next one
    if (res.status === 429) return reply({ error: e.quota }, 429);
    if (!res.ok) {
      console.error(`Gemini error ${res.status} (${model}):`, (await res.text()).slice(0, 500));
      return reply({ error: e.down }, 502);
    }
    const data = (await res.json()) as {
      candidates?: { content?: { parts?: { text?: string; thought?: boolean }[] } }[];
    };
    const text = (data.candidates?.[0]?.content?.parts ?? [])
      .filter((p) => !p.thought && typeof p.text === "string")
      .map((p) => p.text)
      .join("")
      .trim();
    return reply({ reply: text || e.empty });
  }

  console.error("No Gemini model available. Tried:", MODELS.join(", "));
  return reply({ error: e.down }, 502);
}
