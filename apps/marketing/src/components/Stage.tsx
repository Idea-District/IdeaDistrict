"use client";

import dynamic from "next/dynamic";
import { useEffect, useId, useRef, useSyncExternalStore } from "react";

import { HexMap } from "@/components/HexMap";
import { CAPTION } from "@/content/additions";
import { backgroundFor, specKey, type SceneSpec } from "@/scenes/types";

/** The 3D code is fetched only when a scene is about to show. */
const SceneCanvas = dynamic(() => import("@/scenes/SceneCanvas"), { ssr: false });

/* ---------- Can this visitor have live 3D? ---------- */

let webgl: boolean | null = null;
function hasWebGL() {
  if (webgl === null) {
    try {
      const c = document.createElement("canvas");
      webgl = !!(c.getContext("webgl2") || c.getContext("webgl"));
    } catch {
      webgl = false;
    }
  }
  return webgl;
}

const QUERIES = ["(prefers-reduced-motion: reduce)", "(max-width: 639px)", "(pointer: fine)"];

function subscribeMedia(cb: () => void) {
  const lists = QUERIES.map((q) => window.matchMedia(q));
  lists.forEach((l) => l.addEventListener("change", cb));
  return () => lists.forEach((l) => l.removeEventListener("change", cb));
}

/** "off" (stills only), "touch" (live, no dragging) or "full" (live, drag to turn). */
function capability(): "off" | "touch" | "full" {
  const reduced = window.matchMedia(QUERIES[0]).matches;
  const small = window.matchMedia(QUERIES[1]).matches;
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
  const slow = (nav.hardwareConcurrency ?? 8) < 4 || (nav.deviceMemory ?? 8) < 4 || !!nav.connection?.saveData;
  // ?still on the address bar shows the pictures without 3D (handy for checking the stills).
  const forced = window.location.search.includes("still");
  if (reduced || small || slow || forced || !hasWebGL()) return "off";
  return window.matchMedia(QUERIES[2]).matches ? "full" : "touch";
}

/* ---------- At most one live canvas: the most visible Stage wins ---------- */

const ratios = new Map<string, number>();
let live: string | null = null;
const listeners = new Set<() => void>();

function pick() {
  let best: string | null = null;
  let br = 0.15;
  for (const [id, r] of ratios) {
    if (r > br) {
      br = r;
      best = id;
    }
  }
  // Keep the current one while it is still reasonably visible, so two half-visible stages don't flicker.
  if (live && (ratios.get(live) ?? 0) > 0.35 && best !== live && br - (ratios.get(live) ?? 0) < 0.25) return;
  if (best !== live) {
    live = best;
    listeners.forEach((l) => l());
  }
}
function subscribeLive(cb: () => void) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

/**
 * Stage: the box a scene is shown in. The SVG still is always there underneath (first paint, no
 * WebGL, reduced motion, small or slow phones). When this is the most visible Stage on screen and the
 * device can take it, the live scene loads over it and fades in.
 */
export function Stage({
  spec,
  label,
  caption,
  autoRotate = false,
  fill = false,
  className = "",
}: {
  spec: SceneSpec;
  label: string;
  /** Show a short caption (from content/additions.ts) while the live scene is on. */
  caption?: boolean;
  autoRotate?: boolean;
  fill?: boolean;
  className?: string;
}) {
  const id = useId();
  const box = useRef<HTMLDivElement>(null);
  const can = useSyncExternalStore(subscribeMedia, capability, () => "off" as const);
  const current = useSyncExternalStore(subscribeLive, () => live, () => null);

  useEffect(() => {
    const el = box.current;
    if (!el || can === "off") return;
    const io = new IntersectionObserver(
      ([e]) => {
        ratios.set(id, e.isIntersecting ? e.intersectionRatio : 0);
        pick();
      },
      { threshold: [0, 0.15, 0.3, 0.45, 0.6, 0.75, 0.9, 1] },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      ratios.delete(id);
      pick();
    };
  }, [id, can]);

  const active = can !== "off" && current === id;
  const words = !caption ? null : spec.kind === "cafe" ? CAPTION.cafe : spec.kind === "islands" ? CAPTION.islands : can === "touch" ? CAPTION.liveTouch : CAPTION.live;

  return (
    <div ref={box} className={`relative h-full w-full overflow-hidden ${className}`} style={{ background: backgroundFor(spec) }}>
      <HexMap spec={spec} label={label} fill={fill} />
      {active ? (
        <div className="absolute inset-0" data-scene={specKey(spec)}>
          <SceneCanvas spec={spec} autoRotate={autoRotate} interactive={can === "full"} />
        </div>
      ) : null}
      {active && words ? (
        <p className="pointer-events-none absolute right-3 bottom-3 left-3 w-fit max-w-[calc(100%-1.5rem)] rounded-full bg-matte/90 px-3.5 py-1.5 text-[12.5px] font-semibold text-beige sm:left-auto">{words}</p>
      ) : null}
    </div>
  );
}
