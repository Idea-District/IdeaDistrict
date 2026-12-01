/**
 * What a picture shows. Shared by the flat SVG stills (src/components/HexMap.tsx) and the live 3D
 * scenes (src/scenes/SceneCanvas.tsx), so every live scene has a matching still. No three.js here.
 */

export type Room = "journey" | "business" | "needs" | "progress" | "capabilities";
export type TimeOfDay = "morning" | "afternoon" | "evening";

/** Where the District camera looks. */
export type DistrictFocus = "overview" | "id" | "industries" | Room;

export type SceneSpec =
  | {
      kind: "district";
      /** full: a built District. empty: bare tiles. grow: tiles laid ring by ring. newtile: a new tile drops in. */
      variant?: "full" | "empty" | "grow" | "newtile";
      focus?: DistrictFocus;
      tod?: TimeOfDay;
    }
  | { kind: "cafe"; tod?: TimeOfDay }
  | {
      kind: "islands";
      /** two: you and one founder, a bridge between. many: an ecosystem from above. harbour: your jetty and boats. */
      mode: "two" | "many" | "harbour" | "home";
      tod?: TimeOfDay;
    };

/** A stable key for a spec (to tell when the picture changes). */
export function specKey(s: SceneSpec) {
  if (s.kind === "district") return `district:${s.variant ?? "full"}:${s.focus ?? "overview"}:${s.tod ?? "afternoon"}`;
  if (s.kind === "cafe") return `cafe:${s.tod ?? "afternoon"}`;
  return `islands:${s.mode}:${s.tod ?? "afternoon"}`;
}

/** Background colours behind each picture, matching the 3D sky (COZY_SKY in palette.ts). */
export const SKY_BG: Record<TimeOfDay, string> = {
  morning: "#f1e3cb",
  afternoon: "#d8e8e3",
  evening: "#2a3550",
};
export const SEA_BG: Record<TimeOfDay, string> = {
  morning: "#6fb3c4",
  afternoon: "#64aec2",
  evening: "#4a74a0",
};

export function backgroundFor(s: SceneSpec) {
  const tod = s.tod ?? "afternoon";
  return s.kind === "islands" ? SEA_BG[tod] : SKY_BG[tod];
}
