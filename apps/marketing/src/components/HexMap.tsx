/**
 * HexMap: a flat SVG picture of the same boards the live scenes use, drawn from src/scenes/board.ts.
 * It is what shows before 3D loads, when WebGL is missing, when the visitor prefers reduced motion,
 * and on small or slow phones, so every scene has a real, crisp picture behind it.
 *
 * Projection: looking from the front and above. A world point (x, z) lands at (x, z·K) and heights go
 * straight up the page. Tiles are drawn back to front so nearer things overlap further ones.
 */
import type { CSSProperties, ReactNode } from "react";

import { archipelago, BUILDINGS, cafeBoard, corners, emptyBoard, hash, HARBOUR, HOME_R, islandCells, makeBoard, onTile, S, type Tile, type XZ } from "@/scenes/board";
import { backgroundFor, type Room, type SceneSpec } from "@/scenes/types";

const K = 0.6; // how flat the ground looks
const SLAB = 0.55; // how thick a tile looks
const TOP_R = S * 0.95;

const TOP: Record<Tile["kind"], [string, string]> = {
  meadow: ["#a6cc72", "#8fbd63"],
  village: ["#b2d17d", "#9cc56c"],
  room: ["#b7d585", "#a8cc76"],
  forest: ["#77a65a", "#6a9a52"],
  field: ["#e4c66f", "#d9b65c"],
  water: ["#6bb3c6", "#64aec2"],
  path: ["#a6cc72", "#9cc56c"],
  plaza: ["#e6dfcd", "#ddd4bf"],
};
const PINE = ["#3f7a50", "#4a8757", "#356d48"];
const ROUND = ["#6fae5a", "#82b95c", "#5f9f55", "#94c25f"];
const FLOWER = ["#fdfaf0", "#f6d65a", "#f3a6b8", "#c9b3e6"];
const ROOFS = ["#9a5643", "#7f6a63", "#5e6f63", "#a8664c"];
const EMBER = "#ff6038";
const EMBER_LIGHT = "#ff8566";
const EMBER_DEEP = "#b83a17";

const n = (v: number) => Math.round(v * 100) / 100;
const pts = (p: XZ[]) => p.map(([a, b]) => `${n(a)},${n(b)}`).join(" ");
const P = (x: number, z: number): XZ => [x, z * K];

/* ---------- Small drawing helpers (base point at screen X, Y; heights go up) ---------- */

function Box({ X, Y, w, h, d, front, top }: { X: number; Y: number; w: number; h: number; d: number; front: string; top: string }) {
  return (
    <>
      <polygon points={pts([[X - w / 2, Y - h], [X + w / 2, Y - h], [X + w / 2, Y - h - d * K], [X - w / 2, Y - h - d * K]])} fill={top} />
      <rect x={n(X - w / 2)} y={n(Y - h)} width={n(w)} height={n(h)} fill={front} />
    </>
  );
}

function Pine({ X, Y, s, c }: { X: number; Y: number; s: number; c: string }) {
  return (
    <>
      <rect x={n(X - 0.04 * s)} y={n(Y - 0.2 * s)} width={n(0.08 * s)} height={n(0.2 * s)} fill="#7a5a40" />
      <polygon points={pts([[X - 0.32 * s, Y - 0.15 * s], [X + 0.32 * s, Y - 0.15 * s], [X, Y - 1.05 * s]])} fill={c} />
    </>
  );
}

function Round({ X, Y, s, c }: { X: number; Y: number; s: number; c: string }) {
  return (
    <>
      <rect x={n(X - 0.04 * s)} y={n(Y - 0.3 * s)} width={n(0.08 * s)} height={n(0.3 * s)} fill="#7a5a40" />
      <circle cx={n(X)} cy={n(Y - 0.5 * s)} r={n(0.3 * s)} fill={c} />
    </>
  );
}

function House({ X, Y, k, glow }: { X: number; Y: number; k: number; glow: boolean }) {
  const w = 0.6 + k * 0.2;
  return (
    <>
      <rect x={n(X - w / 2)} y={n(Y - 0.34)} width={n(w)} height={0.34} fill="#f3ead8" />
      <polygon points={pts([[X - w / 2 - 0.06, Y - 0.34], [X + w / 2 + 0.06, Y - 0.34], [X, Y - 0.66]])} fill={ROOFS[Math.floor(k * 40) % ROOFS.length]} />
      <rect x={n(X - 0.06)} y={n(Y - 0.24)} width={0.12} height={0.12} fill={glow ? "#ffd79a" : "#3e5357"} />
    </>
  );
}

