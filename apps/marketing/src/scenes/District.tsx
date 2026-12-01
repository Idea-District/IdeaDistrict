"use client";

/*
 * The live cozy District. Copied and trimmed from idea-district-app/apps/web/src/features/district/
 * cozy/CozyWorld.tsx, Rooms.tsx and scene/Monument.tsx: the API, context, hover labels and routing
 * are gone; everything is driven by props and the made-up sample in ./sample.ts.
 */
import { Line } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Color, type Group, type Mesh } from "three";

import { corners, emptyBoard, makeBoard, S, type Tile, type XZ } from "./board";
import { Clouds, Countryside, GEO, Inst, type Item } from "./Countryside";
import { C, COZY_SKY } from "./palette";
import { SAMPLE_FOUNDER, SAMPLE_VISIBILITY } from "./sample";
import { initialTexture } from "./textures";
import type { DistrictFocus, Room, TimeOfDay } from "./types";
import { useCanvasTexture } from "./useCanvasTexture";

const LIT = new Color(C.bulb).multiplyScalar(2.4);
const GLOW = new Color(C.ember).multiplyScalar(2.2);
const HALO = new Color(C.ember).multiplyScalar(2.4);
const EMBER = new Color(C.ember);
const WALL = "#f3ead8";
const WOOD = "#a0714f";

/** The board's sun and sky light, with soft shadows. */
export function CozyLights({ tod }: { tod: TimeOfDay }) {
  const l = COZY_SKY[tod];
  return (
    <>
      <hemisphereLight args={[l.sky, l.ground, l.hemi]} />
      <directionalLight
        position={l.pos}
        intensity={l.sunI}
        color={l.sun}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-bias={-0.0004}
        shadow-normalBias={0.03}
        shadow-camera-left={-17}
        shadow-camera-right={17}
        shadow-camera-top={17}
        shadow-camera-bottom={-17}
        shadow-camera-near={1}
        shadow-camera-far={60}
      />
    </>
  );
}

function Mat({ c, rough = 0.9 }: { c: string; rough?: number }) {
  return <meshStandardMaterial flatShading color={c} roughness={rough} />;
}

function Win({ at, evening, w = 0.2, h = 0.22 }: { at: [number, number, number]; evening: boolean; w?: number; h?: number }) {
  return (
    <mesh position={at}>
      <boxGeometry args={[w, h, 0.02]} />
      {evening ? <meshBasicMaterial color={LIT} toneMapped={false} /> : <meshStandardMaterial color="#3e5357" roughness={0.3} />}
    </mesh>
  );
}

function rise(g: Group, t: number) {
  g.children.forEach((p, i) => {
    const k = (t * 0.35 + i / 3) % 1;
    p.position.set(Math.sin(k * 4 + i) * 0.08, k * 1.1, 0);
    p.scale.setScalar(0.08 + k * 0.14);
  });
}

/** Business: a workshop with a smoking chimney. */
function Workshop({ evening }: { evening: boolean }) {
  const smoke = useRef<Group>(null);
  useFrame(({ clock }) => {
    if (smoke.current) rise(smoke.current, clock.elapsedTime);
  });
  return (
    <group>
      <mesh position={[0, 0.47, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.5, 0.95, 1]} />
        <Mat c="#efe0c2" />
      </mesh>
      <mesh position={[0, 0.95, 0]} scale={[1.68, 0.62, 1.18]} geometry={GEO.roof} castShadow>
        <Mat c="#9a5643" />
      </mesh>
      <mesh position={[0.45, 1.3, -0.2]} castShadow>
        <boxGeometry args={[0.18, 0.55, 0.18]} />
        <Mat c="#8a7d74" />
      </mesh>
      <group ref={smoke} position={[0.45, 1.62, -0.2]}>
        {[0, 1, 2].map((i) => (
          <mesh key={i}>
            <icosahedronGeometry args={[1, 0]} />
            <meshStandardMaterial flatShading color="#f4f1ea" transparent opacity={0.75} />
          </mesh>
        ))}
      </group>
      <mesh position={[0, 0.26, 0.505]}>
        <boxGeometry args={[0.3, 0.52, 0.02]} />
        <Mat c={WOOD} />
      </mesh>
      <Win at={[-0.47, 0.55, 0.505]} evening={evening} />
      <Win at={[0.47, 0.55, 0.505]} evening={evening} />
      {[
        [0.95, 0.12, 0.45, 0.24],
        [1.0, 0.36, 0.42, 0.18],
        [0.72, 0.1, 0.62, 0.2],
      ].map(([x, y, z, s], i) => (
        <mesh key={i} position={[x, y, z]} rotation={[0, i * 0.5, 0]} castShadow>
          <boxGeometry args={[s, s, s]} />
          <Mat c={i === 1 ? "#b88a5e" : "#a87b52"} />
        </mesh>
      ))}
    </group>
  );
}

