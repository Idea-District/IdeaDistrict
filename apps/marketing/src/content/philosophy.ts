/** Our Philosophy `/our-philosophy`, word for word from the client's Framer draft (docs/CONTENT.md). */

export const PHILOSOPHY = {
  heading: "People are more than the profiles they publish.",
  sub: "We believe meaningful possibilities emerge when we understand people’s context, not just their titles, industries or connections.",
  quote: "“You can’t search for a connection you don’t know exists.”",
  body1:
    "Most professional platforms help people find one another. But knowing someone exists is not the same as understanding when their experience, capabilities, needs or aspirations might matter to you.",
  statement: "The network is not the moat. The understanding is.",
  body2: "We want to help possibilities emerge from a deeper understanding of people and the journeys they are on.",

  beliefsHeading: "What we believe in",
  beliefs: [
    { title: "Context before connections", body: "Understand where someone is in their journey before suggesting who they should meet." },
    { title: "Mutual value before introductions", body: "Look for meaningful intersections where both people may have something to give and gain." },
    { title: "Evolution before static profiles", body: "People and businesses change. Their understanding should be able to change too." },
  ],

  buttons: {
    secondary: { label: "What is an ID?", href: "/what-is-id" },
    primary: "Explore your District",
  },
} as const;