function hexTop(x: number, z: number, r = TOP_R): XZ[] {
  return corners(x, z, r).map(([a, b]) => P(a, b));
}
function hexSide(x: number, z: number, slab = SLAB, r = TOP_R): XZ[] {
  const c = hexTop(x, z, r);
  // The front half of the hexagon (corners 0..3 face the viewer), pulled down by the slab.
  return [c[0], c[1], c[2], c[3], [c[3][0], c[3][1] + slab], [c[2][0], c[2][1] + slab], [c[1][0], c[1][1] + slab], [c[0][0], c[0][1] + slab]];
}

/** A Persimmon pixel block floating over what the picture is pointing at. */
function Marker({ X, Y }: { X: number; Y: number }) {
  const s = 0.42;
  return <polygon points={pts([[X, Y - s], [X + s, Y], [X, Y + s], [X - s, Y]])} fill={EMBER} stroke="#191919" strokeWidth={0.06} />;
}

/* ---------- What stands on each tile ---------- */

function Building({ room, X, Y, glow }: { room: Room; X: number; Y: number; glow: boolean }) {
  const win = glow ? "#ffd79a" : "#3e5357";
  switch (room) {
    case "business":
      return (
        <>
          <Box X={X} Y={Y} w={1.5} h={0.85} d={0.9} front="#efe0c2" top="#f6ecd6" />
          <polygon points={pts([[X - 0.85, Y - 0.85], [X + 0.85, Y - 0.85], [X + 0.6, Y - 1.45], [X - 0.6, Y - 1.45]])} fill="#9a5643" />
          <rect x={n(X + 0.35)} y={n(Y - 1.75)} width={0.18} height={0.5} fill="#8a7d74" />
          <circle cx={n(X + 0.48)} cy={n(Y - 1.95)} r={0.13} fill="#f4f1ea" />
          <circle cx={n(X + 0.62)} cy={n(Y - 2.2)} r={0.17} fill="#f4f1ea" opacity={0.8} />
          <rect x={n(X - 0.15)} y={n(Y - 0.5)} width={0.3} height={0.5} fill="#a0714f" />
          <rect x={n(X - 0.6)} y={n(Y - 0.62)} width={0.22} height={0.22} fill={win} />
          <rect x={n(X + 0.38)} y={n(Y - 0.62)} width={0.22} height={0.22} fill={win} />
        </>
      );
    case "needs":
      return (
        <>
          <ellipse cx={n(X)} cy={n(Y)} rx={0.75} ry={n(0.75 * K)} fill="#cfc6b4" />
          <rect x={n(X - 0.5)} y={n(Y - 2.2)} width={1} height={2.2} fill="#f3ead8" />
          <ellipse cx={n(X)} cy={n(Y - 2.2)} rx={0.62} ry={n(0.62 * K)} fill="#cfc6b4" />
          <polygon points={pts([[X - 0.72, Y - 2.25], [X + 0.72, Y - 2.25], [X, Y - 3.3]])} fill="#5e6f63" />
          <rect x={n(X - 0.02)} y={n(Y - 3.9)} width={0.04} height={0.65} fill="#5a4a40" />
          <rect x={n(X + 0.02)} y={n(Y - 3.9)} width={0.38} height={0.22} fill="#003d38" />
          <rect x={n(X - 0.1)} y={n(Y - 1.7)} width={0.2} height={0.3} fill={win} />
          <rect x={n(X - 0.1)} y={n(Y - 1.15)} width={0.2} height={0.3} fill={win} />
          <rect x={n(X - 0.15)} y={n(Y - 0.5)} width={0.3} height={0.5} fill="#a0714f" />
        </>
      );
    case "capabilities":
      return (
        <>
          <Box X={X} Y={Y + 0.1} w={1.9} h={0.14} d={1.2} front="#cfc6b4" top="#d9d0bd" />
          <Box X={X} Y={Y - 0.1} w={1.7} h={0.85} d={0.7} front="#ece4d4" top="#f3ecdf" />
          {[-0.6, -0.2, 0.2, 0.6].map((dx) => (
            <rect key={dx} x={n(X + dx - 0.06)} y={n(Y - 0.92)} width={0.12} height={0.86} fill="#fbf8f1" stroke="#d9d0bd" strokeWidth={0.02} />
          ))}
          <rect x={n(X - 0.85)} y={n(Y - 1.04)} width={1.7} height={0.12} fill="#e2d9c6" />
          <polygon points={pts([[X - 0.92, Y - 1.04], [X + 0.92, Y - 1.04], [X, Y - 1.55]])} fill="#6f5a52" />
        </>
      );
    case "progress":
      return (
        <>
          <Box X={X} Y={Y} w={1.6} h={0.12} d={1.0} front="#a0714f" top="#b48a66" />
          {[-0.5, -0.2, 0.1, 0.4].map((dx, i) => (
            <circle key={dx} cx={n(X + dx + 0.05)} cy={n(Y - 0.3 - (i % 2) * 0.08)} r={0.16} fill={i % 2 ? "#5f9f55" : "#82b95c"} />
          ))}
          <polygon points={pts([[X - 0.75, Y - 0.12], [X + 0.75, Y - 0.12], [X + 0.75, Y - 0.9], [X, Y - 1.4], [X - 0.75, Y - 0.9]])} fill="#e3f3f0" fillOpacity={0.45} stroke="#f7f7ef" strokeWidth={0.05} />
          {glow ? <circle cx={n(X)} cy={n(Y - 0.6)} r={0.5} fill="#ffd9b0" opacity={0.35} /> : null}
        </>
      );
    case "journey":
    default: {
      const stones = Array.from({ length: 6 }, (_, i) => {
        const t = i / 5;
        return P(X + Math.sin(t * Math.PI * 1.6) * 0.55, Y / K - 1 + t * 2);
      });
      const last = stones[0];
      return (
        <>
          {stones.map(([sx, sy], i) => (
            <ellipse key={i} cx={n(sx)} cy={n(sy)} rx={0.17} ry={n(0.17 * K)} fill={i === 0 ? "#c9bfae" : "#d8d0c0"} stroke="#b9ae9a" strokeWidth={0.02} />
          ))}
          <rect x={n(last[0] - 0.45)} y={n(last[1] - 0.95)} width={0.08} height={0.95} fill="#7a5c44" />
          <rect x={n(last[0] + 0.37)} y={n(last[1] - 0.95)} width={0.08} height={0.95} fill="#7a5c44" />
          <rect x={n(last[0] - 0.52)} y={n(last[1] - 1.05)} width={1.04} height={0.12} fill="#7a5c44" />
          {[1, 3, 5].map((i) => (
            <g key={i}>
              <rect x={n(stones[i][0] + 0.3)} y={n(stones[i][1] - 0.5)} width={0.035} height={0.5} fill="#4b4038" />
              <rect x={n(stones[i][0] + 0.27)} y={n(stones[i][1] - 0.6)} width={0.1} height={0.1} fill={glow ? "#ffd79a" : "#f2e3c2"} />
            </g>
          ))}
        </>
      );
    }
  }
}