function wave(m: Mesh, t: number) {
  m.rotation.y = Math.sin(t * 2.2) * 0.25;
}

/** Needs & Aspirations: a tall lookout tower, the highest thing in the District. */
function Tower({ evening }: { evening: boolean }) {
  const flag = useRef<Mesh>(null);
  useFrame(({ clock }) => {
    if (flag.current) wave(flag.current, clock.elapsedTime);
  });
  return (
    <group>
      <mesh position={[0, 0.15, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.72, 0.78, 0.3, 8]} />
        <Mat c="#cfc6b4" />
      </mesh>
      <mesh position={[0, 1.2, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.5, 0.58, 1.9, 8]} />
        <Mat c={WALL} />
      </mesh>
      <mesh position={[0, 2.2, 0]} castShadow>
        <cylinderGeometry args={[0.66, 0.6, 0.18, 8]} />
        <Mat c="#cfc6b4" />
      </mesh>
      <mesh position={[0, 2.29, 0]} castShadow>
        <coneGeometry args={[0.74, 1, 8]} />
        <Mat c="#5e6f63" />
      </mesh>
      <mesh position={[0, 3.2, 0]}>
        <cylinderGeometry args={[0.018, 0.018, 0.9, 5]} />
        <Mat c="#5a4a40" />
      </mesh>
      <mesh ref={flag} position={[0, 3.5, 0]}>
        <boxGeometry args={[0.02, 0.22, 0.38]} />
        <Mat c={C.forest} />
      </mesh>
      <mesh position={[0, 0.5, 0.57]}>
        <boxGeometry args={[0.28, 0.5, 0.04]} />
        <Mat c={WOOD} />
      </mesh>
      {[1.05, 1.6].map((y) => (
        <Win key={y} at={[0, y, 0.53]} evening={evening} w={0.14} h={0.26} />
      ))}
      <Win at={[0.4, 1.35, 0.36]} evening={evening} w={0.14} h={0.26} />
    </group>
  );
}

/** Progress: a glasshouse. Each experiment is a plant growing inside. */
function Glasshouse({ evening }: { evening: boolean }) {
  const spots = useMemo(() => Array.from({ length: 8 }, (_, i) => [((i % 4) - 1.5) * 0.32, (Math.floor(i / 4) - 0.5) * 0.28] as const), []);
  return (
    <group>
      <mesh position={[0, 0.06, 0]} receiveShadow castShadow>
        <boxGeometry args={[1.6, 0.12, 1.1]} />
        <Mat c={WOOD} />
      </mesh>
      <mesh position={[0, 0.52, 0]}>
        <boxGeometry args={[1.5, 0.8, 1]} />
        <meshPhysicalMaterial color="#e3f3f0" roughness={0.08} transparent opacity={0.32} clearcoat={1} depthWrite={false} />
      </mesh>
      <mesh position={[0, 0.92, 0]} scale={[1.56, 0.5, 1.08]} geometry={GEO.roof}>
        <meshPhysicalMaterial color="#e3f3f0" roughness={0.08} transparent opacity={0.36} clearcoat={1} depthWrite={false} />
      </mesh>
      {[
        [-0.75, -0.5],
        [0.75, -0.5],
        [-0.75, 0.5],
        [0.75, 0.5],
      ].map(([x, z]) => (
        <mesh key={`${x}${z}`} position={[x, 0.52, z]}>
          <boxGeometry args={[0.04, 0.8, 0.04]} />
          <Mat c="#f7f7ef" />
        </mesh>
      ))}
      {spots.map(([x, z], i) => (
        <mesh key={i} position={[x, 0.12, z]} scale={[0.11, 0.18 + (i % 3) * 0.06, 0.11]} geometry={GEO.blob} castShadow>
          <Mat c={i % 2 ? "#5f9f55" : "#82b95c"} />
        </mesh>
      ))}
      {evening ? <pointLight position={[0, 0.8, 0]} intensity={2} distance={2.6} color={C.bulb} /> : null}
    </group>
  );
}

