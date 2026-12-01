"use client";

/*
 * The live founder islands on a faceted sea. Copied and trimmed from idea-district-app/apps/web/src/
 * features/people/cozy/CozyIslands.tsx and features/district/cozy/CozySea.tsx: no names, API or
 * context; a fictional archipelago from ./board.ts (archipelago()).
 */
import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import { BufferAttribute, Color, DoubleSide, PlaneGeometry, type Group } from "three";

import { archipelago, HARBOUR, hash, HOME_R, islandCells, type Link, type V3, type XZ } from "./board";
import { GEO, Inst, type Item } from "./Countryside";
import { CozyLights } from "./District";
import { C } from "./palette";
import { SAMPLE_FOUNDER } from "./sample";
import { initialTexture } from "./textures";
import type { TimeOfDay } from "./types";
import { useCanvasTexture } from "./useCanvasTexture";

const TOP = 0.25;
const LAMP = new Color(C.bulb).multiplyScalar(2.6);
const ROOFS = ["#9a5643", "#7f6a63", "#5e6f63", "#a8664c", "#6f5a52", "#8a4f3d"];
const WATER: Record<TimeOfDay, string> = { morning: "#6fb3c4", afternoon: "#64aec2", evening: "#4a74a0" };

function Mat({ c, rough = 0.9 }: { c: string; rough?: number }) {
  return <meshStandardMaterial flatShading color={c} roughness={rough} />;
}

/** Gentle swell: each corner of the faceted sea rises and falls on its own. */
function swell(geo: PlaneGeometry, base: Float32Array, t: number) {
  const p = geo.attributes.position as BufferAttribute;
  for (let i = 0; i < p.count; i++) {
    const x = base[i * 3];
    const y = base[i * 3 + 1];
    p.setZ(i, Math.sin(x * 0.45 + t * 0.9) * 0.09 + Math.cos(y * 0.38 + t * 0.7) * 0.08 + Math.sin((x + y) * 0.9 + t * 1.3) * 0.03);
  }
  p.needsUpdate = true;
  geo.computeVertexNormals();
}

