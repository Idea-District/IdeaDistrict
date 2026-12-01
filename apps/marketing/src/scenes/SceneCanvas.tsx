"use client";

/**
 * One WebGL canvas showing a scene (see ./types.ts). Loaded only when a Stage is about to show it, so
 * three.js never lands in a page's first JavaScript. Caps the pixel ratio and drops the glow effects
 * if the frame rate falls.
 */
import { PerformanceMonitor } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { Suspense, useEffect, useState } from "react";

import { BUILDINGS, HARBOUR, type V3 } from "./board";
import { CafeWorld } from "./Cafe";
import { DistrictWorld } from "./District";
import { Effects } from "./Effects";
import { IslandsWorld } from "./Islands";
import { COZY_SKY } from "./palette";
import { Rig } from "./Rig";
import { backgroundFor, type SceneSpec } from "./types";

/** Camera [position, target] for each picture. `narrow` is a box taller than it is wide. */
function viewFor(spec: SceneSpec, narrow: boolean): [V3, V3] {
  if (spec.kind === "district") {
    const f = spec.focus ?? "overview";
    if (f === "overview" || spec.variant === "grow" || spec.variant === "empty") return narrow ? [[0, 24, 27], [0, 0, -1]] : [[0, 16, 23], [0, 0.4, -0.6]];
    if (spec.variant === "newtile") return narrow ? [[0, 24, 27], [0, 0, -1]] : [[4, 15, 21], [1, 0.4, -1]];
    if (f === "id") return narrow ? [[0, 8, 13], [0, 2.4, 0]] : [[0, 6.5, 11.5], [0, 2.4, 0]];
    if (f === "industries") return [[16, 14, 16], [0, 0, 0]];
    const { at } = BUILDINGS[f];
    const len = Math.hypot(at[0], at[1]);
    const dx = at[0] / len;
    const dz = at[1] / len;
    // From the plaza side (the buildings face the middle), stepped aside so the ID tower isn't in the way.
    const back = narrow ? 8 : 7;
    const side = 5;
    return [
      [at[0] - dx * back - dz * side, narrow ? 8.5 : 7, at[1] - dz * back + dx * side],
      [at[0], 1.3, at[1]],
    ];
  }
  if (spec.kind === "cafe") return narrow ? [[5.5, 11.5, 14], [0, 0.4, 0.3]] : [[5.2, 7.2, 9.4], [0.1, 0.6, -0.1]];
  if (spec.mode === "many") return narrow ? [[0, 52, 34], [0, 0, 0]] : [[0, 40, 30], [0, 0, 1]];
  if (spec.mode === "two") return narrow ? [[4, 11.5, 13], [3.6, 0, -1.5]] : [[3, 9.5, 12], [3.6, 0, -1.5]];
  if (spec.mode === "harbour") return [[-3, 10, 15], [HARBOUR[0] * 0.6, 0, HARBOUR[1] * 0.6]];
  return [[0, 8, 12], [0, 1.2, 0]];
}

export default function SceneCanvas({ spec, autoRotate, interactive }: { spec: SceneSpec; autoRotate: boolean; interactive: boolean }) {
  const [shown, setShown] = useState(false);
  const [fx, setFx] = useState(true);
  const [dpr, setDpr] = useState(1.75);
  const [hidden, setHidden] = useState(false);
  const [narrow, setNarrow] = useState(false);
  const tod = spec.tod ?? "afternoon";
  const bg = backgroundFor(spec);

  // Stop drawing while the tab is hidden.
  useEffect(() => {
    const on = () => setHidden(document.hidden);
    document.addEventListener("visibilitychange", on);
    return () => document.removeEventListener("visibilitychange", on);
  }, []);

  return (
    <div className={`h-full w-full transition-opacity duration-700 ${shown ? "opacity-100" : "opacity-0"}`}>
    <Canvas
      aria-hidden
      shadows
      dpr={[1, dpr]}
      frameloop={hidden ? "never" : "always"}
      gl={{ antialias: false, powerPreference: "high-performance" }}
      camera={{ fov: 42, near: 0.1, far: 220, position: [8, 14, 18] }}
      onCreated={({ size }) => {
        setNarrow(size.width < size.height * 1.2);
        // Fade in once the first frames are drawn, over the still underneath.
        window.setTimeout(() => setShown(true), 250);
      }}
      resize={{ debounce: 120 }}
    >
      <PerformanceMonitor
        onDecline={() => {
          setDpr(1);
          setFx(false);
        }}
      />
      <color attach="background" args={[bg]} />
      {spec.kind === "islands" ? null : <fog attach="fog" args={[COZY_SKY[tod].bg, 34, 80]} />}
      <Rig view={viewFor(spec, narrow)} autoRotate={autoRotate} interactive={interactive} />
      <Suspense fallback={null}>
        {spec.kind === "district" ? <DistrictWorld variant={spec.variant} focus={spec.focus} tod={tod} /> : null}
        {spec.kind === "cafe" ? <CafeWorld tod={tod} /> : null}
        {spec.kind === "islands" ? <IslandsWorld mode={spec.mode} tod={tod} /> : null}
      </Suspense>
      {fx ? <Effects tod={tod} /> : null}
    </Canvas>
    </div>
  );
}