/** The ID: a Persimmon pixel tower on a stone round. */
function IdTower({ X, Y, built = true }: { X: number; Y: number; built?: boolean }) {
  return (
    <>
      <ellipse cx={n(X)} cy={n(Y)} rx={1.2} ry={n(1.2 * K)} fill="#cfc6b4" />
      <rect x={n(X - 1.2)} y={n(Y - 0.45)} width={2.4} height={0.45} fill="#cfc6b4" />
      <ellipse cx={n(X)} cy={n(Y - 0.45)} rx={1.2} ry={n(1.2 * K)} fill="#d9d0bd" />
      {built ? (
        <>
          <Box X={X} Y={Y - 0.45} w={1.25} h={0.42} d={1.25} front={EMBER} top={EMBER_LIGHT} />
          <Box X={X} Y={Y - 0.87} w={1.0} h={0.42} d={1.0} front={EMBER} top={EMBER_LIGHT} />
          <Box X={X} Y={Y - 1.29} w={0.8} h={0.42} d={0.8} front={EMBER} top={EMBER_LIGHT} />
          <Box X={X} Y={Y - 1.95} w={0.62} h={0.62} d={0.62} front={EMBER} top={EMBER_LIGHT} />
          <rect x={n(X - 0.12)} y={n(Y - 2.45)} width={0.24} height={0.4} fill="#191919" />
        </>
      ) : null}
    </>
  );
}

