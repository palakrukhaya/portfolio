import { MapPin } from "lucide-react";
import { education } from "@/data/portfolio";
import { Chapter } from "@/components/ui/chapter";
import { Reveal } from "@/components/ui/reveal";

export function Education() {
  return (
    <Chapter id="education" number={5} title="Where it started" emphasis="started" petal="#9ba58d">
      <Reveal>
        <div className="paper ruled relative overflow-hidden rounded-2xl p-6 sm:p-8">
          <span aria-hidden className="absolute inset-y-0 left-10 w-px bg-dusty/40" />
          <div className="flex flex-col gap-6 pl-8 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="text-2xl font-light tracking-tight">{education.degree}</h3>
              <p className="mt-1 text-pretty text-[15px] text-muted-foreground">{education.institution}</p>
              <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[11px] text-muted-foreground">
                <span>{education.period}</span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="size-3" aria-hidden />
                  {education.location}
                </span>
              </p>
            </div>
            <div className="flex size-24 shrink-0 -rotate-6 flex-col items-center justify-center rounded-full border-2 border-dashed border-rose text-rose transition-transform duration-500 hover:rotate-0">
              <span className="font-mono text-[9px] uppercase tracking-widest">CGPA</span>
              <span className="font-serif text-2xl font-medium leading-none">
                {education.grade.replace(/^CGPA:\s*/, "")}
              </span>
            </div>
          </div>
        </div>
      </Reveal>
    </Chapter>
  );
}
