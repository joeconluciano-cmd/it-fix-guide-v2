"use client";

import { useState } from "react";
import { ThumbsDown, ThumbsUp } from "lucide-react";

/** "Did this fix it?" — "No" points the visitor to the escalation card. */
export function FixPrompt({ escalateId }: { escalateId: string }) {
  const [answer, setAnswer] = useState<"yes" | "no" | null>(null);

  const onNo = () => {
    setAnswer("no");
    const el = document.getElementById(escalateId);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "center" });
    el.classList.remove("attention");
    void el.offsetWidth; // restart the animation
    el.classList.add("attention");
    el.focus({ preventScroll: true });
  };

  return (
    <div className="no-print glass flex flex-col items-start gap-3 rounded-2xl p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
      <p className="font-medium" aria-live="polite">
        {answer === "yes"
          ? "Great, glad it's fixed! 🎉"
          : answer === "no"
            ? "Sorry it's still not working. Here's when to ask IT for help."
            : "Did this fix it?"}
      </p>
      {answer === null && (
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setAnswer("yes")}
            className="flex cursor-pointer items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-sm font-medium text-on-primary"
          >
            <ThumbsUp className="size-4" aria-hidden="true" /> Yes
          </button>
          <button
            type="button"
            onClick={onNo}
            className="flex cursor-pointer items-center gap-1.5 rounded-full border border-line px-4 py-2 text-sm font-medium hover:bg-fg/10"
          >
            <ThumbsDown className="size-4" aria-hidden="true" /> No, still broken
          </button>
        </div>
      )}
    </div>
  );
}