function Decor({ t, glow }: { t: Tile; glow: boolean }) {
  const h = (k: number) => hash(t.x, t.z, k);
  const [X, Y] = P(t.x, t.z);
  const out: ReactNode[] = [];
  const at = (a: number, b: number, reach = 0.72) => P(...onTile(t, a, b, reach));
  const flowers = (count: number, k0: number) => {
    for (let i = 0; i < count; i++) {
      const [fx, fy] = at(h(k0 + i), h(k0 + i + 50), 0.8);
      out.push(<circle key={`f${i}`} cx={n(fx)} cy={n(fy)} r={0.06} fill={FLOWER[Math.floor(h(k0 + i + 90) * FLOWER.length)]} />);
    }
  };
  switch (t.kind) {
    case "forest": {
      const trees = Array.from({ length: 5 }, (_, i) => ({ p: at(h(10 + i), h(30 + i), 0.75), s: 0.85 + h(50 + i) * 0.4, pine: h(70 + i) < 0.6, k: h(80 + i) })).sort((a, b) => a.p[1] - b.p[1]);
      trees.forEach((tr, i) =>
        out.push(tr.pine ? <Pine key={`t${i}`} X={tr.p[0]} Y={tr.p[1]} s={tr.s} c={PINE[Math.floor(tr.k * 10) % 3]} /> : <Round key={`t${i}`} X={tr.p[0]} Y={tr.p[1]} s={tr.s} c={ROUND[Math.floor(tr.k * 10) % 4]} />),
      );
      break;
    }
    case "meadow": {
      flowers(3, 100);
      const trees = Math.floor(h(2) * 2.4);
      for (let i = 0; i < trees; i++) {
        const [tx, ty] = at(h(10 + i), 0.4 + h(30 + i) * 0.6);
        out.push(<Round key={`r${i}`} X={tx} Y={ty} s={0.8 + h(50 + i) * 0.4} c={ROUND[Math.floor(h(80 + i) * 10) % 4]} />);
      }
      break;
    }
    case "village": {
      const houses = [0, 1].map((i) => ({ p: at(h(3) + i / 2, 0.35, 0.8), k: h(20 + i) })).sort((a, b) => a.p[1] - b.p[1]);
      houses.forEach((ho, i) => out.push(<House key={`h${i}`} X={ho.p[0]} Y={ho.p[1]} k={ho.k} glow={glow} />));
      break;
    }
    case "field":
      for (let row = -2; row <= 2; row++)
        out.push(<line key={`w${row}`} x1={n(X - 0.9 + Math.abs(row) * 0.2)} y1={n(Y + row * 0.28)} x2={n(X + 0.9 - Math.abs(row) * 0.2)} y2={n(Y + row * 0.28)} stroke="#d0a94e" strokeWidth={0.1} strokeLinecap="round" />);
      break;
    case "water":
      out.push(<ellipse key="hl" cx={n(X - 0.3)} cy={n(Y - 0.15)} rx={0.45} ry={0.1} fill="#ffffff" opacity={0.35} />);
      out.push(<circle key="pad" cx={n(X + 0.4)} cy={n(Y + 0.2)} r={0.12} fill="#5c9a4f" />);
      break;
    case "path":
      out.push(<rect key="dirt" x={n(X - 0.3)} y={n(Y - S * 0.87 * K)} width={0.6} height={n(S * 1.74 * K)} fill="#d8c194" />);
      flowers(2, 100);
      break;
    default:
      break;
  }
  return <>{out}</>;
}

/* ---------- Boards ---------- */

type Ring = { tiles: Tile[]; slots: XZ[] };

function boardFor(spec: Extract<SceneSpec, { kind: "district" }>): Ring {
  const v = spec.variant ?? "full";
  if (v === "empty") return { tiles: emptyBoard(), slots: [] };
  if (v === "newtile") return makeBoard(1);
  return makeBoard(2);
}

function bounds(points: XZ[], pad: number, top: number): string {
  let x0 = Infinity;
  let x1 = -Infinity;
  let y0 = Infinity;
  let y1 = -Infinity;
  for (const [x, y] of points) {
    x0 = Math.min(x0, x);
    x1 = Math.max(x1, x);
    y0 = Math.min(y0, y);
    y1 = Math.max(y1, y);
  }
  return `${n(x0 - pad)} ${n(y0 - pad - top)} ${n(x1 - x0 + pad * 2)} ${n(y1 - y0 + pad * 2 + top + SLAB)}`;
}

function TileShape({ t, outline }: { t: Tile; outline?: boolean }) {
  const [a, b] = TOP[t.kind];
  const top = mixPick(a, b, hash(t.x, t.z, 12));
  const dz = t.kind === "water" ? 0.12 : 0;
  return (
    <>
      <polygon points={pts(hexSide(t.x, t.z))} fill={hash(t.x, t.z, 11) < 0.5 ? "#9b7653" : "#8a6747"} />
      <polygon points={pts(hexTop(t.x, t.z).map(([x, y]) => [x, y + dz] as XZ))} fill={top} stroke={outline ? EMBER_DEEP : undefined} strokeWidth={outline ? 0.14 : undefined} />
    </>
  );
}
const mixPick = (a: string, b: string, t: number) => (t < 0.5 ? a : b);

