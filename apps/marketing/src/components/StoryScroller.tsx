"use client";

import { useEffect, useRef, useState } from "react";

import { Stage } from "@/components/Stage";
import type { SceneSpec } from "@/scenes/types";

export type StoryItem = { n: string; title: string; body: string; spec: SceneSpec; label: string };

/**
 * Numbered cards down one side, one pinned picture on the other that moves on as each card reaches the
 * middle of the screen. On phones there is no pinned picture: each card carries its own still.
 */
export function StoryScroller({ items, headingLevel = 3 }: { items: StoryItem[]; headingLevel?: 2 | 3 }) {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);
  const H = headingLevel === 2 ? "h2" : "h3";

  // The card nearest the middle of the screen leads. Measured on scroll (once a frame at most), so a
  // fast flick can't skip a card.
  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      const mid = window.innerHeight / 2;
      let best = 0;
      let bd = Infinity;
      refs.current.forEach((el, i) => {
        if (!el) return;
        const r = el.getBoundingClientRect();
        const d = Math.abs(r.top + r.height / 2 - mid);
        if (d < bd) {
          bd = d;
          best = i;
        }
      });
      setActive(best);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const current = items[active] ?? items[0];

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-12">
      <ol className="flex flex-col gap-5 lg:gap-[22vh] lg:py-[18vh]">
        {items.map((it, i) => (
          <li
            key={it.n}
            ref={(el) => {
              refs.current[i] = el;
            }}
            data-i={i}
            className={`on-dark relative overflow-hidden rounded-[6px] bg-matte text-beige transition-[box-shadow] duration-300 ${active === i ? "lg:shadow-[inset_0_0_0_3px_var(--ember)]" : ""}`}
          >
            <div className="p-6 sm:p-8">
              <p className="flex items-center gap-3 text-persimmon-light">
                <span aria-hidden className={`h-3 w-3 ${active === i ? "bg-persimmon" : "bg-beige/40"} transition-colors`} />
                <span className="text-[15px] font-bold tracking-[0.1em]">{it.n}</span>
              </p>
              <H className="display mt-4 text-[28px] sm:text-[34px]">{it.title}</H>
              <p className="mt-3 max-w-[46ch] text-[17px] leading-relaxed text-beige/85">{it.body}</p>
            </div>
            <div className="aspect-[4/3] w-full lg:hidden">
              <Stage spec={it.spec} label={it.label} />
            </div>
          </li>
        ))}
      </ol>
      <div className="hidden lg:block">
        <div className="sticky top-24 h-[calc(100vh-8rem)] max-h-[760px] overflow-hidden rounded-[6px]">
          <Stage spec={current.spec} label={current.label} caption autoRotate />
        </div>
      </div>
    </div>
  );
}
