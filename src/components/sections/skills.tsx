"use client";

import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import {
  Activity,
  Bot,
  Braces,
  CloudCog,
  Database,
  Kanban,
  MonitorSmartphone,
  Server,
  type LucideIcon,
} from "lucide-react";
import { useState, type Ref } from "react";
import { skillCategories, type SkillCategory, type SkillCategoryId } from "@/data/portfolio";
import { Chapter } from "@/components/ui/chapter";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

type Filter = "all" | SkillCategoryId;

const categoryIcon: Record<SkillCategoryId, LucideIcon> = {
  languages: Braces,
  frontend: MonitorSmartphone,
  realtime: Activity,
  backend: Server,
  databases: Database,
  devops: CloudCog,
  ai: Bot,
  pm: Kanban,
};

function SkillPill({ name }: { name: string }) {
  return (
    <motion.li
      layout
      whileHover={{ y: -2 }}
      transition={{ type: "spring", stiffness: 400, damping: 22 }}
      className="cursor-default select-none rounded-full border border-border bg-background/60 px-3 py-1 text-[13px] text-foreground/85 transition-[background-color,border-color,color,box-shadow] duration-300 hover:border-rose hover:bg-rose-soft hover:text-foreground hover:shadow-[0_8px_24px_-10px_var(--glow)]"
    >
      {name}
    </motion.li>
  );
}

function CategoryRow({ category, ref }: { category: SkillCategory; ref?: Ref<HTMLLIElement> }) {
  const Icon = categoryIcon[category.id];
  return (
    <motion.li
      ref={ref}
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ type: "spring", stiffness: 260, damping: 30 }}
      className="grid gap-3 border-b border-border py-5 last:border-b-0 sm:grid-cols-[12rem_1fr] sm:gap-6"
    >
      <motion.div layout="position" className="flex items-start gap-3">
        <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full bg-sage-soft text-forest">
          <Icon className="size-4" aria-hidden />
        </span>
        <div>
          <h3 className="font-serif text-[17px] leading-tight">{category.label}</h3>
          <p className="mt-0.5 text-[12.5px] leading-snug text-muted-foreground">{category.description}</p>
        </div>
      </motion.div>
      <ul className="flex flex-wrap content-start gap-2">
        {category.skills.map((s) => (
          <SkillPill key={s} name={s} />
        ))}
      </ul>
    </motion.li>
  );
}

export function Skills() {
  const [filter, setFilter] = useState<Filter>("all");
  const tabs: { id: Filter; label: string }[] = [
    { id: "all", label: "Everything" },
    ...skillCategories.map((c) => ({ id: c.id, label: c.label })),
  ];
  const visible = filter === "all" ? skillCategories : skillCategories.filter((c) => c.id === filter);

  return (
    <Chapter
      id="skills"
      number={2}
      title="What I work with"
      emphasis="work with"
      note="Typed frontends, edge backends — and a few AI sidekicks that help me ship faster."
      petal="#9ba58d"
    >
      <Reveal>
        <LayoutGroup id="skills">
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="-mx-4 flex gap-1.5 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0"
          >
            {tabs.map((tab) => {
              const selected = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls="skills-list"
                  onClick={() => setFilter(tab.id)}
                  className={cn(
                    "relative shrink-0 rounded-full px-3.5 py-1.5 text-[13px] transition-colors",
                    selected ? "text-on-primary" : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {selected ? (
                    <motion.span
                      layoutId="skills-tab"
                      className="absolute inset-0 rounded-full bg-primary"
                      transition={{ type: "spring", stiffness: 400, damping: 34 }}
                    />
                  ) : null}
                  <span className="relative">{tab.label}</span>
                </button>
              );
            })}
          </div>

          <motion.ul
            id="skills-list"
            role="tabpanel"
            layout
            className="paper mt-6 rounded-2xl px-5 sm:px-7"
          >
            <AnimatePresence mode="popLayout" initial={false}>
              {visible.map((category) => (
                <CategoryRow key={category.id} category={category} />
              ))}
            </AnimatePresence>
          </motion.ul>
        </LayoutGroup>
      </Reveal>
    </Chapter>
  );
}