function District({ spec, fit, close }: { spec: Extract<SceneSpec, { kind: "district" }>; fit: Fit; close: boolean }) {
  const { tiles, slots } = boardFor(spec);
  const variant = spec.variant ?? "full";
  const focus = spec.focus ?? "overview";
  const glow = spec.tod === "evening";
  const sorted = [...tiles].sort((a, b) => a.z - b.z || a.x - b.x);
  const grow = variant === "grow";
  const marked = (t: Tile) =>
    (focus === "id" && t.kind === "plaza") || (focus === "industries" && (t.kind === "village" || t.kind === "field")) || (t.kind === "room" && t.room === focus);

  let marker: XZ | null = null;
  if (focus === "id") marker = [0, -3.3];
  else if (focus !== "overview" && focus !== "industries") {
    const [bx, bz] = BUILDINGS[focus].at;
    const tile = tiles.find((t) => t.kind === "room" && t.room === focus) ?? { x: bx, z: bz };
    const lift = focus === "needs" ? 4.5 : focus === "journey" ? 2.2 : 2.6;
    const [mx, my] = P(tile.x, tile.z);
    marker = [mx, my - lift];
  }

  let view = bounds(
    tiles.flatMap((t) => hexTop(t.x, t.z, S)),
    0.6,
    variant === "newtile" ? 2.6 : 1.6,
  );
  // A close-up of what the picture points at.
  if (close && focus !== "overview") {
    const at = focus === "industries" ? tiles.find((t) => t.kind === "village") : focus === "id" ? { x: 0, z: 0 } : tiles.find((t) => t.kind === "room" && t.room === focus);
    if (at) {
      const [cx, cy] = P(at.x, at.z);
      view = `${n(cx - 8)} ${n(cy - 6.2)} 16 10`;
    }
  }
  const drop = variant === "newtile" ? slots[0] : null;

  return (
    <svg viewBox={view} preserveAspectRatio={fit} className="block h-full w-full" aria-hidden>
      {slots.map(([x, z], i) => (
        <g key={`s${i}`}>
          <polygon points={pts(hexTop(x, z))} fill="#000000" fillOpacity={0.08} stroke={EMBER_DEEP} strokeWidth={0.08} strokeDasharray="0.3 0.2" />
          {drop ? null : <polygon points={pts(hexTop(x, z, S * 0.8).map(([a, b]) => [a, b - 0.9] as XZ))} fill="#fbf8ef" fillOpacity={0.6} />}
        </g>
      ))}
      {sorted.map((t) => (
        <g key={t.key} className={grow ? "hex-grow" : undefined} style={grow ? ({ "--ring": t.d } as CSSProperties) : undefined}>
          <TileShape t={t} outline={marked(t)} />
          {t.kind === "plaza" ? <IdTower X={P(t.x, t.z)[0]} Y={P(t.x, t.z)[1]} built={variant !== "empty"} /> : null}
          {t.kind === "room" && t.room ? <Building room={t.room} X={P(t.x, t.z)[0]} Y={P(t.x, t.z)[1]} glow={glow} /> : null}
          {variant === "empty" ? null : <Decor t={t} glow={glow} />}
        </g>
      ))}
      {drop ? (
        <g className="hex-drop">
          <TileShape t={{ key: "new", x: drop[0], z: drop[1] - 2 / K, d: 0, kind: "meadow" }} outline />
          <Round X={P(drop[0], drop[1])[0] + 0.3} Y={P(drop[0], drop[1])[1] - 2 - 0.1} s={0.9} c={ROUND[1]} />
        </g>
      ) : null}
      {marker ? <Marker X={marker[0]} Y={marker[1]} /> : null}
    </svg>
  );
}

/* ---------- The Cafe ---------- */

const COZY_TABLES: XZ[] = [
  [0.35, -0.85],
  [2.15, -0.45],
  [1.15, 1.05],
];

