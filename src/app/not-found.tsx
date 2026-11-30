import type { Metadata } from "next";
import Link from "next/link";
import { Bloom } from "@/components/ui/bloom";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = { title: "404 — Perfect Plan Not Found" };

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-xl flex-col items-center justify-center px-6 text-center">
      <Bloom size={40} />
      <p className="mt-6 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">Error 404</p>
      <h1 className="mt-3 text-3xl font-light tracking-tight sm:text-4xl">
        Perfect plan <em className="italic text-rose">not found</em>.
      </h1>
      <p className="mt-3 font-hand text-2xl text-muted-foreground">Still figuring it out as I go — and so is this page.</p>
      <Link href="/" className={buttonVariants({ className: "mt-8" })}>
        Back to the beginning
      </Link>
    </main>
  );
}
