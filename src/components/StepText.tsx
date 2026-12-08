import { CopyButton } from "./CopyButton";

/** Renders a step; `backticked` parts become code with a Copy button. */
export function StepText({ text }: { text: string }) {
  const parts = text.split(/`([^`]+)`/);
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <span key={i} className="mx-0.5 inline-flex items-center gap-1 align-middle">
            <code className="rounded-md border border-line bg-surface-strong px-2 py-0.5 font-mono text-[0.9em]">
              {part}
            </code>
            <CopyButton value={part} />
          </span>
        ) : (
          part
        ),
      )}
    </>
  );
}