function Cafe({ evening, fit }: { evening: boolean; fit: Fit }) {
  const tiles = cafeBoard().sort((a, b) => a.z - b.z || a.x - b.x);
  const behind = tiles.filter((t) => t.z < 2.6);
  const front = tiles.filter((t) => t.z >= 2.6);
  const W = 3.4;
  const D = 2.4;
  const [, backY] = P(0, -D);
  const [, frontY] = P(0, 2.5);
  const wallH = 2.4;
  // Frame the cafe and the ring of countryside round it, not the whole board.
  const view = bounds(
    tiles.filter((t) => t.d <= 2).flatMap((t) => hexTop(t.x, t.z, S)),
    0.2,
    1.4,
  );
  return (
    <svg viewBox={view} preserveAspectRatio={fit} className="block h-full w-full" aria-hidden>
      {behind.map((t) => (
        <g key={t.key}>
          <TileShape t={t} />
          {t.kind === "plaza" ? null : <Decor t={t} glow={evening} />}
        </g>
      ))}
      {/* Floor */}
      <rect x={-W - 0.1} y={n(backY)} width={2 * W + 0.2} height={n(frontY - backY + 0.2)} fill="#b98a5f" />
      {Array.from({ length: 13 }, (_, i) => (
        <rect key={i} x={n(-W + i * 0.52)} y={n(backY)} width={0.5} height={n(frontY - backY + 0.1)} fill={i % 3 === 0 ? "#b3845a" : i % 3 === 1 ? "#bf9064" : "#b68960"} />
      ))}
      <rect x={-W - 0.1} y={n(frontY + 0.2)} width={2 * W + 0.2} height={0.18} fill="#8a6747" />
      <rect x={n(1.2 - 1.45)} y={n(P(0, 0.1 - 1.05)[1])} width={2.9} height={n(2.1 * K)} fill="#e6dcc4" />
      {/* Back wall with a window, green wainscot, sign */}
      <rect x={-W - 0.2} y={n(backY - wallH)} width={2 * W + 0.4} height={wallH} fill="#f3ead8" />
      <rect x={-W - 0.2} y={n(backY - 0.8)} width={2 * W + 0.4} height={0.8} fill="#2f5a4f" />
      <rect x={-0.6} y={n(backY - 2.0)} width={1.2} height={1.1} fill={evening ? "#3a4a6e" : "#cfe7ee"} stroke="#f7f3ea" strokeWidth={0.06} />
      <rect x={-W - 0.3} y={n(backY - wallH - 0.08)} width={2 * W + 0.6} height={0.1} fill="#9c6b48" />
      <rect x={-1.65} y={n(backY - wallH - 0.75)} width={3.3} height={0.6} fill="#191919" />
      <text x={0} y={n(backY - wallH - 0.36)} textAnchor="middle" fontSize={0.3} fontWeight={800} letterSpacing={0.03} fill="#f7f7ef" fontFamily="var(--font-sans)">
        THE DISTRICT CAFE
      </text>
      {/* Quick Breaks door, chalkboard */}
      <rect x={1.8} y={n(backY - 2.0)} width={1.0} height={2.0} fill="#fff1dc" />
      <rect x={1.8} y={n(backY - 2.0)} width={0.45} height={2.0} fill="#0b4a44" />
      <rect x={1.6} y={n(backY - 2.35)} width={1.4} height={0.28} fill={EMBER} />
      <rect x={-2.85} y={n(backY - 2.2)} width={1.9} height={1.0} fill="#9c6b48" />
      <rect x={-2.8} y={n(backY - 2.15)} width={1.8} height={0.9} fill="#1f2321" />
      {[0, 1, 2].map((i) => (
        <rect key={i} x={-2.6} y={n(backY - 1.95 + i * 0.22)} width={i === 0 ? 0.9 : 1.3} height={0.07} fill={i === 0 ? EMBER_LIGHT : "#f3f3e8"} opacity={0.85} />
      ))}
      {/* Left wall and noticeboard */}
      <rect x={-W - 0.3} y={n(backY - wallH)} width={0.25} height={n(wallH + frontY - backY)} fill="#e9dcc6" />
      <rect x={-W - 0.05} y={n(P(0, 0.2)[1] - 1.9)} width={0.12} height={1.1} fill="#003d38" />
      {/* Counter with the barista */}
      <circle cx={-2.0} cy={n(P(0, -1.95)[1] - 1.0)} r={0.15} fill="#c99572" />
      <ellipse cx={-2.0} cy={n(P(0, -1.95)[1] - 0.65)} rx={0.2} ry={0.26} fill="#003d38" />
      <Box X={-1.9} Y={P(0, -1.2)[1]} w={2.5} h={0.84} d={0.55} front="#7a5a40" top="#ece4d4" />
      <Box X={-2.55} Y={P(0, -1.55)[1] - 0.9} w={0.5} h={0.4} d={0.34} front="#c9c4bb" top="#8a837a" />
      {/* Tables */}
      {COZY_TABLES.map(([tx, tz], i) => {
        const [X, Y] = P(tx, tz);
        return (
          <g key={i}>
            {[0, 1, 2, 3].map((k) => {
              const a = (k / 4) * Math.PI * 2 + Math.PI / 4;
              const [sx, sy] = P(tx + Math.sin(a) * 0.68, tz + Math.cos(a) * 0.68);
              return <ellipse key={k} cx={n(sx)} cy={n(sy - 0.3)} rx={0.14} ry={0.09} fill={k % 2 ? "#9c6b48" : "#8a5d3d"} />;
            })}
            {i !== 1 ? (
              <>
                <ellipse cx={n(X - 0.5)} cy={n(Y - 0.55)} rx={0.18} ry={0.24} fill={["#3f6b63", "#a8664c", "#5c6f8a"][i]} />
                <circle cx={n(X - 0.5)} cy={n(Y - 0.92)} r={0.13} fill={["#e9bf9b", "#8d5d3f", "#f1cfae"][i]} />
              </>
            ) : null}
            <rect x={n(X - 0.04)} y={n(Y - 0.62)} width={0.08} height={0.62} fill="#4b4038" />
            <ellipse cx={n(X)} cy={n(Y - 0.64)} rx={0.46} ry={n(0.46 * K)} fill={i === 1 ? "#d8c3a0" : "#c9a77c"} />
            <rect x={n(X - 0.15)} y={n(Y - 0.85)} width={0.3} height={0.18} fill="#f7f7ef" />
            <rect x={n(X - 0.15)} y={n(Y - 0.85)} width={0.3} height={0.03} fill={EMBER} />
          </g>
        );
      })}
      {/* Planters at the front */}
      {[-2.2, 2.2].map((x) => (
        <g key={x}>
          <rect x={n(x - 0.95)} y={n(P(0, D + 0.1)[1] - 0.36)} width={1.9} height={0.36} fill="#9c6b48" />
          {Array.from({ length: 6 }, (_, i) => (
            <circle key={i} cx={n(x - 0.78 + i * 0.31)} cy={n(P(0, D + 0.1)[1] - 0.45)} r={0.15} fill={i % 3 === 0 ? "#f3a6b8" : i % 3 === 1 ? "#6fae5a" : "#f6d65a"} />
          ))}
        </g>
      ))}
      {front.map((t) => (
        <g key={t.key}>
          <TileShape t={t} />
          <Decor t={t} glow={evening} />
        </g>
      ))}
      {evening ? (
        <>
          <rect x="-100" y="-100" width="200" height="200" fill="#1d2440" opacity={0.22} />
          <ellipse cx={0} cy={n(P(0, 0)[1] - 0.8)} rx={5} ry={3.2} fill="#ffd9b0" opacity={0.3} />
          {Array.from({ length: 17 }, (_, i) => (
            <circle key={i} cx={n(-W + (i / 16) * 2 * W)} cy={n(backY - wallH + 0.15 + Math.sin((i / 16) * Math.PI * 4) ** 2 * 0.12)} r={0.07} fill="#ffe2b0" />
          ))}
          <rect x={-0.6} y={n(backY - 2.0)} width={1.2} height={1.1} fill="#ffd9b0" opacity={0.18} />
        </>
      ) : null}
    </svg>
  );
}

