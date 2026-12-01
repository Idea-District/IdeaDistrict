/** What is ID? `/what-is-id`, word for word from the client's Framer draft (docs/CONTENT.md). */

export const WHAT_IS_ID = {
  eyebrow: "WHAT IS IDEA DISTRICT?",
  heading: "Your ID is a living understanding of your journey.",
  sub: "Not another CV. Not a list of contacts. A personal space that can evolve as you build, decide, learn and explore.",

  itemsHeading: "What goes into your ID?",
  /** Each item maps to a room in the District (see src/scenes/sample.ts). */
  items: [
    { n: "01", title: "Your journey", body: "Milestones, decisions, experiences and lessons.", room: "journey" },
    { n: "02", title: "Your business", body: "What you’re building, its stage, challenges and direction.", room: "business" },
    { n: "03", title: "Your needs and aspirations", body: "What could help you move forward and what you’re working towards.", room: "needs" },
    { n: "04", title: "Your capabilities", body: "What you have done, learned and are willing to share.", room: "capabilities" },
  ],

  district: {
    eyebrow: "YOUR DISTRICT",
    heading: "A space that grows with the person building it.",
    body: "You choose what to add. As your business and circumstances change, you can update your context and decide what others can discover.",
    button: "Enter the experience",
  },
} as const;
