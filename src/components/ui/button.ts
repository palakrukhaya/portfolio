import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "soft" | "outline" | "ghost";
export type ButtonSize = "sm" | "md" | "lg" | "icon";

const base =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium transition-[background-color,color,border-color,box-shadow,transform] duration-300 active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-primary text-on-primary shadow-soft hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-18px_var(--primary)]",
  soft: "bg-rose-soft text-foreground hover:-translate-y-0.5 hover:bg-dusty hover:text-pine",
  outline:
    "border border-border bg-card/70 text-foreground backdrop-blur hover:-translate-y-0.5 hover:border-rose hover:text-rose",
  ghost: "text-muted-foreground hover:bg-muted hover:text-foreground",
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-5 text-[15px]",
  lg: "h-12 px-6 text-[15px]",
  icon: "size-11",
};

/** shadcn-style variant helper usable on <a>, <button> and <Link>. */
export function buttonVariants({
  variant = "primary",
  size = "md",
  className,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
} = {}): string {
  return cn(base, variants[variant], sizes[size], className);
}
