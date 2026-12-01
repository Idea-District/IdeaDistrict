"use client";

/*
 * The camera. Adapted from idea-district-app/apps/web/src/features/district/scene/Rig.tsx: flies to each
 * view, turns slowly round on its own, and lets a mouse drag the view. The wheel is left to the page
 * (so a scene never traps scrolling), and on touch screens the scene doesn't take the finger at all.
 */
import { CameraControls, CameraControlsImpl } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";

import type { V3 } from "./board";

type State = { applied: string | null; idle: number };

/** Moves the camera to a new view (a swoop the first time), and drifts it round when idle. */
function step(c: CameraControlsImpl, s: State, key: string, view: [V3, V3], autoRotate: boolean, dt: number) {
  if (s.applied !== key) {
    const [p, t] = view;
    if (s.applied === null) {
      c.setLookAt(p[0] + 6, p[1] + 8, p[2] + 8, t[0], t[1], t[2], false);
      c.smoothTime = 0.9;
    } else c.smoothTime = 0.6;
    void c.setLookAt(...p, ...t, true);
    s.applied = key;
    s.idle = 0;
    return;
  }
  if (!autoRotate) return;
  s.idle += dt;
  if (s.idle > 2.5) void c.rotate(dt * 0.06, 0, true);
}

export function Rig({ view, autoRotate, interactive }: { view: [V3, V3]; autoRotate: boolean; interactive: boolean }) {
  const controls = useRef<CameraControlsImpl>(null);
  const state = useRef<State>({ applied: null, idle: 0 });
  const key = `${view[0].join(",")}|${view[1].join(",")}`;

  useFrame((_, dt) => {
    if (controls.current) step(controls.current, state.current, key, view, autoRotate, dt);
  });

  return (
    <CameraControls
      ref={controls}
      makeDefault
      enabled={interactive}
      minDistance={4}
      maxDistance={70}
      minPolarAngle={0.15}
      maxPolarAngle={1.3}
      smoothTime={0.6}
      mouseButtons={{ left: CameraControlsImpl.ACTION.ROTATE, middle: CameraControlsImpl.ACTION.NONE, right: CameraControlsImpl.ACTION.NONE, wheel: CameraControlsImpl.ACTION.NONE }}
      touches={{ one: CameraControlsImpl.ACTION.NONE, two: CameraControlsImpl.ACTION.NONE, three: CameraControlsImpl.ACTION.NONE }}
      onControlStart={() => {
        state.current.idle = -2;
      }}
    />
  );
}