/* ---------- Founder islands ---------- */

function Island({ at, rings, t, seed, home, glow }: { at: XZ; rings: number; t: number; seed: number; home?: boolean; glow: boolean }) {
  const k = t / 1.5;
  const cells = islandCells(rings, t, seed).sort((a, b) => a.z - b.z || a.x - b.x);
  const r = t * 0.97;
  return (
    <g>
      {cells.map((c, i) => {
        const x = at[0] + c.x;
        const z = at[1] + c.z;
        const h = (q: number) => hash(c.x + seed * 3.1, c.z - seed, q);
        const sand = c.d === rings && h(2) < 0.3;
        const [X, Y] = P(x, z);
        const tree = !sand && h(4) < 0.5 && !(home && c.d === 0);
        return (
          <g key={i}>
            <polygon points={pts(hexSide(x, z, 0.4, r))} fill={h(1) < 0.5 ? "#9b7653" : "#8a6747"} />
            <polygon points={pts(hexTop(x, z, r))} fill={sand ? "#ead9a6" : h(3) < 0.5 ? "#a6cc72" : "#93c066"} />
            {tree ? h(40) < 0.55 ? <Pine X={X + (h(10) - 0.5) * t * 0.6} Y={Y} s={Math.max(0.75, k * 1.1)} c={PINE[i % 3]} /> : <Round X={X + (h(10) - 0.5) * t * 0.6} Y={Y} s={Math.max(0.75, k * 1.1)} c={ROUND[i % 4]} /> : null}
          </g>
        );
      })}
      {home ? (
        <>
          <Box X={P(...at)[0]} Y={P(...at)[1]} w={0.95} h={0.5} d={0.95} front={EMBER} top={EMBER_LIGHT} />
          <Box X={P(...at)[0]} Y={P(...at)[1] - 0.5} w={0.72} h={0.5} d={0.72} front={EMBER} top={EMBER_LIGHT} />
          <Box X={P(...at)[0]} Y={P(...at)[1] - 1.0} w={0.5} h={0.5} d={0.5} front={EMBER} top={EMBER_LIGHT} />
          <House X={P(...at)[0] - 1.6} Y={P(...at)[1] - 0.5} k={0.4} glow={glow} />
        </>
      ) : (
        <House X={P(...at)[0] - 0.2} Y={P(...at)[1] + 0.05} k={hash(seed, 1, 2)} glow={glow} />
      )}
    </g>
  );
}

function Plank({ link, animate }: { link: { from: XZ; to: XZ; fromR: number; toR: number }; animate: boolean }) {
  const dx = link.to[0] - link.from[0];
  const dz = link.to[1] - link.from[1];
  const len = Math.hypot(dx, dz);
  const a = P(link.from[0] + (dx / len) * link.fromR, link.from[1] + (dz / len) * link.fromR);
  const b = P(link.to[0] - (dx / len) * link.toR, link.to[1] - (dz / len) * link.toR);
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]);
  return (
    <g className={animate ? "bridge-build" : undefined} style={animate ? ({ "--len": n(L) } as CSSProperties) : undefined}>
      <line x1={n(a[0])} y1={n(a[1] + 0.2)} x2={n(b[0])} y2={n(b[1] + 0.2)} stroke="#7a5c44" strokeWidth={0.6} strokeLinecap="butt" />
      <line x1={n(a[0])} y1={n(a[1])} x2={n(b[0])} y2={n(b[1])} stroke="#c9a77c" strokeWidth={0.6} strokeDasharray="0.22 0.08" />
    </g>
  );
}