/** Capabilities: a small library with columns at the front. */
function Library({ evening }: { evening: boolean }) {
  return (
    <group>
      <mesh position={[0, 0.06, 0.1]} receiveShadow castShadow>
        <boxGeometry args={[1.9, 0.12, 1.3]} />
        <Mat c="#d9d0bd" />
      </mesh>
      <mesh position={[0, 0.54, -0.1]} castShadow receiveShadow>
        <boxGeometry args={[1.7, 0.85, 0.9]} />
        <Mat c="#ece4d4" />
      </mesh>
      <group position={[0, 0.97, -0.1]} scale={[1, 1, 0.58]}>
        <mesh rotation={[0, Math.PI / 4, 0]} castShadow>
          <coneGeometry args={[1.32, 0.55, 4]} />
          <Mat c="#6f5a52" />
        </mesh>
      </group>
      {[-0.6, -0.2, 0.2, 0.6].map((x) => (
        <mesh key={x} position={[x, 0.52, 0.55]} castShadow>
          <cylinderGeometry args={[0.055, 0.065, 0.8, 8]} />
          <Mat c="#f7f3ea" />
        </mesh>
      ))}
      <mesh position={[0, 0.95, 0.5]} castShadow>
        <boxGeometry args={[1.62, 0.08, 0.4]} />
        <Mat c="#e2d9c6" />
      </mesh>
      <mesh position={[0, 0.4, 0.36]}>
        <boxGeometry args={[0.32, 0.56, 0.02]} />
        <Mat c={WOOD} />
      </mesh>
      <Win at={[-0.55, 0.6, 0.36]} evening={evening} w={0.18} h={0.3} />
      <Win at={[0.55, 0.6, 0.36]} evening={evening} w={0.18} h={0.3} />
    </group>
  );
}

/** Journey: stepping stones across the tile, one for every milestone, lit by little lamps. */
function Trail({ evening }: { evening: boolean }) {
  const n = 6;
  const stones = useMemo(
    () =>
      Array.from({ length: n }, (_, i) => {
        const t = i / (n - 1);
        return [Math.sin(t * Math.PI * 1.6) * 0.55, -1 + t * 2.0] as const;
      }),
    [],
  );
  return (
    <group>
      {stones.map(([x, z], i) => (
        <mesh key={i} position={[x, 0.02, z]} rotation={[0, i, 0]} receiveShadow>
          <cylinderGeometry args={[0.15, 0.17, 0.05, 7]} />
          <Mat c={i === n - 1 ? "#c9bfae" : "#d8d0c0"} />
        </mesh>
      ))}
      {stones
        .filter((_, i) => i % 2 === 1)
        .map(([x, z], i) => (
          <group key={i} position={[x + 0.3, 0, z]}>
            <mesh position={[0, 0.25, 0]}>
              <cylinderGeometry args={[0.018, 0.022, 0.5, 5]} />
              <Mat c="#4b4038" />
            </mesh>
            <mesh position={[0, 0.53, 0]}>
              <boxGeometry args={[0.08, 0.09, 0.08]} />
              {evening ? <meshBasicMaterial color={LIT} toneMapped={false} /> : <Mat c="#f2e3c2" />}
            </mesh>
          </group>
        ))}
      {[-0.42, 0.42].map((x) => (
        <mesh key={x} position={[x + stones[n - 1][0], 0.45, stones[n - 1][1] - 0.15]} castShadow>
          <boxGeometry args={[0.08, 0.9, 0.08]} />
          <Mat c="#7a5c44" />
        </mesh>
      ))}
      <mesh position={[stones[n - 1][0], 0.92, stones[n - 1][1] - 0.15]} castShadow>
        <boxGeometry args={[1, 0.1, 0.12]} />
        <Mat c="#7a5c44" />
      </mesh>
    </group>
  );
}

