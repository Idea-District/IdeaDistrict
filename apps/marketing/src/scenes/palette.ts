/**
 * Brand guidelines v01, as hex for the 3D scenes (CSS variables don't reach WebGL).
 * Copied from idea-district-app/apps/web/src/features/cafe/scene/palette.ts and
 * features/district/cozy/CozyWorld.tsx (COZY_SKY).
 */
import type { TimeOfDay } from "./types";

export type { TimeOfDay };

export const C = {
  beige: "#ebecdc", // Dry Beige
  cream: "#f7f7ef",
  sand: "#e1e2cf",
  ink: "#191919", // Matte Black
  ink2: "#4f4644",
  dust: "#7d6f6c", // Muted Dust
  ember: "#ff6038", // Persimmon
  emberDeep: "#b83a17",
  emberLight: "#ff8566",
  forest: "#003d38", // Forest Green
  forest2: "#0b4a44",
  wood: "#b48a66",
  woodDark: "#7a5a40",
  bulb: "#ffd9b0",
} as const;

/** Soft, warm light: a storybook sky by day, a dusky blue evening with lit windows. */
export const COZY_SKY: Record<TimeOfDay, { bg: string; sky: string; ground: string; hemi: number; sun: string; sunI: number; pos: [number, number, number] }> = {
  morning: { bg: "#f1e3cb", sky: "#fff4e2", ground: "#9a8566", hemi: 1.05, sun: "#ffdcae", sunI: 2.3, pos: [10, 15, 8] },
  afternoon: { bg: "#d8e8e3", sky: "#f6fbf7", ground: "#8f8a6a", hemi: 1.15, sun: "#fff6e6", sunI: 2.5, pos: [-7, 17, 9] },
  evening: { bg: "#2a3550", sky: "#7584ad", ground: "#2e2b33", hemi: 0.5, sun: "#b4c2ee", sunI: 0.75, pos: [-9, 13, -6] },
};
