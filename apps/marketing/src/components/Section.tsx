import type { ReactNode } from "react";

/** The page's content width and side gutters. */
export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1360px] px-4 sm:px-6 lg:px-8 ${className}`}>{children}</div>;
}

/** Small capitals above a heading. `tone` keeps it readable on its background. */
export function Eyebrow({ children, tone = "light", className = "" }: { children: ReactNode; tone?: "light" | "dark"; className?: string }) {
  return (
    <p className={`eyebrow flex items-center gap-2.5 ${tone === "dark" ? "text-persimmon-light" : "text-persimmon-deep"} ${className}`}>
      <span aria-hidden className="h-2.5 w-2.5 shrink-0 bg-persimmon" />
      {children}
    </p>
  );
}

/** A numbered label: "01". */
export function Num({ n, className = "" }: { n: string; className?: string }) {
  return <span className={`font-bold tabular-nums tracking-[0.08em] ${className}`}>{n}</span>;
}
