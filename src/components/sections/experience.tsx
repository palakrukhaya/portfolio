"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { MapPin } from "lucide-react";
import { useRef } from "react";
import { experience, type Experience as Job } from "@/data/portfolio";
import { Chapter } from "@/components/ui/chapter";
import { Reveal } from "@/components/ui/reveal";
import { TechTag } from "@/components/ui/tech-tag";
import { cn } from "@/lib/utils";

function Roles({ job }: { job: Job }) {
  if (job.roles.length === 1) {
    const [role] = job.roles;
    return (
      <div>
        <p className="font-serif text-[17px]">{role.title}</p>
        {role.location ? (
          <p className="mt-0.5 inline-flex items-center gap-1.5 text-[13px] text-muted-foreground">
            <MapPin className="size-3" aria-hidden />
            {role.location}
          </p>
        ) : null}
      </div>
    );
  }

  return (
    <ol className="space-y-0" aria-label={`Roles at ${job.company}`}>
      {job.roles.map((role, i) => (
        <li key={role.title}>
          <div
            className={cn(
              "flex flex-col gap-0.5 rounded-xl px-4 py-3 sm:flex-row sm:items-center sm:justify-between",
              role.current ? "bg-sage-soft" : "border border-dashed border-border",
            )}
          >
            <div>
              <p className="flex items-center gap-2 font-serif text-[16px]">
                {role.title}
                {role.current ? (
                  <span className="rounded-full bg-primary px-2 py-0.5 font-mono text-[9.5px] uppercase tracking-wider text-on-primary">
                    now
                  </span>
                ) : null}
              </p>
              {role.location ? <p className="text-[12.5px] text-muted-foreground">{role.location}</p> : null}
            </div>
            <time className="font-mono text-[11px] text-muted-foreground">{role.period}</time>
          </div>
          {i < job.roles.length - 1 ? (
            <p className="py-1 pl-4 font-hand text-lg leading-tight text-rose">↑ grew into</p>
          ) : null}
        </li>
      ))}
    </ol>
  );
}

export function Experience() {
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 75%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });

  return (
    <Chapter
      id="experience"
      number={3}
      title="Where I've been"
      emphasis="been"
      note="From teaching C to scaling a platform from 35K to 350K+ users — one chapter at a time."
      petal="#e9c496"
    >
      <ol ref={listRef} className="relative">
        <span aria-hidden className="absolute bottom-2 left-[5px] top-2 w-px bg-border" />
        <motion.span
          aria-hidden
          style={{ scaleY }}
          className="absolute bottom-2 left-[5px] top-2 w-px origin-top bg-gradient-to-b from-rose via-sage to-transparent"
        />

        {experience.map((job) => (
          <li key={`${job.company}-${job.period}`} className="relative pb-12 pl-8 last:pb-0 sm:pl-10">
            <motion.span
              aria-hidden
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true, amount: 1 }}
              transition={{ type: "spring", stiffness: 300, damping: 16 }}
              className={cn(
                "absolute left-0 top-1.5 size-[11px] rounded-full border-2 border-background",
                job.current ? "bg-rose shadow-[0_0_0_4px_var(--rose-soft)]" : "bg-sage",
              )}
            />
            <Reveal>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="text-xl font-normal tracking-tight">
                  <span aria-hidden className="mr-2">
                    {job.emoji}
                  </span>
                  {job.company}
                </h3>
                <p className="font-mono text-[11px] text-muted-foreground">
                  {job.employmentType} · {job.period}
                </p>
              </div>

              <div className="mt-4">
                <Roles job={job} />
              </div>

              {job.points.length ? (
                <ul className="mt-5 space-y-2.5">
                  {job.points.map((point) => (
                    <li key={point} className="flex gap-3 text-[14.5px] leading-[1.75] text-pretty text-muted-foreground">
                      <span aria-hidden className="mt-[0.1em] shrink-0 text-rose">
                        ✿
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              ) : null}

              <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Skills">
                {job.skills.map((s) => (
                  <li key={s}>
                    <TechTag>{s}</TechTag>
                  </li>
                ))}
              </ul>
            </Reveal>
          </li>
        ))}
      </ol>
    </Chapter>
  );
}
