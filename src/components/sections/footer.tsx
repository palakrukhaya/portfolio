import { personality, profile } from "@/data/portfolio";
import { Bloom } from "@/components/ui/bloom";
import { SaveForLater } from "@/components/ui/save-for-later";
import { SocialLinks } from "@/components/ui/social-links";

export function Footer() {
  return (
    <footer className="mx-auto mt-24 w-full max-w-4xl px-4 pb-14 sm:px-6">
      <div className="flex items-center justify-center gap-3 py-10" aria-hidden>
        <Bloom size={16} petal="#9ba58d" />
        <Bloom size={22} delay={0.1} />
        <Bloom size={16} petal="#e9c496" delay={0.2} />
      </div>
      <div className="border-t border-border pt-10 text-center">
        <p className="font-serif text-xl font-light italic">{personality.closing}</p>
        <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
          {personality.lastUpdated}
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <SocialLinks links={profile.socials} />
          <SaveForLater />
        </div>
        <p className="mt-8 font-hand text-lg text-muted-foreground">
          psst — there are a few hidden things here. try ctrl + z.
        </p>
        <p className="mt-2 text-xs text-muted-foreground/80">
          © {profile.name} · {profile.domain} · made with Next.js &amp; a sprinkle of AI
        </p>
      </div>
    </footer>
  );
}
