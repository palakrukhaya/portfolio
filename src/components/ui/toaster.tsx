"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const EVENT = "palak:toast";

interface ToastDetail {
  id: number;
  title: string;
  body?: string;
  icon?: string;
}

let nextId = 1;

/** Fire a gentle toast from anywhere on the client. */
export function toast(title: string, opts: { body?: string; icon?: string } = {}): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent<ToastDetail>(EVENT, { detail: { id: nextId++, title, ...opts } }),
  );
}

export function Toaster() {
  const [toasts, setToasts] = useState<ToastDetail[]>([]);
  const timers = useRef(new Map<number, ReturnType<typeof setTimeout>>());

  useEffect(() => {
    const map = timers.current;
    const onToast = (e: Event) => {
      const detail = (e as CustomEvent<ToastDetail>).detail;
      setToasts((t) => [...t.slice(-2), detail]);
      map.set(
        detail.id,
        setTimeout(() => {
          setToasts((t) => t.filter((x) => x.id !== detail.id));
          map.delete(detail.id);
        }, 4200),
      );
    };
    window.addEventListener(EVENT, onToast);
    return () => {
      window.removeEventListener(EVENT, onToast);
      map.forEach(clearTimeout);
      map.clear();
    };
  }, []);

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed inset-x-0 bottom-5 z-[90] flex flex-col items-center gap-2 px-4"
    >
      <AnimatePresence initial={false}>
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            layout
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 300, damping: 26 }}
            className="paper pointer-events-auto flex w-full max-w-sm items-start gap-3 rounded-2xl px-4 py-3"
            role="status"
          >
            {t.icon ? (
              <span aria-hidden className="text-xl leading-none">
                {t.icon}
              </span>
            ) : null}
            <div>
              <p className="font-serif text-[15px] font-medium leading-snug">{t.title}</p>
              {t.body ? <p className="mt-0.5 text-sm text-muted-foreground">{t.body}</p> : null}
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
