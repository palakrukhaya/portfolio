import { Mail } from "lucide-react";
import type { ReactNode } from "react";
import type { SocialLink, SocialPlatform } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { GithubIcon, LinkedinIcon } from "./brand-icons";
import { Magnetic } from "./magnetic";

const icons: Record<SocialPlatform, (p: { className?: string }) => ReactNode> = {
  github: (p) => <GithubIcon {...p} />,
  linkedin: (p) => <LinkedinIcon {...p} />,
  email: (p) => <Mail {...p} aria-hidden />,
};

export function SocialLinks({
  links,
  className,
}: {
  links: readonly SocialLink[];
  className?: string;
}) {
  return (
    <ul className={cn("flex items-center gap-2", className)}>
      {links.map((link) => {
        const external = link.href.startsWith("http");
        return (
          <li key={link.platform}>
            <Magnetic strength={0.35}>
              <a
                href={link.href}
                aria-label={link.label}
                title={link.label}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="inline-flex size-10 items-center justify-center rounded-full border border-border bg-card/70 text-muted-foreground transition-colors hover:border-rose hover:text-rose"
              >
                {icons[link.platform]({ className: "size-4" })}
              </a>
            </Magnetic>
          </li>
        );
      })}
    </ul>
  );
}