function Sea({ tod, size }: { tod: TimeOfDay; size: number }) {
  const { geo, base } = useMemo(() => {
    const g = new PlaneGeometry(size, size, 60, 60);
    return { geo: g, base: Float32Array.from(g.attributes.position.array as Float32Array) };
  }, [size]);
  const last = useRef(0);
  useFrame(({ clock }) => {
    if (clock.elapsedTime - last.current < 1 / 20) return;
    last.current = clock.elapsedTime;
    swell(geo, base, clock.elapsedTime);
  });
  return (
    <mesh geometry={geo} position={[0, -0.35, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <meshStandardMaterial flatShading color={WATER[tod]} roughness={0.35} metalness={0.05} />
    </mesh>
  );
}

/** An island of hexagon tiles: earthy slabs dipping into the sea, sandy edges, meadow and woods. */
function HexIsland({ rings, t, seed, keep = [] }: { rings: number; t: number; seed: number; keep?: { at: XZ; r: number }[] }) {
  const k = t / 1.5;
  const { sides, tops, trunks, pines, crowns } = useMemo(() => {
    const cs = islandCells(rings, t, seed);
    const sides: Item[] = [];
    const tops: Item[] = [];
    const trunks: Item[] = [];
    const pines: Item[] = [];
    const crowns: Item[] = [];
    const free = (x: number, z: number) => keep.every((p) => Math.hypot(x - p.at[0], z - p.at[1]) > p.r);
    cs.forEach((c, i) => {
      const h = (n: number) => hash(c.x + seed * 3.1, c.z - seed, n);
      sides.push({ p: [c.x, TOP, c.z], s: [k, 1, k], c: h(1) < 0.5 ? "#9b7653" : "#8a6747" });
      const sand = c.d === rings && h(2) < 0.3;
      tops.push({ p: [c.x, TOP, c.z], s: [k, 1, k], c: sand ? "#ead9a6" : h(3) < 0.5 ? "#a6cc72" : "#93c066" });
      if (sand) return;
      const n = h(4) < 0.45 ? 2 + Math.floor(h(5) * 3) : h(4) < 0.7 ? 1 : 0;
      for (let j = 0; j < n; j++) {
        const a = h(10 + j) * Math.PI * 2;
        const rr = Math.sqrt(h(20 + j)) * t * 0.65;
        const x = c.x + Math.cos(a) * rr;
        const z = c.z + Math.sin(a) * rr;
        if (!free(x, z)) continue;
        const s = (0.7 + h(30 + j) * 0.4) * Math.max(0.75, k * 1.1);
        trunks.push({ p: [x, TOP, z], s: [0.08 * s, 0.32 * s, 0.08 * s], c: "#7a5a40" });
        if (h(40 + j) < 0.55) {
          pines.push({ p: [x, TOP + 0.2 * s, z], s: [0.36 * s, 0.75 * s, 0.36 * s], r: a, c: i % 2 ? "#3f7a50" : "#4a8757" });
          pines.push({ p: [x, TOP + 0.6 * s, z], s: [0.26 * s, 0.55 * s, 0.26 * s], r: a * 2, c: "#356d48" });
        } else crowns.push({ p: [x, TOP + 0.16 * s, z], s: [0.34 * s, 0.38 * s, 0.34 * s], r: a, c: h(50 + j) < 0.2 ? "#d7a446" : "#6fae5a" });
      }
    });
    return { sides, tops, trunks, pines, crowns };
  }, [rings, t, seed, k, keep]);
  return (
    <group>
      <Inst geo={GEO.side} items={sides} />
      <Inst geo={GEO.cap} items={tops} shadow={false} />
      <Inst geo={GEO.trunk} items={trunks} />
      <Inst geo={GEO.cone} items={pines} />
      <Inst geo={GEO.blob} items={crowns} />
    </group>
  );
}

function Cottage({ at, roof, s = 1, lit, rot = 0 }: { at: XZ; roof: string; s?: number; lit: boolean; rot?: number }) {
  return (
    <group position={[at[0], TOP, at[1]]} rotation={[0, rot, 0]} scale={s}>
      <mesh position={[0, 0.3, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.85, 0.6, 0.62]} />
        <Mat c="#f3ead8" />
      </mesh>
      <mesh position={[0, 0.6, 0]} scale={[0.98, 0.42, 0.76]} geometry={GEO.roof} castShadow>
        <Mat c={roof} />
      </mesh>
      <mesh position={[-0.18, 0.2, 0.315]}>
        <boxGeometry args={[0.18, 0.36, 0.02]} />
        <Mat c="#7a5a40" />
      </mesh>
      <mesh position={[0.2, 0.34, 0.315]}>
        <boxGeometry args={[0.18, 0.16, 0.02]} />
        {lit ? <meshBasicMaterial color={LAMP} toneMapped={false} /> : <meshStandardMaterial color="#3e5357" roughness={0.3} />}
      </mesh>
    </group>
  );
}

const HOME_KEEP: { at: XZ; r: number }[] = [
  { at: [0, 0], r: 1.1 },
  { at: [-1.7, -0.9], r: 0.8 },
  { at: [1.6, -1.2], r: 0.7 },
];
const OTHER_KEEP: { at: XZ; r: number }[] = [
  { at: [-0.3, 0.1], r: 0.7 },
  { at: [0.75, -0.6], r: 0.5 },
];

function spin(m: { rotation: { y: number } }, dt: number) {
  m.rotation.y += dt * 0.6;
}

/** Your island: the Persimmon ID tower in the middle, two cottages, woods round about. */
function HomeIsland({ at, evening }: { at: XZ; evening: boolean }) {
  const crown = useRef<Group>(null);
  const face = useCanvasTexture(() => initialTexture(SAMPLE_FOUNDER.initial), SAMPLE_FOUNDER.initial);
  useFrame((_, dt) => {
    if (crown.current) spin(crown.current, dt);
  });
  return (
    <group position={[at[0], 0, at[1]]}>
      <HexIsland rings={2} t={0.92} seed={3} keep={HOME_KEEP} />
      <mesh position={[0, TOP + 0.12, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.85, 0.95, 0.24, 8]} />
        <Mat c="#d9d0bd" />
      </mesh>
      {[0, 1, 2].map((lv) => (
        <mesh key={lv} position={[0, TOP + 0.49 + lv * 0.5, 0]} castShadow>
          <boxGeometry args={[1 - lv * 0.25, 0.5, 1 - lv * 0.25]} />
          <meshStandardMaterial flatShading color={C.ember} roughness={0.5} emissive={C.ember} emissiveIntensity={0.15} />
        </mesh>
      ))}
      <group ref={crown} position={[0, TOP + 2.3, 0]}>
        <mesh castShadow>
          <boxGeometry args={[0.55, 0.55, 0.55]} />
          <meshStandardMaterial map={face} emissive={C.ember} emissiveIntensity={0.25} />
        </mesh>
      </group>
      <Cottage at={[-1.7, -0.9]} roof={C.forest} lit={evening} rot={0.5} />
      <Cottage at={[1.6, -1.2]} roof="#5e6f63" s={0.85} lit={evening} rot={-0.4} />
      <pointLight position={[0, 2.4, 1.2]} intensity={evening ? 3 : 1.5} distance={5} color={C.bulb} />
    </group>
  );
}

function OtherIsland({ at, rings, t, seed, evening }: { at: XZ; rings: number; t: number; seed: number; evening: boolean }) {
  return (
    <group position={[at[0], 0, at[1]]}>
      <HexIsland rings={rings} t={t} seed={seed} keep={OTHER_KEEP} />
      <Cottage at={[-0.3, 0.1]} roof={ROOFS[seed % ROOFS.length]} lit={evening} rot={seed * 0.7} />
      <Cottage at={[0.75, -0.6]} roof={ROOFS[(seed + 2) % ROOFS.length]} s={0.7} lit={evening && seed % 2 === 0} rot={-seed * 0.5} />
    </group>
  );
}

function build(g: Group, state: { built: number }, dt: number, n: number) {
  state.built = Math.min(1.25, state.built + dt * 0.35);
  // Build, hold a moment, then start again so the picture keeps telling its story.
  if (state.built >= 1.25) state.built = 0;
  g.children.forEach((m, i) => {
    m.visible = i / n <= state.built;
  });
}

/** A plank bridge between two shores. It builds itself plank by plank. */
function Bridge({ link, grow }: { link: Link; grow: boolean }) {
  const planks = useRef<Group>(null);
  const state = useRef({ built: grow ? 0 : 1 });
  const dx = link.to[0] - link.from[0];
  const dz = link.to[1] - link.from[1];
  const len = Math.hypot(dx, dz);
  const start = link.fromR;
  const end = len - link.toR;
  const n = Math.max(2, Math.floor((end - start) / 0.36));
  const angle = Math.atan2(dx, dz);
  useFrame((_, dt) => {
    if (grow && planks.current) build(planks.current, state.current, dt, n);
  });
  return (
    <group position={[link.from[0], 0, link.from[1]]} rotation={[0, angle, 0]}>
      <group ref={planks}>
        {Array.from({ length: n }, (_, i) => {
          const d = start + (i / (n - 1)) * (end - start);
          const sag = Math.sin((i / (n - 1)) * Math.PI) * -0.1;
          return (
            <mesh key={i} position={[0, TOP - 0.02 + sag, d]} castShadow receiveShadow>
              <boxGeometry args={[0.8, 0.06, 0.3]} />
              <Mat c={i % 3 ? "#c9a77c" : "#b48a66"} />
            </mesh>
          );
        })}
      </group>
      {[-0.4, 0.4].map((x) => (
        <mesh key={x} position={[x, TOP + 0.3, (start + end) / 2]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.018, 0.018, end - start, 5]} />
          <Mat c="#d8c7a6" />
        </mesh>
      ))}
    </group>
  );
}

function rock(g: Group, t: number, i: number, y: number) {
  g.position.y = y + Math.sin(t * 1.2 + i) * 0.04;
  g.rotation.z = Math.sin(t * 0.9 + i) * 0.05;
}

/** A little sailing boat at anchor, flying a flag. */
function Boat({ at, flag, i }: { at: V3; flag: string; i: number }) {
  const g = useRef<Group>(null);
  useFrame(({ clock }) => {
    if (g.current) rock(g.current, clock.elapsedTime, i, at[1]);
  });
  return (
    <group ref={g} position={at} rotation={[0, i * 0.3, 0]}>
      <mesh position={[0, 0.3, 0]} rotation={[Math.PI, 0, 0]} scale={[1.1, 0.3, 0.42]} geometry={GEO.roof} castShadow>
        <Mat c={i % 2 ? "#8a5d3d" : "#f3ead8"} />
      </mesh>
      <mesh position={[0, 0.31, 0]}>
        <boxGeometry args={[1.0, 0.03, 0.36]} />
        <Mat c="#c9a77c" />
      </mesh>
      <mesh position={[0.05, 0.85, 0]}>
        <cylinderGeometry args={[0.02, 0.025, 1.1, 5]} />
        <Mat c="#5a4a40" />
      </mesh>
      <mesh position={[-0.13, 0.75, 0]} scale={[1, 1, 0.08]} castShadow>
        <coneGeometry args={[0.3, 0.75, 3]} />
        <Mat c="#fbf8ef" />
      </mesh>
      <mesh position={[0.18, 1.33, 0]}>
        <planeGeometry args={[0.28, 0.16]} />
        <meshStandardMaterial color={flag} side={DoubleSide} roughness={0.9} emissive={flag} emissiveIntensity={0.15} />
      </mesh>
    </group>
  );
}

const FLAGS = [C.ember, "#c9a227", C.forest2, C.cream];

/** Opportunities: little boats moored at your jetty. */
function Harbour() {
  const angle = Math.atan2(HARBOUR[0], HARBOUR[1]);
  return (
    <group rotation={[0, angle, 0]}>
      {Array.from({ length: 16 }, (_, i) => (
        <mesh key={i} position={[0, TOP - 0.03, HOME_R - 0.4 + i * 0.4]} castShadow receiveShadow>
          <boxGeometry args={[1.1, 0.07, 0.36]} />
          <Mat c={i % 3 ? "#c9a77c" : "#b48a66"} />
        </mesh>
      ))}
      {[HOME_R + 0.6, HOME_R + 1.8, HOME_R + 3].map((d) =>
        [-0.55, 0.55].map((x) => (
          <mesh key={`${d}${x}`} position={[x, -0.05, d]}>
            <cylinderGeometry args={[0.06, 0.07, 0.7, 6]} />
            <Mat c="#7a5c44" />
          </mesh>
        )),
      )}
      {FLAGS.map((f, i) => (
        <Boat key={i} at={[i % 2 ? 1.5 : -1.5, -0.4, HOME_R + 1.4 + Math.floor(i / 2) * 1.9]} flag={f} i={i} />
      ))}
    </group>
  );
}

export function IslandsWorld({ mode, tod }: { mode: "two" | "many" | "harbour" | "home"; tod: TimeOfDay }) {
  const { islands, links } = useMemo(() => archipelago(mode), [mode]);
  const evening = tod === "evening";
  return (
    <>
      <CozyLights tod={tod} />
      <Sea tod={tod} size={mode === "many" ? 160 : 120} />
      {islands.map((p, i) => (p.home ? <HomeIsland key={i} at={p.at} evening={evening} /> : <OtherIsland key={i} at={p.at} rings={p.rings} t={p.t} seed={p.seed} evening={evening} />))}
      {links.map((l, i) => (
        <Bridge key={i} link={l} grow={mode === "two"} />
      ))}
      {mode === "harbour" ? <Harbour /> : null}
    </>
  );
}
