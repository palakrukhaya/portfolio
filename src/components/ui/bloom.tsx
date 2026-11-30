"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const PETALS = [0, 72, 144, 216, 288] as const;

/** A small five-petal flower that blooms when scrolled into view. */
export function Bloom({
  size = 28,
  petal = "#c6a6a0",
  center = "#e9c496",
  className,
  delay = 0,
}: {
  size?: number;
  petal?: string;
  center?: string;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.svg
      aria-hidden
      viewBox="0 0 40 40"
      width={size}
      height={size}
      className={cn("pointer-events-none shrink-0", className)}
      initial={{ scale: 0, rotate: -120, opacity: 0 }}
      whileInView={{ scale: 1, rotate: 0, opacity: 1 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ type: "spring", stiffness: 140, damping: 12, delay }}
    >
      {PETALS.map((deg) => (
        <ellipse
          key={deg}
          cx="20"
          cy="10.5"
          rx="6.2"
          ry="9.5"
          fill={petal}
          fillOpacity="0.92"
          transform={`rotate(${deg} 20 20)`}
        />
      ))}
      <circle cx="20" cy="20" r="4.6" fill={center} />
      <circle cx="18.6" cy="18.8" r="1.3" fill="#fff" fillOpacity="0.5" />
    </motion.svg>
  );
}

/** A thin stem with leaves that "grows" upward when scrolled into view. */
export function Sprig({ className, height = 72 }: { className?: string; height?: number }) {
  return (
    <motion.svg
      aria-hidden
      viewBox="0 0 40 100"
      width={(height * 40) / 100}
      height={height}
      className={cn("pointer-events-none shrink-0 text-leaf", className)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.6 }}
    >
      <motion.path
        d="M20 98 C 20 70, 22 45, 19 6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        variants={{ hidden: { pathLength: 0 }, show: { pathLength: 1, transition: { duration: 1.2, ease: "easeOut" } } }}
      />
      {[
        { d: "M20 72 C 10 66, 6 58, 7 50 C 15 54, 19 62, 20 72Z", t: 0.5 },
        { d: "M20 54 C 30 48, 34 40, 33 32 C 25 36, 21 44, 20 54Z", t: 0.7 },
        { d: "M19.6 36 C 11 31, 8 24, 9 17 C 16 20, 19 27, 19.6 36Z", t: 0.9 },
      ].map((leaf) => (
        <motion.path
          key={leaf.d}
          d={leaf.d}
          fill="currentColor"
          fillOpacity="0.75"
          style={{ transformOrigin: "20px 60px" }}
          variants={{ hidden: { scale: 0, opacity: 0 }, show: { scale: 1, opacity: 1, transition: { delay: leaf.t, type: "spring", stiffness: 160, damping: 14 } } }}
        />
      ))}
    </motion.svg>
  );
}
