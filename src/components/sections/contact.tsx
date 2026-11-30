import { ArrowUpRight, Mail, MapPin, type LucideIcon } from "lucide-react";
import type { ComponentType } from "react";
import { contactItems, profile, type ContactItem } from "@/data/portfolio";
import { GithubIcon, LinkedinIcon } from "@/components/ui/brand-icons";
import { Chapter } from "@/components/ui/chapter";
import { CopyButton } from "@/components/ui/copy-button";
import { Reveal } from "@/components/ui/reveal";
import { ContactForm } from "./contact-form";

const icons: Record<ContactItem["kind"], LucideIcon | ComponentType<{ className?: string }>> = {
  email: Mail,
  location: MapPin,
  github: GithubIcon,
  linkedin: LinkedinIcon,
};

function displayValue(item: ContactItem): string {
  return item.value.replace(/^https?:\/\//, "");
}

export function Contact() {
  return (
    <Chapter
      id="contact"
      number={6}
      title="Say hello"
      emphasis="hello"
      note="Open to full-stack, edge & founding-engineer roles — or a slow chat about your next idea."
      petal="#e9c496"
    >
      <Reveal>
        <ul className="grid gap-3 sm:grid-cols-2">
          {contactItems.map((item) => {
            const Icon = icons[item.kind];
            const external = item.href?.startsWith("http");
            return (
              <li key={item.kind} className="paper flex items-center gap-3 rounded-2xl p-3.5">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-rose-soft text-foreground">
                  <Icon className="size-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-mono text-[10.5px] uppercase tracking-wider text-muted-foreground">{item.label}</p>
                  {item.href ? (
                    <a
                      href={item.href}
                      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="group inline-flex max-w-full items-center gap-1 text-[14.5px] hover:text-rose"
                    >
                      <span className="truncate">{displayValue(item)}</span>
                      {external ? <ArrowUpRight className="size-3.5 shrink-0" aria-hidden /> : null}
                    </a>
                  ) : (
                    <p className="text-[14.5px]">{item.value}</p>
                  )}
                </div>
                <CopyButton value={item.value} label={item.label.toLowerCase()} />
              </li>
            );
          })}
        </ul>
      </Reveal>

      <Reveal delay={0.1}>
        <div className="paper ruled mt-6 rounded-3xl p-6 sm:p-8">
          <h3 className="text-2xl font-light tracking-tight">
            Leave a <em className="italic text-rose">note</em>
          </h3>
          <p className="mb-6 mt-1 text-[14.5px] text-muted-foreground">
            Or write to me directly at{" "}
            <a
              href={`mailto:${profile.email}`}
              className="text-foreground underline decoration-dusty decoration-1 underline-offset-4 hover:text-rose"
            >
              {profile.email}
            </a>
          </p>
          <ContactForm />
        </div>
      </Reveal>
    </Chapter>
  );
}