/** Privacy you can see, round the edge of the tile: a hedge (only you), a low fence (connections), open (community). */
function Edge({ tile, audience }: { tile: Tile; audience: "private" | "connections" | "community" }) {
  const items = useMemo(() => {
    if (audience === "community") return [] as Item[];
    const cs = corners(tile.x, tile.z, S * 0.9);
    const toC = Math.atan2(-tile.z, -tile.x);
    const out: Item[] = [];
    for (let k = 0; k < 6; k++) {
      const [ax, az] = cs[k];
      const [bx, bz] = cs[(k + 1) % 6];
      const mid = Math.atan2((az + bz) / 2 - tile.z, (ax + bx) / 2 - tile.x);
      const off = Math.abs(Math.atan2(Math.sin(mid - toC), Math.cos(mid - toC)));
      if (off < 0.6) continue; // the gate
      const count = audience === "private" ? 6 : 7;
      for (let i = 0; i < count; i++) {
        const t = (i + 0.5) / count;
        const x = ax + (bx - ax) * t;
        const z = az + (bz - az) * t;
        out.push(
          audience === "private"
            ? { p: [x, -0.05, z], s: [0.17, 0.2, 0.17], r: i + k, c: i % 3 ? "#4f7f45" : "#5a8c4c" }
            : { p: [x, 0, z], s: [0.045, 0.26, 0.045], c: "#f7f3ea" },
        );
      }
    }
    return out;
  }, [tile, audience]);
  return <Inst geo={audience === "private" ? GEO.blob : GEO.box} items={items} />;
}

const MARKER_Y: Record<Room, number> = { business: 2.7, needs: 4.3, progress: 2.5, capabilities: 2.5, journey: 2.2 };

function spin(m: Mesh, t: number, dt: number, y: number) {
  m.position.y = y + Math.sin(t * 2) * 0.12;
  m.rotation.y += dt * 1.4;
}

/** The Persimmon pixel block floating over whatever the picture is pointing at. */
function Marker({ at }: { at: [number, number, number] }) {
  const m = useRef<Mesh>(null);
  useFrame(({ clock }, dt) => {
    if (m.current) spin(m.current, clock.elapsedTime, dt, at[1]);
  });
  return (
    <mesh ref={m} position={at} rotation={[0.6, 0.6, 0]}>
      <boxGeometry args={[0.42, 0.42, 0.42]} />
      <meshBasicMaterial color={GLOW} toneMapped={false} />
    </mesh>
  );
}

function RoomTile({ tile, room, evening }: { tile: Tile; room: Room; evening: boolean }) {
  const face = Math.atan2(-tile.x, -tile.z);
  let body: ReactNode;
  if (room === "business") body = <Workshop evening={evening} />;
  else if (room === "needs") body = <Tower evening={evening} />;
  else if (room === "progress") body = <Glasshouse evening={evening} />;
  else if (room === "capabilities") body = <Library evening={evening} />;
  else body = <Trail evening={evening} />;
  return (
    <>
      <group position={[tile.x, 0, tile.z]} rotation={[0, face, 0]}>
        {body}
      </group>
      <Edge tile={tile} audience={SAMPLE_VISIBILITY[room]} />
    </>
  );
}

/** A plain stone round for the ID to stand on, in the board's style (from cozy/CozyWorld.tsx). */
function StonePlinth() {
  return (
    <mesh position={[0, 0.25, 0]} castShadow receiveShadow>
      <cylinderGeometry args={[1.15, 1.3, 0.5, 8]} />
      <meshStandardMaterial flatShading color="#d9d0bd" roughness={1} />
    </mesh>
  );
}

function turn(crown: Mesh | null, halo: Mesh | null, t: number, dt: number, top: number) {
  if (crown) {
    crown.rotation.y += dt * 0.6;
    crown.position.y = top + Math.sin(t * 1.5) * 0.08;
  }
  if (halo) halo.rotation.z += dt * 0.25;
}

