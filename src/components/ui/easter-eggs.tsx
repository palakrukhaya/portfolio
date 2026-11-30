"use client";

import { AnimatePresence, motion } from "framer-motion";
import { WifiOff } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "./toaster";

function isEditable(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  return (
    target.isContentEditable ||
    target.tagName === "INPUT" ||
    target.tagName === "TEXTAREA" ||
    target.tagName === "SELECT"
  );
}

/**
 * Hidden little details:
 * - Ctrl/⌘ + Z  → wishing some decisions had an undo
 * - Going offline → "Offline mode" (sometimes I need to escape everything too)
 */
export function EasterEggs() {
  const [offline, setOffline] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!(e.ctrlKey || e.metaKey) || e.key.toLowerCase() !== "z" || e.shiftKey) return;
      if (isEditable(e.target)) return; // never hijack real undo in form fields
      toast("Ctrl + Z", {
        icon: "↩️",
        body: "If only some decisions came with an undo button.",
      });
    };
    const onOffline = () => setOffline(true);
    const onOnline = () => {
      setOffline(false);
      toast("Back online", { icon: "🌿", body: "Escape over. Back to building." });
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("offline", onOffline);
    window.addEventListener("online", onOnline);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("offline", onOffline);
      window.removeEventListener("online", onOnline);
    };
  }, []);

  return (
    <AnimatePresence>
      {offline ? (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          role="status"
          className="paper fixed left-1/2 top-24 z-[90] flex -translate-x-1/2 items-center gap-3 rounded-full px-5 py-2.5 text-sm"
        >
          <WifiOff className="size-4 text-rose" aria-hidden />
          <span>
            <span className="font-serif font-medium">Offline mode.</span>{" "}
            <span className="text-muted-foreground">Sometimes I need to escape everything too.</span>
          </span>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
