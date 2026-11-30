import type { ReactNode } from "react";
import type { SectionId } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { Bloom } from "./bloom";
import { Reveal } from "./reveal";

interface ChapterProps {
  id: SectionId;
  number: number;
  title: string;
  /** Part of the title set in italic dusty rose. */
  emphasis?: string;
  /** Handwritten margin note under the title. */
  note?: string;
  petal?: string;
  className?: string;
  children: ReactNode;
}

/** One "chapter" of the journal: margin number on the left, content in a calm column. */
export function Chapter({
  id,
  number,
  title,
  emphasis,
  note,
  petal = "#c6a6a0",
  className,
  children,
}: ChapterProps) {
  const [before, after] = emphasis ? title.split(emphasis) : [title, ""];
  const label = `ch. ${String(number).padStart(2, "0")}`;

  return (
    <section id={id} aria-labelledby={`${id}-title`} className={cn("relative mx-auto w-full max-w-4xl px-4 sm:px-6", className)}>
      {/* Divider between chapters */}
      <div aria-hidden className="flex items-center gap-4 py-14 sm:py-20">
        <span className="h-px flex-1 bg-gradient-to-r from-transparent via-border to-border" />
        <Bloom size={16} petal={petal} />
        <span className="h-px flex-1 bg-gradient-to-l from-transparent via-border to-border" />
      </div>

      <div className="grid gap-4 lg:grid-cols-[7rem_1fr] lg:gap-10">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="flex items-center gap-2 font-mono text-xs tracking-wide text-muted-foreground lg:flex-col lg:items-start lg:gap-3">
            <span>{label}</span>
            <span aria-hidden className="hidden h-16 w-px bg-border lg:block" />
          </p>
        </div>

        <div className="min-w-0">
          <Reveal>
            <h2 id={`${id}-title`} className="text-3xl font-light leading-tight tracking-tight text-balance sm:text-[2.4rem]">
              {before}
              {emphasis ? <em className="font-normal italic text-rose">{emphasis}</em> : null}
              {after}
            </h2>
            {note ? (
              <p className="mt-3 max-w-xl font-hand text-xl leading-snug text-muted-foreground sm:text-[1.4rem]">
                {note}
              </p>
            ) : null}
          </Reveal>
          <div className="mt-10">{children}</div>
        </div>
      </div>
    </section>
  );
}
