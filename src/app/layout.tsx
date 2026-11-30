import type { Metadata, Viewport } from "next";
import { Caveat, Fraunces, Geist, Geist_Mono } from "next/font/google";
import { MotionProvider } from "@/components/providers/motion-provider";
import { EasterEggs } from "@/components/ui/easter-eggs";
import { ScrollProgress } from "@/components/ui/scroll-progress";
import { Toaster } from "@/components/ui/toaster";
import { profile } from "@/data/portfolio";
import { themeInitScript } from "@/lib/theme";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const fraunces = Fraunces({ variable: "--font-fraunces", subsets: ["latin"], style: ["normal", "italic"] });
const caveat = Caveat({ variable: "--font-caveat", subsets: ["latin"] });

const title = `${profile.name} — Full-Stack & Edge Engineer`;
const description =
  "AI-native, 0-to-1 Full-Stack & Edge Engineer. Next.js, React, TypeScript, PostgreSQL, Cloudflare Workers & Durable Objects. Scaled real-time platforms to 350K+ active users.";

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: { default: title, template: `%s · ${profile.name}` },
  description,
  applicationName: profile.domain,
  authors: [{ name: profile.name, url: profile.siteUrl }],
  creator: profile.name,
  keywords: [
    "Palak Rukhaya",
    "Full-Stack Developer",
    "Edge Engineer",
    "Next.js",
    "React",
    "TypeScript",
    "Cloudflare Workers",
    "Durable Objects",
    "Hono.js",
    "PostgreSQL",
    "WebSockets",
    "AI-assisted development",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: "/",
    siteName: profile.domain,
    title,
    description,
    locale: "en_US",
    firstName: "Palak",
    lastName: "Rukhaya",
  },
  twitter: { card: "summary_large_image", title, description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f3eee3" },
    { media: "(prefers-color-scheme: dark)", color: "#1d1820" },
  ],
  colorScheme: "dark light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${fraunces.variable} ${caveat.variable} antialiased`}
    >
      <head>
        {/* Applies saved/OS theme before first paint — no flash, no hydration mismatch. */}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      {/* suppressHydrationWarning: browser extensions (e.g. Liner, Grammarly) inject attributes on <body>. Only affects this element's own attributes. */}
      <body className="min-h-dvh bg-background text-foreground" suppressHydrationWarning>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-md focus:bg-card focus:px-3 focus:py-2 focus:text-foreground"
        >
          Skip to content
        </a>
        <MotionProvider>
          <ScrollProgress />
          {/* A rainy evening: soft rain only in dark mode */}
          <div aria-hidden className="rain pointer-events-none fixed inset-0 z-0 hidden dark:block" />
          <div className="relative z-10">{children}</div>
          <Toaster />
          <EasterEggs />
        </MotionProvider>
      </body>
    </html>
  );
}
