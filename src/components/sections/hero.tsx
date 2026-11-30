"use client";

import { motion, type Variants } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { personality, profile } from "@/data/portfolio";
import { Bloom, Sprig } from "@/components/ui/bloom";
import { buttonVariants } from "@/components/ui/button";
import { Magnetic } from "@/components/ui/magnetic";
import { SocialLinks } from "@/components/ui/social-links";
import { VersionChip } from "@/components/ui/version-chip";

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 14, filter: "blur(4px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.8, ease: [0.2, 0.7, 0.2, 1] },
  },
};

function Polaroid() {
  return (
    <motion.figure
      drag
      dragSnapToOrigin
      dragElastic={0.4}
      whileDrag={{ rotate: -2, scale: 1.04, cursor: "grabbing" }}
      initial={{ opacity: 0, rotate: 7, y: 16 }}
      animate={{ opacity: 1, rotate: 3, y: 0 }}
      whileHover={{ rotate: 0 }}
      transition={{ duration: 1, ease: [0.2, 0.7, 0.2, 1], delay: 0.35 }}
      className="paper relative z-10 w-40 cursor-grab touch-none rounded-sm p-2 pb-3 sm:w-52"
      title="go on, you can move it"
    >
      <span aria-hidden className="washi absolute -top-2.5 left-1/2 z-10 h-5 w-16 -translate-x-1/2 -rotate-3 bg-dusty/70" />
      <div className="pointer-events-none relative aspect-[4/5] overflow-hidden rounded-[2px] bg-muted">
        <Image
          src={profile.photo.src}
          alt={profile.photo.alt}
          fill
          priority
          sizes="(min-width: 640px) 208px, 160px"
          className="object-cover object-[50%_22%] saturate-[0.92] sepia-[0.08]"
          draggable={false}
        />
      </div>
      <figcaption className="mt-2 text-center font-hand text-lg leading-tight text-muted-foreground">
        still becoming ✿
      </figcaption>
    </motion.figure>
  );
}

export function Hero() {
  const [lead, rest] = profile.headline.split(" — ");
  const [first, last] = profile.name.split(" ");

  return (
    <section id="home" className="relative isolate overflow-hidden">
      {/* soft light / candlelight */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-40 top-0 size-[30rem] rounded-full bg-dusty/20 blur-3xl dark:bg-dusty/[0.07]" />
        <div className="absolute -right-32 top-32 size-[26rem] rounded-full bg-leaf/20 blur-3xl dark:bg-leaf/[0.07]" />
        <div className="animate-flicker absolute right-[18%] top-16 hidden size-64 rounded-full bg-candle/[0.12] blur-3xl dark:block" />
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="mx-auto grid w-full max-w-4xl gap-4 px-4 pb-6 pt-12 sm:px-6 sm:pt-20 lg:grid-cols-[7rem_1fr] lg:gap-10"
      >
        {/* margin */}
        <motion.div variants={item} className="hidden lg:block">
          <p className="font-mono text-xs leading-relaxed text-muted-foreground">
            entry no. 1
            <br />
            <span className="text-rose">{personality.version}</span>
          </p>
        </motion.div>

        <div className="min-w-0">
          <motion.div variants={item} className="flex flex-wrap items-center gap-3">
            <VersionChip />
            <span className="font-mono text-[11px] text-muted-foreground">
              ~/palak <span className="text-rose">$</span> {personality.motto[0].toLowerCase()}
              <span aria-hidden className="animate-blink ml-0.5 inline-block h-3 w-1.5 translate-y-0.5 bg-rose" />
            </span>
          </motion.div>

          <div className="mt-10 flex flex-col-reverse gap-10 sm:flex-row sm:items-start sm:justify-between">
            <div className="min-w-0 flex-1">
              <motion.p variants={item} className="font-hand text-2xl text-muted-foreground">
                {personality.motto[0]} {personality.motto[1]}
              </motion.p>
              <motion.h1 variants={item} className="mt-2 text-4xl font-light leading-[1.1] tracking-tight sm:text-5xl">
                {first} <em className="font-normal italic text-rose">{last}</em>
              </motion.h1>
              <motion.p variants={item} className="mt-4 max-w-md font-serif text-lg leading-relaxed text-foreground/90">
                {lead} — <span className="italic">{rest}</span>
              </motion.p>
            </div>

            <motion.div variants={item} className="relative mx-auto shrink-0 sm:mx-0 sm:mr-4 sm:mt-2">
              <Polaroid />
              <Sprig className="absolute -bottom-3 -left-8 hidden sm:block" height={90} />
              <Bloom size={26} className="absolute -left-4 bottom-10 z-20" delay={0.8} />
              <Bloom size={18} petal="#9ba58d" className="absolute -right-3 top-6 z-20" delay={1} />
            </motion.div>
          </div>

          <motion.p variants={item} className="mt-8 max-w-2xl text-[15px] leading-[1.8] text-pretty text-muted-foreground">
            {profile.summary}
          </motion.p>

          <motion.p variants={item} className="mt-4 font-hand text-xl leading-snug text-muted-foreground">
            <span aria-hidden className="mr-1.5 text-rose">
              ✿
            </span>
            {personality.openTabs}
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-3">
            <Magnetic>
              <a href="#projects" className={buttonVariants()}>
                View Projects
                <ArrowDown aria-hidden />
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href={profile.liveDemo.href}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonVariants({ variant: "soft" })}
              >
                {profile.liveDemo.label}
                <ArrowUpRight aria-hidden />
              </a>
            </Magnetic>
            <SocialLinks links={profile.socials} className="sm:ml-2" />
          </motion.div>

          {/* At a glance — like the index of a journal */}
          <motion.dl variants={item} className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-4">
            {profile.impact.map((stat) => (
              <div key={stat.value} className="group flex flex-col gap-1 bg-card p-4 transition-colors hover:bg-rose-soft/50">
                <dt className="order-2 text-[12.5px] leading-snug text-muted-foreground">{stat.label}</dt>
                <dd className="order-1 font-serif text-lg font-medium tracking-tight transition-colors group-hover:text-rose">
                  {stat.value}
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>
      </motion.div>
    </section>
  );
}
