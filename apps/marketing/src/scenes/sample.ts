/**
 * Made-up sample data for the live scenes. A fictional founder and a fictional Cafe day: no real
 * names or records from the product. Only the founder's initial and these few lines appear, painted
 * inside the 3D pictures.
 */
import type { Room } from "./types";

export const SAMPLE_FOUNDER = { name: "Nila", initial: "N" };

/** Who can see each room (shown as hedges, fences or open ground round the tile). */
export const SAMPLE_VISIBILITY: Record<Room, "private" | "connections" | "community"> = {
  journey: "community",
  business: "connections",
  needs: "private",
  progress: "connections",
  capabilities: "community",
};

export const SAMPLE_CAFE = {
  question: "What's one thing you'd test before spending money on it?",
  tables: [
    { title: "First ten customers", status: "Open table", seated: 3 },
    { title: "Hiring your first engineer", status: "Open table", seated: 2 },
    { title: "Pricing for small shops", status: "Open table", seated: 1 },
  ],
  whatsOn: [
    { label: "Open call", title: "Retail pilots in Bengaluru" },
    { label: "Circle", title: "Hardware founders, Thursday" },
    { label: "Challenge", title: "Cut cold-chain waste" },
  ],
};
