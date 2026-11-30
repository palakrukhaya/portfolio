import { ArrowRight, ArrowUpRight } from "lucide-react";
import { projects } from "@/data/portfolio";
import { buttonVariants } from "@/components/ui/button";
import { Chapter } from "@/components/ui/chapter";
import { Magnetic } from "@/components/ui/magnetic";
import { Reveal } from "@/components/ui/reveal";
import { TechTag } from "@/components/ui/tech-tag";
import { AirPromptDemo } from "./airprompt-demo";

export function Projects() {
  const [featured] = projects;

  return (
    <Chapter
      id="projects"
      number={4}
      title="What I'm building"
      emphasis="building"
      note="Designed, built and shipped solo — with AI as my pair-programmer."
      petal="#c6a6a0"
    >
      {featured ? (
        <Reveal>
          <article className="paper overflow-hidden rounded-3xl">
            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2 rounded-full bg-sage-soft px-3 py-1 font-mono text-[11px] text-foreground">
                  <span className="relative flex size-1.5">
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-sage opacity-70" />
                    <span className="relative inline-flex size-1.5 rounded-full bg-sage" />
                  </span>
                  {featured.badge}
                </span>
                <time className="font-mono text-[11px] text-muted-foreground">{featured.period}</time>
              </div>

              <h3 className="mt-5 text-3xl font-light tracking-tight">
                {featured.name}
                <span className="ml-3 font-hand text-2xl font-normal text-rose">{featured.tagline}</span>
              </h3>

              <ol className="mt-6 space-y-3">
                {featured.highlights.map((h, i) => (
                  <li key={h} className="flex gap-4 text-[14.5px] leading-[1.75] text-pretty text-muted-foreground">
                    <span aria-hidden className="mt-0.5 font-serif text-sm italic text-rose">
                      0{i + 1}
                    </span>
                    <span>{h}</span>
                  </li>
                ))}
              </ol>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <ul className="flex flex-wrap gap-1.5" aria-label="Tech stack">
                  {featured.stack.map((t) => (
                    <li key={t}>
                      <TechTag>{t}</TechTag>
                    </li>
                  ))}
                </ul>
                {featured.liveUrl ? (
                  <Magnetic strength={0.2}>
                    <a href={featured.liveUrl} target="_blank" rel="noopener noreferrer" className={buttonVariants()}>
                      {featured.liveLabel ?? "Live"}
                      <ArrowUpRight aria-hidden />
                    </a>
                  </Magnetic>
                ) : null}
              </div>
            </div>

            <div className="border-t border-border bg-muted/60 px-4 py-8 sm:px-8">
              <AirPromptDemo />
            </div>
          </article>
        </Reveal>
      ) : null}

      <Reveal delay={0.1}>
        <a
          href="#contact"
          className="group mt-6 flex flex-col items-start justify-between gap-4 rounded-3xl border border-dashed border-border p-6 transition-colors hover:border-rose hover:bg-rose-soft/40 sm:flex-row sm:items-center"
        >
          <div>
            <p className="font-serif text-xl font-light">
              Your 0-to-1 idea could be the <em className="italic text-rose">next chapter</em>.
            </p>
            <p className="mt-1 font-hand text-xl text-muted-foreground">got something in your head? let&apos;s build it.</p>
          </div>
          <span className={buttonVariants({ variant: "outline", size: "sm" })}>
            Let&apos;s talk
            <ArrowRight className="transition-transform group-hover:translate-x-0.5" aria-hidden />
          </span>
        </a>
      </Reveal>
    </Chapter>
  );
}
