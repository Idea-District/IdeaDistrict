/**
 * OUR ADDITIONS. Everything on the site that is not the client's copy lives in this one file, so it is
 * easy to find, review and remove (see "Additions" at the bottom of docs/CONTENT.md).
 *
 * 1. Page titles and descriptions: built only from each page's own heading and sub line.
 * 2. Alt text and screen-reader labels for visuals.
 * 3. Short captions under live product scenes.
 * 4. Placeholder Privacy Policy and Help Centre pages (the draft links nowhere).
 */

import { ABOUT } from "./about";
import { FOUNDERS } from "./founders";
import { HOME } from "./home";
import { HOW_IT_WORKS } from "./how-it-works";
import { INVESTORS } from "./investors";
import { PHILOSOPHY } from "./philosophy";
import { WHAT_IS_ID } from "./what-is-id";

/* ---------- 1. Page titles and descriptions (the page's own words; nothing new) ---------- */

export const META = {
  home: { title: "Idea District", description: HOME.hero.sub, heading: HOME.hero.headline.join(" ") },
  philosophy: { title: "Our Philosophy", description: PHILOSOPHY.sub, heading: PHILOSOPHY.heading },
  whatIsId: { title: "What is ID?", description: WHAT_IS_ID.sub, heading: WHAT_IS_ID.heading },
  founders: { title: "For Founders", description: FOUNDERS.sub, heading: FOUNDERS.heading },
  howItWorks: { title: "How it works", description: HOW_IT_WORKS.sub, heading: HOW_IT_WORKS.heading },
  investors: { title: "For Investors & Institutions", description: INVESTORS.sub, heading: INVESTORS.heading },
  about: { title: "About", description: ABOUT.body, heading: ABOUT.heading.join(" ") },
  privacy: { title: "Privacy Policy", description: "Privacy Policy", heading: "Privacy Policy" },
  help: { title: "Help Centre", description: "Help Centre", heading: "Help Centre" },
} as const;

/* ---------- 2. Alt text and screen-reader labels ---------- */

export const ALT = {
  district: "Idea District's hexagon-tile District: a Persimmon ID tower in the middle, with a trail, a workshop, a lookout tower and a library on tiles round it, among woods, fields and ponds.",
  districtEmpty: "An empty board of hexagon tiles, waiting for a District to be built on it.",
  districtGrow: "A District of hexagon tiles, growing outwards tile by tile from the ID tower in the middle.",
  districtNewTile: "A District with a new hexagon tile being laid at its edge.",
  room: {
    journey: "The District with the trail of stepping stones picked out: your journey.",
    business: "The District with the workshop picked out: your business.",
    needs: "The District with the tall lookout tower picked out: your needs and aspirations.",
    capabilities: "The District with the library picked out: your capabilities.",
    progress: "The District with the glasshouse picked out.",
  },
  askid: "The District with the Persimmon ID tower picked out: where you Ask ID.",
  simulator: "The District with the glasshouse picked out: where simulations grow.",
  industries: "The District's outer countryside of villages and fields picked out: where you explore industries.",
  cafe: "The District Cafe: a little open-fronted cafe on a board of tiles, with a counter, tables and a noticeboard.",
  cafeDusk: "The District Cafe at dusk, its lights on.",
  islands: "Founder islands of hexagon tiles on the sea, joined by plank bridges.",
  twoIslands: "Two founder islands on the sea, with a plank bridge building itself between them.",
  manyIslands: "Many small founder islands seen from high above, with bridges between some of them.",
  harbour: "A founder island with a jetty and little boats moored at it.",
  toolkit: "The District's ID tower and glasshouse: the toolkit.",
  menuOpen: "Open menu",
  menuClose: "Close menu",
  skip: "Skip to content",
  logoHome: "Idea District home",
  newTab: "(opens Idea District)",
  roomPicker: "Show a room in the District",
} as const;

/* ---------- 3. Captions under live product scenes ---------- */

export const CAPTION = {
  live: "This is the real District. Drag to look around.",
  liveTouch: "This is the real District.",
  cafe: "This is the real District Cafe.",
  islands: "These are real founder islands.",
} as const;

/* ---------- 4. Placeholder pages ---------- */

export const PLACEHOLDER = {
  privacy: { heading: "Privacy Policy", body: "This page is coming soon." },
  help: { heading: "Help Centre", body: "This page is coming soon." },
  notFound: { heading: "Page not found", body: "This page doesn’t exist.", back: "Back to Home" },
} as const;
