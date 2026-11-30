"use client";

import { Bookmark, BookmarkCheck } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { toast } from "./toaster";

/** "Save for later" — for dreams not quite ready to be pursued yet. */
export function SaveForLater({ className }: { className?: string }) {
  const [saved, setSaved] = useState(false);
  return (
    <button
      type="button"
      aria-pressed={saved}
      onClick={() => {
        const next = !saved;
        setSaved(next);
        toast(next ? "Saved for later" : "Unsaved", {
          icon: next ? "🔖" : "🍃",
          body: next
            ? "Right next to all the dreams I'm not quite ready for yet."
            : "Okay — maybe it's time to go after it now.",
        });
      }}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground",
        saved && "text-rose",
        className,
      )}
    >
      {saved ? <BookmarkCheck className="size-4" aria-hidden /> : <Bookmark className="size-4" aria-hidden />}
      {saved ? "Saved for later" : "Save for later"}
    </button>
  );
}
