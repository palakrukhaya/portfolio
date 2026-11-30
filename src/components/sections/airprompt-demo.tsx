"use client";

import {
  AnimatePresence,
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
} from "framer-motion";
import { Minus, Pause, Play, Plus } from "lucide-react";
import { useRef, useState } from "react";

const SCRIPT = [
  "Hey everyone, welcome back! 👋",
  "Today we're building something from zero.",
  "No more forgetting your lines…",
  "…because your phone is the remote.",
  "Every edit is saved on a timeline.",
  "Scroll speed? Totally up to you.",
  "Ready? Let's go live. 🎬",
] as const;

const SPEEDS = [0, 18, 32, 50] as const; // px per second (index 0 unused)

/** Tiny, interactive teleprompter mock: phone remote drives the "screen". */
export function AirPromptDemo() {
  const reduce = useReducedMotion();
  const [playing, setPlaying] = useState(!reduce);
  const [speed, setSpeed] = useState(2);
  const [ping, setPing] = useState(0);
  const y = useMotionValue(0);
  const trackRef = useRef<HTMLDivElement>(null);

  useAnimationFrame((_, delta) => {
    if (!playing || !trackRef.current) return;
    const half = trackRef.current.scrollHeight / 2;
    let next = y.get() - (SPEEDS[speed] * delta) / 1000;
    if (-next >= half) next += half;
    y.set(next);
  });

  const send = (fn: () => void) => {
    fn();
    setPing((p) => p + 1);
  };

  return (
    <div className="relative pb-24 sm:pb-10 sm:pr-24">
      {/* Screen */}
      <div className="overflow-hidden rounded-2xl bg-pine text-paper shadow-soft ring-1 ring-black/10">
        <div className="flex items-center gap-2 border-b border-paper/10 px-4 py-2.5">
          <span className="size-2.5 rounded-full bg-dusty" />
          <span className="size-2.5 rounded-full bg-candle" />
          <span className="size-2.5 rounded-full bg-leaf" />
          <span className="ml-2 font-mono text-xs text-paper/55">airprompt — studio</span>
          <span className="ml-auto inline-flex items-center gap-1.5 rounded-full bg-dusty/90 px-2 py-0.5 font-mono text-[10px] uppercase text-pine">
            <span className="size-1.5 rounded-full bg-pine" /> {playing ? "live" : "paused"}
          </span>
        </div>
        <div className="relative h-56 overflow-hidden sm:h-64">
          <motion.div ref={trackRef} style={{ y }} className="px-6 pt-24 text-center">
            {[0, 1].map((copy) => (
              <div key={copy} aria-hidden={copy === 1 || undefined}>
                {SCRIPT.map((line) => (
                  <p key={line} className="py-3 font-serif text-xl font-light leading-snug sm:text-2xl">
                    {line}
                  </p>
                ))}
              </div>
            ))}
          </motion.div>
          {/* Reading guide + fades */}
          <div aria-hidden className="pointer-events-none absolute inset-x-0 top-1/2 h-12 -translate-y-1/2 border-y border-candle/40 bg-candle/[0.07]" />
          <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-pine to-transparent" />
          <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-pine to-transparent" />
        </div>
      </div>

      {/* Phone remote */}
      <motion.div
        initial={{ rotate: 8 }}
        whileHover={{ rotate: 0, y: -4 }}
        className="paper absolute -bottom-2 right-2 w-40 rounded-[1.6rem] p-3 sm:-bottom-6 sm:right-0"
      >
        <div className="mx-auto mb-2 h-1.5 w-10 rounded-full bg-border" />
        <p className="text-center font-mono text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
          📱 remote
        </p>
        <div className="mt-2 flex items-center justify-between gap-1.5">
          <button
            type="button"
            aria-label="Slower"
            disabled={speed <= 1}
            onClick={() => send(() => setSpeed((s) => Math.max(1, s - 1)))}
            className="inline-flex size-9 items-center justify-center rounded-full bg-sage-soft text-foreground transition-transform active:scale-90 disabled:opacity-40"
          >
            <Minus className="size-4" aria-hidden />
          </button>
          <button
            type="button"
            aria-label={playing ? "Pause teleprompter" : "Play teleprompter"}
            onClick={() => send(() => setPlaying((p) => !p))}
            className="inline-flex size-12 items-center justify-center rounded-full bg-primary text-on-primary transition-transform active:scale-90"
          >
            {playing ? <Pause className="size-5" aria-hidden /> : <Play className="size-5" aria-hidden />}
          </button>
          <button
            type="button"
            aria-label="Faster"
            disabled={speed >= SPEEDS.length - 1}
            onClick={() => send(() => setSpeed((s) => Math.min(SPEEDS.length - 1, s + 1)))}
            className="inline-flex size-9 items-center justify-center rounded-full bg-rose-soft text-foreground transition-transform active:scale-90 disabled:opacity-40"
          >
            <Plus className="size-4" aria-hidden />
          </button>
        </div>
        <p className="mt-2 text-center font-mono text-[10px] text-muted-foreground">speed {speed}x</p>
      </motion.div>

      {/* Sync ping */}
      <AnimatePresence>
        {ping > 0 ? (
          <motion.span
            key={ping}
            initial={{ opacity: 0, y: 10, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="paper absolute bottom-6 left-2 rounded-full px-3 py-1 font-mono text-[11px] sm:-bottom-4 sm:left-4"
            role="status"
          >
            ⚡ synced via WebSocket
          </motion.span>
        ) : null}
      </AnimatePresence>

      <p className="absolute -bottom-1 right-44 hidden rotate-[-3deg] font-hand text-lg text-muted-foreground md:block">
        go on, press the remote →
      </p>
    </div>
  );
}
