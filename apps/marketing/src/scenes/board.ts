/**
 * The cozy District: a board of hexagon tiles. The ID sits on the middle tile, each room on its own
 * tile, a path runs to the Cafe, and the rest is countryside. Empty slots are where a tile hasn't been
 * laid yet. Everything is worked out from fixed numbers, so the board is the same every visit.
 *
 * Copied from idea-district-app/apps/web/src/features/district/cozy/board.ts and
 * features/district/scene/layout.ts, with the API types replaced by local ones. Pure maths, no three.js:
 * the SVG stills use it too.
 */
import type { Room } from "./types";

export type XZ = [number, number];
export type V3 = [number, number, number];

export const S = 1.5; // tile radius, centre to corner
const SQ3 = Math.sqrt(3);

export type Kind = "meadow" | "forest" | "field" | "water" | "path" | "plaza" | "room" | "village";
export type Tile = { key: string; x: number; z: number; d: number; kind: Kind; room?: Room };

/* ---------- Layout (from features/district/scene/layout.ts) ---------- */

const ring = (deg: number, r = 7.6): XZ => [Math.sin((deg * Math.PI) / 180) * r, Math.cos((deg * Math.PI) / 180) * r];

export const BUILDINGS: Record<Room, { at: XZ; deg: number }> = {
  needs: { at: ring(180), deg: 180 },
  business: { at: ring(-128), deg: -128 },
  progress: { at: ring(128), deg: 128 },
  capabilities: { at: ring(68), deg: 68 },
  journey: { at: ring(-68, 8.2), deg: -68 },
};

/** Empty lots, where a tile hasn't been laid yet. */
export const LOTS: XZ[] = [ring(28, 8.4), ring(-28, 8.6), ring(95, 10.4), ring(-100, 10.6)];

/* ---------- Board ---------- */

/** A repeatable 0..1 number for a tile (and a purpose k). */
export function hash(a: number, b: number, k = 0) {
  const s = Math.sin(a * 127.1 + b * 311.7 + k * 74.7) * 43758.5453;
  return s - Math.floor(s);
}

const centre = (q: number, r: number): XZ => [S * 1.5 * q, S * SQ3 * (r + q / 2)];
const ROOMS: Room[] = ["journey", "business", "needs", "progress", "capabilities"];

export function makeBoard(open: number): { tiles: Tile[]; slots: XZ[] } {
  const cells = hexCells(5);

  const taken = new Set<string>();
  const nearest = (p: XZ) => {
    let best = cells[0];
    let bd = Infinity;
    for (const c of cells) {
      if (taken.has(c.key)) continue;
      const dd = (c.x - p[0]) ** 2 + (c.z - p[1]) ** 2;
      if (dd < bd) {
        bd = dd;
        best = c;
      }
    }
    taken.add(best.key);
    return best;
  };

  nearest([0, 0]).kind = "plaza";
  for (const room of ROOMS) {
    const c = nearest(BUILDINGS[room].at);
    c.kind = "room";
    c.room = room;
  }
  const slots: XZ[] = [];
  const empty = new Set<string>();
  for (let i = 0; i < Math.min(open, LOTS.length); i++) {
    const c = nearest(LOTS[i]);
    empty.add(c.key);
    slots.push([c.x, c.z]);
  }

  for (const c of cells) {
    if (taken.has(c.key)) continue;
    const { x, z, d } = c;
    if (Math.abs(x) < 0.1 && z > 0) {
      c.kind = "path"; // the road to the Cafe, at the front
      continue;
    }
    c.kind = countryside(x, z, d);
  }
  return { tiles: cells.filter((c) => !empty.has(c.key)), slots };
}

/** A bare board: just meadow round a plaza, nothing built yet. */
export function emptyBoard(): Tile[] {
  return hexCells(5).map((c) => ({ ...c, kind: c.d === 0 ? ("plaza" as const) : ("meadow" as const) }));
}

/** The cafe sits on a little board of tiles: cobbles under it, a road out the front, countryside round about. */
export function cafeBoard(): Tile[] {
  return hexCells(4).map((c) => {
    if (Math.abs(c.x) < 4.3 && Math.abs(c.z) < 3.4) return { ...c, kind: "plaza" as const };
    if (Math.abs(c.x) < 0.1 && c.z > 0) return { ...c, kind: "path" as const };
    return { ...c, kind: countryside(c.x + 3, c.z - 2, Math.max(2, c.d)) };
  });
}

/** What grows on an ordinary tile: ponds, woods, fields, the odd hamlet, meadow everywhere else. */
export function countryside(x: number, z: number, d: number): Kind {
  const wet = Math.sin(x * 0.31 + 1.7) + Math.sin(z * 0.29 - 0.4) + 0.8 * Math.sin((x - z) * 0.23 + 0.9);
  const wood = Math.sin(x * 0.43 - 2.1) + Math.sin(z * 0.38 + 2.6) + 0.7 * Math.cos((x + z) * 0.31);
  const h = hash(x, z, 3);
  if (d >= 2 && wet > 1.0) return "water";
  if (wood > 0.75) return "forest";
  if (wood < -0.9) return "field";
  if (d >= 2 && h < 0.2) return "village";
  return "meadow";
}

