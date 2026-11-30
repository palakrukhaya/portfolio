"use client";

import { personality } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { toast } from "./toaster";

/** "New version available" — a constant desire to improve. */
export function VersionChip({ className }: { className?: string }) {
  return (
    <button
      type="button"
      onClick={() =>
        toast("New version available", {
          icon: "✨",
          body: "Always. Installing updates… every single day.",
        })
      }
      className={cn(
        "group inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-3 py-1 font-mono text-[11px] text-muted-foreground backdrop-blur transition-colors hover:border-rose hover:text-foreground",
        className,
      )}
      title="Check for updates"
    >
      <span className="relative flex size-1.5">
        <span className="absolute inline-flex size-full animate-ping rounded-full bg-sage opacity-70" />
        <span className="relative inline-flex size-1.5 rounded-full bg-sage" />
      </span>
      {personality.status} · {personality.version}
    </button>
  );
}
