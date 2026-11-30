import { personality } from "@/data/portfolio";
import { Bloom } from "@/components/ui/bloom";
import { Chapter } from "@/components/ui/chapter";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

const petals = ["#9ba58d", "#c6a6a0", "#e9c496", "#8e9aa8"] as const;

export function About() {
  return (
    <Chapter
      id="about"
      number={1}
      title="Who I'm becoming"
      emphasis="becoming"
      note={personality.tagline}
    >
      <Reveal>
        <p className="font-serif text-xl font-light leading-relaxed sm:text-2xl">
          {personality.intro.split(". ")[0]}.{" "}
          <em className="italic text-rose">{personality.intro.split(". ")[1]}</em>
        </p>
        <p className="mt-4 max-w-2xl leading-[1.8] text-pretty text-muted-foreground">{personality.introDetail}</p>
        <div className="mt-6 flex flex-wrap gap-x-8 gap-y-2 font-hand text-xl text-foreground/80">
          {personality.lines.map((line) => (
            <span key={line}>“{line}”</span>
          ))}
        </div>
      </Reveal>

      <ul className="mt-12 grid gap-4 sm:grid-cols-2">
        {personality.facets.map((facet, i) => (
          <li key={facet.path}>
            <Reveal delay={i * 0.08} className="h-full">
              <article
                className={cn(
                  "paper lift group relative h-full overflow-hidden rounded-2xl p-5 sm:p-6",
                  i % 2 ? "sm:translate-y-6" : "",
                )}
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-[11px] text-muted-foreground">{facet.path}</span>
                  <span className="transition-transform duration-700 group-hover:rotate-[144deg]">
                    <Bloom size={20} petal={petals[i % petals.length]} delay={0.1 * i} />
                  </span>
                </div>
                <h3 className="mt-3 text-xl font-normal tracking-tight">
                  {facet.title}
                  {facet.aside ? (
                    <span className="ml-2 font-hand text-lg font-normal text-rose">— {facet.aside}</span>
                  ) : null}
                </h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-muted-foreground">{facet.body}</p>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {facet.tags.map((t) => (
                    <li key={t} className="rounded-full bg-muted px-2.5 py-0.5 font-mono text-[11px] text-muted-foreground">
                      #{t.replace(/\s+/g, "-")}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          </li>
        ))}
      </ul>
    </Chapter>
  );
}