/** All the tiles within `radius` rings of the middle, with a ragged outer ring. */
export function hexCells(radius: number): Tile[] {
  const out: Tile[] = [];
  for (let q = -radius - 1; q <= radius + 1; q++)
    for (let r = -radius - 1; r <= radius + 1; r++) {
      const d = Math.max(Math.abs(q), Math.abs(r), Math.abs(q + r));
      if (d > radius + 1 || (d === radius + 1 && hash(q, r, 9) < 0.6)) continue;
      const [x, z] = centre(q, r);
      out.push({ key: `${q},${r}`, x, z, d, kind: "meadow" });
    }
  return out;
}

/** A point somewhere on a tile, kept away from its edge. */
export function onTile(t: { x: number; z: number }, a: number, b: number, reach = 0.72): XZ {
  const ang = a * Math.PI * 2;
  const rad = Math.sqrt(b) * S * reach;
  return [t.x + Math.cos(ang) * rad, t.z + Math.sin(ang) * rad];
}

/** The six corners of a tile (flat-topped). */
export function corners(x: number, z: number, r = S): XZ[] {
  return Array.from({ length: 6 }, (_, k) => [x + Math.cos((k * Math.PI) / 3) * r, z + Math.sin((k * Math.PI) / 3) * r]);
}

/** The tile a room stands on. */
export function roomTile(tiles: Tile[], room: Room) {
  return tiles.find((t) => t.kind === "room" && t.room === room);
}

/* ---------- Islands (from features/people/scene/layout.ts, cozy islands) ---------- */

const at = (deg: number, r: number): XZ => [Math.sin((deg * Math.PI) / 180) * r, Math.cos((deg * Math.PI) / 180) * r];

export const HOME_R = 3.4;
export const HARBOUR: XZ = at(48, 6.2);

/** Tile centres within `rings` of the middle, for tiles of radius `t`. The outer ring is a little ragged. */
export function islandCells(rings: number, t: number, seed: number): { x: number; z: number; d: number }[] {
  const out: { x: number; z: number; d: number }[] = [];
  for (let q = -rings; q <= rings; q++)
    for (let r = -rings; r <= rings; r++) {
      const d = Math.max(Math.abs(q), Math.abs(r), Math.abs(q + r));
      if (d > rings || (rings > 1 && d === rings && hash(q + seed, r, 4) < 0.3)) continue;
      out.push({ x: t * 1.5 * q, z: t * SQ3 * (r + q / 2), d });
    }
  return out;
}

export type IslandPlace = { at: XZ; rings: number; t: number; seed: number; home?: boolean };
export type Link = { from: XZ; to: XZ; fromR: number; toR: number };

/** Who is where on the sea, for each islands picture. A fictional ecosystem, the same every visit. */
export function archipelago(mode: "two" | "many" | "harbour" | "home"): { islands: IslandPlace[]; links: Link[] } {
  const home: IslandPlace = { at: [0, 0], rings: 2, t: 0.92, seed: 3, home: true };
  if (mode === "home" || mode === "harbour") return { islands: [home], links: [] };
  if (mode === "two") {
    const other: IslandPlace = { at: [7.5, -3.2], rings: 1, t: 1.15, seed: 12 };
    return { islands: [home, other], links: [{ from: home.at, to: other.at, fromR: HOME_R - 0.3, toR: 1.7 }] };
  }
  // many: a loose cohort seen from high above.
  const spots: XZ[] = [
    [0, 0],
    at(20, 9),
    at(85, 10),
    at(150, 9.5),
    at(-140, 10),
    at(-70, 9),
    at(50, 17),
    at(118, 17.5),
    at(185, 17),
    at(-105, 17),
    at(-30, 16.5),
    at(-165, 18),
  ];
  const islands: IslandPlace[] = spots.map((p, i) => (i === 0 ? { ...home, at: p } : { at: p, rings: 1, t: 0.8 + hash(i, 2, 5) * 0.4, seed: 20 + i }));
  const pairs: [number, number][] = [
    [0, 1],
    [0, 3],
    [0, 5],
    [1, 6],
    [2, 7],
    [3, 8],
    [5, 10],
    [4, 9],
    [2, 1],
  ];
  const r = (p: IslandPlace) => (p.home ? HOME_R - 0.3 : p.t * 1.5 + 0.2);
  const links = pairs.map(([a, b]) => ({ from: islands[a].at, to: islands[b].at, fromR: r(islands[a]), toR: r(islands[b]) }));
  return { islands, links };
}
