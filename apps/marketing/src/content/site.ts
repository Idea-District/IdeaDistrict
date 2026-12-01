/**
 * Navigation and footer, word for word from the client's Framer draft (docs/CONTENT.md).
 * Edit words here; layout lives in src/components.
 */

export type NavLink = { label: string; href: string };

/** Navigation (every page). */
export const NAV: NavLink[] = [
  { label: "Our Philosophy", href: "/our-philosophy" },
  { label: "What is ID?", href: "/what-is-id" },
  { label: "For Founders", href: "/for-founders" },
  { label: "How it works", href: "/how-it-works" },
  { label: "For Investors & Institutions", href: "/investors-institutions" },
  { label: "About", href: "/about" },
];

/** The nav button. */
export const NAV_CTA = "Create your ID";

/** Footer (every page). */
export const FOOTER: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Our Philosophy", href: "/our-philosophy" },
  { label: "What is ID?", href: "/what-is-id" },
  { label: "For Founders", href: "/for-founders" },
  { label: "How it works", href: "/how-it-works" },
  { label: "For Investors & Institutions", href: "/investors-institutions" },
  { label: "About", href: "/about" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Help Centre", href: "/help-centre" },
];

/** The footer button. (The draft capitalises it differently from the nav: kept as written.) */
export const FOOTER_CTA = "Create Your ID";
