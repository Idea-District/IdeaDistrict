import Link from "next/link";

import { APP_URL } from "@/lib/config";

/**
 * The brand's small pill button: a square block at its left edge and a ↗ arrow.
 * `tone` is the button's own colour; pick one that stands out from the section behind it.
 */
export type Tone = "dark" | "light" | "ember" | "outline-dark" | "outline-light";

const TONES: Record<Tone, { box: string; block: string }> = {
  dark: { box: "bg-matte text-beige hover:bg-[#2c2c2c]", block: "bg-persimmon" },
  light: { box: "bg-beige text-matte hover:bg-cream", block: "bg-persimmon" },
  ember: { box: "bg-persimmon text-matte hover:bg-[#ff7552]", block: "bg-matte" },
  "outline-dark": { box: "border-2 border-matte text-matte hover:bg-matte hover:text-beige", block: "bg-persimmon" },
  "outline-light": { box: "border-2 border-beige text-beige hover:bg-beige hover:text-matte", block: "bg-persimmon" },
};

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 16 16" width="14" height="14" className={`shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${className}`} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="square">
      <path d="M4.5 11.5 11.5 4.5M5.5 4.5h6v6" />
    </svg>
  );
}

function Inner({ label, tone }: { label: string; tone: Tone }) {
  return (
    <>
      <span aria-hidden className={`h-3 w-3 shrink-0 ${TONES[tone].block}`} />
      <span>{label}</span>
      <Arrow />
    </>
  );
}

const base =
  "group inline-flex min-h-[46px] items-center gap-2.5 rounded-full py-2.5 pr-5 pl-4 text-[15px] leading-tight font-bold tracking-[-0.005em] transition-colors duration-200 whitespace-nowrap";

/** A link inside this site. */
export function PillLink({ href, label, tone = "dark", className = "" }: { href: string; label: string; tone?: Tone; className?: string }) {
  return (
    <Link href={href} className={`${base} ${TONES[tone].box} ${className}`}>
      <Inner label={label} tone={tone} />
    </Link>
  );
}

/**
 * Cta: every "start" button goes to the product (APP_URL in src/lib/config.ts). One constant, one place.
 */
export function Cta({ label, tone = "dark", className = "" }: { label: string; tone?: Tone; className?: string }) {
  return (
    <a href={APP_URL} className={`${base} ${TONES[tone].box} ${className}`}>
      <Inner label={label} tone={tone} />
    </a>
  );
}