/** The ID: a Persimmon pixel monument in the plaza, the founder's initial turning at the top. */
function Monument({ built }: { built: boolean }) {
  const crown = useRef<Mesh>(null);
  const halo = useRef<Mesh>(null);
  const levels = 5;
  const face = useCanvasTexture(() => initialTexture(SAMPLE_FOUNDER.initial), SAMPLE_FOUNDER.initial);
  const blocks = useMemo(() => {
    const out: [number, number, number][] = [];
    for (let lv = 0; lv < levels; lv++) {
      const n = Math.max(1, 3 - Math.floor(lv / 2));
      for (let x = 0; x < n; x++)
        for (let z = 0; z < n; z++) {
          if (lv > 0 && (x + z + lv) % 4 === 0 && n > 1) continue;
          out.push([(x - (n - 1) / 2) * 0.42, 0.75 + lv * 0.42, (z - (n - 1) / 2) * 0.42]);
        }
    }
    return out;
  }, []);
  const top = 0.75 + levels * 0.42 + 0.45;
  useFrame(({ clock }, dt) => turn(crown.current, halo.current, clock.elapsedTime, dt, top));
  return (
    <group>
      <StonePlinth />
      {built ? (
        <>
          <mesh position={[0, 0.52, 0]} receiveShadow>
            <cylinderGeometry args={[1.05, 1.05, 0.06, 40]} />
            <meshStandardMaterial color={C.ink} roughness={0.5} />
          </mesh>
          {blocks.map((p, i) => (
            <mesh key={i} position={p} castShadow receiveShadow>
              <boxGeometry args={[0.4, 0.4, 0.4]} />
              <meshStandardMaterial color={EMBER} roughness={0.45} emissive={C.ember} emissiveIntensity={0.18} />
            </mesh>
          ))}
          <mesh ref={crown} position={[0, top, 0]} castShadow>
            <boxGeometry args={[0.62, 0.62, 0.62]} />
            <meshStandardMaterial map={face} roughness={0.4} emissive={C.ember} emissiveIntensity={0.25} />
          </mesh>
          <mesh ref={halo} position={[0, top, 0]} rotation={[Math.PI / 2.4, 0, 0]}>
            <torusGeometry args={[0.85, 0.018, 8, 64]} />
            <meshBasicMaterial color={HALO} toneMapped={false} />
          </mesh>
          <pointLight position={[0, top, 1.6]} intensity={4} distance={6} color={C.bulb} />
        </>
      ) : null}
    </group>
  );
}

function bob(g: Group, t: number) {
  g.children.forEach((c, i) => {
    c.position.y = 0.75 + Math.sin(t * 1.2 + i * 2) * 0.12;
    c.rotation.y = Math.sin(t * 0.4 + i) * 0.3;
  });
}

