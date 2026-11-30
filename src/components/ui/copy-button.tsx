"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, Copy } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

async function writeClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Fallback for insecure contexts / older browsers.
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(ta);
      return ok;
    } catch {
      return false;
    }
  }
}

/** Deterministic burst directions (no Math.random → no hydration concerns). */
const BURST = [
  { e: "🌸", x: -26, y: -30 },
  { e: "🌿", x: 24, y: -34 },
  { e: "✿", x: -34, y: 6 },
  { e: "🍃", x: 32, y: 4 },
  { e: "🌷", x: 0, y: -44 },
] as const;

export function CopyButton({
  value,
  label,
  className,
}: {
  value: string;
  label: string;
  className?: string;
}) {
  const [state, setState] = useState<"idle" | "copied" | "error">("idle");
  const [burstKey, setBurstKey] = useState(0);
  const reduce = useReducedMotion();
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  const onCopy = async () => {
    const ok = await writeClipboard(value);
    setState(ok ? "copied" : "error");
    if (ok) setBurstKey((k) => k + 1);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setState("idle"), 1800);
  };

  return (
    <div className={cn("relative", className)}>
      <button
        type="button"
        onClick={onCopy}
        aria-label={`Copy ${label}`}
        title={`Copy ${label}`}
        className={cn(
          "inline-flex size-9 items-center justify-center rounded-full border transition-colors",
          state === "copied"
            ? "border-sage bg-sage-soft text-foreground"
            : "border-border bg-card text-muted-foreground hover:border-rose hover:text-rose",
        )}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={state === "copied" ? "check" : "copy"}
            initial={{ opacity: 0, scale: 0.4, rotate: -45 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, scale: 0.4, rotate: 45 }}
            transition={{ duration: 0.18 }}
          >
            {state === "copied" ? (
              <Check className="size-4" aria-hidden />
            ) : (
              <Copy className="size-3.5" aria-hidden />
            )}
          </motion.span>
        </AnimatePresence>
      </button>

      {/* Emoji confetti burst */}
      {!reduce && burstKey > 0 ? (
        <span key={burstKey} aria-hidden className="pointer-events-none absolute left-1/2 top-1/2">
          {BURST.map((b, i) => (
            <motion.span
              key={i}
              className="absolute -translate-x-1/2 -translate-y-1/2 text-sm"
              initial={{ x: 0, y: 0, opacity: 1, scale: 0.5 }}
              animate={{ x: b.x, y: b.y, opacity: 0, scale: 1.2 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
            >
              {b.e}
            </motion.span>
          ))}
        </span>
      ) : null}

      <AnimatePresence>
        {state !== "idle" ? (
          <motion.span
            initial={{ opacity: 0, y: 6, rotate: -3 }}
            animate={{ opacity: 1, y: 0, rotate: -3 }}
            exit={{ opacity: 0, y: 6 }}
            className="paper pointer-events-none absolute -top-10 right-0 whitespace-nowrap rounded-full px-2.5 py-0.5 font-hand text-lg leading-tight"
          >
            {state === "copied" ? "Copied!" : "hmm, that didn't copy"}
          </motion.span>
        ) : null}
      </AnimatePresence>
      <span className="sr-only" role="status" aria-live="polite">
        {state === "copied" ? `${label} copied to clipboard` : ""}
        {state === "error" ? `Could not copy ${label}` : ""}
      </span>
    </div>
  );
}