function Boat({ X, Y, flag }: { X: number; Y: number; flag: string }) {
  return (
    <g>
      <polygon points={pts([[X - 0.55, Y - 0.25], [X + 0.55, Y - 0.25], [X + 0.4, Y], [X - 0.4, Y]])} fill="#f3ead8" stroke="#8a5d3d" strokeWidth={0.04} />
      <rect x={n(X - 0.02)} y={n(Y - 1.3)} width={0.04} height={1.05} fill="#5a4a40" />
      <polygon points={pts([[X - 0.04, Y - 1.2], [X - 0.04, Y - 0.35], [X - 0.45, Y - 0.35]])} fill="#fbf8ef" />
      <rect x={n(X + 0.02)} y={n(Y - 1.3)} width={0.3} height={0.17} fill={flag} />
    </g>
  );
}

function Islands({ mode, evening, fit }: { mode: "two" | "many" | "harbour" | "home"; evening: boolean; fit: Fit }) {
  const { islands, links } = archipelago(mode);
  const sorted = [...islands].sort((a, b) => a.at[1] - b.at[1]);
  const extent: XZ[] = islands.flatMap((p) => {
    const r = p.home ? HOME_R : p.t * 2.6;
    return [P(p.at[0] - r, p.at[1] - r), P(p.at[0] + r, p.at[1] + r)];
  });
  if (mode === "harbour") extent.push(P(HARBOUR[0] * 1.3, HARBOUR[1] * 1.3), P(-HOME_R - 1, -HOME_R - 1));
  const view = bounds(extent, mode === "many" ? 1.5 : 1.2, 1.4);
  const angle = Math.atan2(HARBOUR[0], HARBOUR[1]);
  const ux = Math.sin(angle);
  const uz = Math.cos(angle);
  const waves = Array.from({ length: mode === "many" ? 18 : 10 }, (_, i) => [(hash(i, 1, 7) - 0.5) * (mode === "many" ? 44 : 22), (hash(i, 2, 7) - 0.5) * (mode === "many" ? 40 : 18)] as XZ);
  return (
    <svg viewBox={view} preserveAspectRatio={fit} className="block h-full w-full" aria-hidden>
      <rect x="-100" y="-100" width="200" height="200" fill={evening ? "#4a74a0" : "#64aec2"} />
      {waves.map(([x, z], i) => {
        const [X, Y] = P(x, z);
        return <path key={i} d={`M${n(X)} ${n(Y)} q0.3 -0.18 0.6 0 t0.6 0`} stroke="#ffffff" strokeOpacity={0.35} strokeWidth={0.08} fill="none" />;
      })}
      {links.map((l, i) => (
        <Plank key={i} link={l} animate={mode === "two"} />
      ))}
      {mode === "harbour"
        ? Array.from({ length: 12 }, (_, i) => {
            const d = HOME_R - 0.4 + i * 0.4;
            const [X, Y] = P(ux * d, uz * d);
            return <rect key={i} x={n(X - 0.5)} y={n(Y - 0.1)} width={1} height={0.22} fill={i % 3 ? "#c9a77c" : "#b48a66"} />;
          })
        : null}
      {sorted.map((p, i) => (
        <Island key={i} {...p} glow={evening} />
      ))}
      {mode === "harbour"
        ? [0, 1, 2, 3].map((i) => {
            const d = HOME_R + 1.4 + Math.floor(i / 2) * 1.9;
            const side = i % 2 ? 1.5 : -1.5;
            const [X, Y] = P(ux * d + uz * side, uz * d - ux * side);
            return <Boat key={i} X={X} Y={Y} flag={[EMBER, "#c9a227", "#0b4a44", "#f7f7ef"][i]} />;
          })
        : null}
    </svg>
  );
}

/* ---------- The picture for a spec ---------- */

type Fit = "xMidYMid meet" | "xMidYMid slice";

/** `fill`: crop the picture to fill its box instead of fitting it whole. */
export function HexMap({ spec, label, fill = false, close = false, className = "" }: { spec: SceneSpec; label: string; fill?: boolean; close?: boolean; className?: string }) {
  const fit: Fit = fill ? "xMidYMid slice" : "xMidYMid meet";
  const evening = spec.tod === "evening";
  return (
    <div role="img" aria-label={label} className={`relative h-full w-full ${className}`} style={{ background: backgroundFor(spec) }}>
      {spec.kind === "district" ? <District spec={spec} fit={fit} close={close} /> : spec.kind === "cafe" ? <Cafe evening={evening} fit={fit} /> : <Islands mode={spec.mode} evening={evening} fit={fit} />}
    </div>
  );
}