/** Gaps in the board where no tile has been laid yet. A ghost tile hovers over each. */
function EmptySlots({ slots }: { slots: XZ[] }) {
  const ghosts = useRef<Group>(null);
  useFrame(({ clock }) => {
    if (ghosts.current) bob(ghosts.current, clock.elapsedTime);
  });
  const outline = (x: number, z: number) => [...corners(x, z, S * 0.93), corners(x, z, S * 0.93)[0]].map(([a, b]) => [a, 0.02, b] as [number, number, number]);
  return (
    <group>
      {slots.map(([x, z], i) => (
        <group key={i}>
          <Line points={outline(x, z)} color={C.emberLight} lineWidth={2} dashed dashSize={0.25} gapSize={0.18} />
          <mesh position={[x, -0.4, z]} rotation={[0, Math.PI / 6, 0]}>
            <cylinderGeometry args={[S * 0.97, S * 0.97, 0.02, 6]} />
            <meshStandardMaterial color="#000000" transparent opacity={0.12} />
          </mesh>
        </group>
      ))}
      <group ref={ghosts}>
        {slots.map(([x, z], i) => (
          <group key={i} position={[x, 0.75, z]}>
            <mesh rotation={[0, Math.PI / 6, 0]}>
              <cylinderGeometry args={[S * 0.8, S * 0.8, 0.14, 6]} />
              <meshStandardMaterial color="#fbf8ef" transparent opacity={0.55} roughness={1} depthWrite={false} />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
}

function fall(g: Group, t: number) {
  // Lift, hang, drop into place, rest; then again.
  const k = (t % 5) / 5;
  const y = k < 0.35 ? 3 : k < 0.6 ? 3 * (1 - (k - 0.35) / 0.25) ** 2 : 0;
  g.position.y = y;
}

/** A new tile being laid in an empty slot: learn and update. */
function NewTile({ at }: { at: XZ }) {
  const g = useRef<Group>(null);
  const items = useMemo<Item[]>(() => [{ p: [at[0], 0, at[1]], s: [1, 1, 1], c: "#9b7653" }], [at]);
  const tops = useMemo<Item[]>(() => [{ p: [at[0], 0, at[1]], s: [1, 1, 1], c: "#a6cc72" }], [at]);
  const outline = useMemo(() => [...corners(at[0], at[1], S * 0.97), corners(at[0], at[1], S * 0.97)[0]].map(([a, b]) => [a, 0.03, b] as [number, number, number]), [at]);
  useFrame(({ clock }) => {
    if (g.current) fall(g.current, clock.elapsedTime);
  });
  return (
    <>
      <Line points={outline} color={C.emberLight} lineWidth={2} dashed dashSize={0.25} gapSize={0.18} />
      <group ref={g}>
        <Inst geo={GEO.side} items={items} />
        <Inst geo={GEO.cap} items={tops} shadow={false} />
        <Line points={outline} color={C.ember} lineWidth={3} />
        <mesh position={[at[0] + 0.3, 0, at[1] - 0.2]} scale={[0.36, 0.42, 0.36]} geometry={GEO.blob} castShadow>
          <Mat c="#82b95c" />
        </mesh>
      </group>
    </>
  );
}

/** Lays the board ring by ring, rests, then starts again. */
function useGrowth(on: boolean, max: number) {
  const [ring, setRing] = useState(on ? 0 : max);
  useEffect(() => {
    if (!on) return;
    const id = window.setInterval(() => setRing((r) => (r >= max + 6 ? 0 : r + 1)), 450);
    return () => window.clearInterval(id);
  }, [on, max]);
  return on ? Math.min(ring, max) : max;
}

/** The whole District board, as each picture needs it. */
export function DistrictWorld({ variant = "full", focus = "overview", tod = "afternoon" }: { variant?: "full" | "empty" | "grow" | "newtile"; focus?: DistrictFocus; tod?: TimeOfDay }) {
  const board = useMemo(() => {
    if (variant === "empty") return { tiles: emptyBoard(), slots: [] as XZ[] };
    return makeBoard(variant === "newtile" ? 1 : 2);
  }, [variant]);
  const ring = useGrowth(variant === "grow", 6);
  const tiles = useMemo(() => (variant === "grow" ? board.tiles.filter((t) => t.d <= ring) : board.tiles), [board, ring, variant]);
  const evening = tod === "evening";
  const rooms = tiles.filter((t) => t.kind === "room" && t.room);
  const focusTile = focus !== "overview" && focus !== "id" && focus !== "industries" ? rooms.find((t) => t.room === focus) : null;
  return (
    <>
      <CozyLights tod={tod} />
      {evening ? <pointLight position={[0, 2.5, 3]} intensity={6} distance={9} color={C.bulb} /> : null}
      <Countryside tiles={variant === "empty" ? tiles.map((t) => ({ ...t, kind: t.kind === "plaza" ? ("plaza" as const) : ("room" as const) })) : tiles} evening={evening} />
      <Monument built={variant !== "empty"} />
      {variant === "empty" ? null : rooms.map((t) => <RoomTile key={t.key} tile={t} room={t.room!} evening={evening} />)}
      {variant === "full" || variant === "grow" ? <EmptySlots slots={variant === "grow" && ring < 6 ? [] : board.slots} /> : null}
      {variant === "newtile" && board.slots[0] ? <NewTile at={board.slots[0]} /> : null}
      {focusTile ? <Marker at={[focusTile.x, MARKER_Y[focusTile.room!], focusTile.z]} /> : null}
      {focus === "id" ? <Marker at={[0, 5, 0]} /> : null}
      <Clouds evening={evening} />
    </>
  );
}
