"use client";

import { useEffect, useRef, useState } from "react";

import { STEPPED_CLIP } from "@/components/Pixels";

type Step = { n: string; word: string; body: string };

/**
 * ENTER / EXPLORE / LEARN / UPDATE: huge words on Persimmon pixel shapes. Each one lights up as it
 * scrolls in. Without JavaScript, or with reduced motion, they are all lit.
 */
export function LitSteps({ steps }: { steps: readonly Step[] }) {
  const [seen, setSeen] = useState<boolean[] | null>(null);
  const refs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const els = refs.current.filter(Boolean) as HTMLLIElement[];
    const io = new IntersectionObserver(
      (entries) => {
        setSeen((prev) => {
          const next = prev ? [...prev] : els.map(() => false);
          for (const e of entries) {
            const i = Number((e.target as HTMLElement).dataset.i);
            if (e.isIntersecting) next[i] = true;
          }
          return next;
        });
      },
      { rootMargin: "0px 0px -20% 0px", threshold: 0.3 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <ol className="grid gap-x-6 gap-y-12 md:grid-cols-2">
      {steps.map((s, i) => (
        <li
          key={s.n}
          ref={(el) => {
            refs.current[i] = el;
          }}
          data-i={i}
          data-lit={seen ? String(seen[i]) : "true"}
          className={`step ${i % 2 ? "md:mt-24" : ""}`}
        >
          <div className="step-word bg-persimmon px-6 pt-10 pb-8 text-matte sm:px-8 sm:pt-14" style={{ clipPath: STEPPED_CLIP }}>
            <span className="block text-[15px] font-bold tracking-[0.1em]">{s.n}</span>
            <h3 className="display mt-3 text-[clamp(52px,9vw,112px)] leading-[0.9] break-words">{s.word}</h3>
          </div>
          <p className="mt-5 max-w-[40ch] text-[18px] leading-relaxed text-beige/90">{s.body}</p>
        </li>
      ))}
    </ol>
  );
}
