/**
 * For Investors & Institutions `/investors-institutions`, word for word from the client's Framer draft
 * (docs/CONTENT.md). The draft's "Project 1 … Project 6" is Framer template filler, not content: left out.
 */

export const INVESTORS = {
  heading: "See beyond a portfolio of profiles.",
  sub: "Idea District is exploring how contextual understanding can help incubators, accelerators and ecosystem partners see needs, capabilities and potential intersections across their communities.",

  capabilitiesHeading: "From isolated profiles to ecosystem understanding.",
  capabilities: [
    { title: "Portfolio understanding", body: "Explore patterns in needs, capabilities and stage across a cohort." },
    { title: "Cross-portfolio discovery", body: "Surface potential connections between founders and capabilities." },
    { title: "Problem-to-capability mapping", body: "Explore which people or teams may be relevant to a defined challenge." },
  ],

  button: { label: "Explore the founder experience", href: "/for-founders" },
} as const;
