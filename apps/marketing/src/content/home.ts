/** Home `/`, word for word from the client's Framer draft (docs/CONTENT.md). */

export const HOME = {
  hero: {
    /** Three lines, as in the draft. */
    headline: ["Your next", "move starts", "here."],
    sub: "Building something isn't easy. You don't have to figure everything out alone.",
    primary: "Build your ID",
    secondary: { label: "Discover how it works", href: "/how-it-works" },
  },

  marquee: "MORE THAN A PROFILE • A LIVING UNDERSTANDING •",

  cards: {
    green: {
      heading: "Your journey is bigger than your profile.",
      body: "A profile tells people what you’ve done. Your District can help tell the story of what you’re building, what you’ve learned, what you’re exploring and where you want to go next.",
      button: { label: "Discover what an ID is", href: "/what-is-id" },
    },
    persimmon: {
      heading: "Not just who you are. What could happen next?",
      body: "Your context evolves. Your ID evolves with it, based on the information and experiences you choose to share.",
    },
  },

  /** Shown with the second card. Each one maps to a room in the District (see src/scenes/sample.ts). */
  words: [
    { word: "JOURNEY", room: "journey" },
    { word: "BUSINESS", room: "business" },
    { word: "NEEDS", room: "needs" },
    { word: "CAPABILITIES", room: "capabilities" },
  ],

  toolkit: {
    eyebrow: "ONE DISTRICT, MANY WAYS FORWARD",
    heading: "A toolkit for the journey of building.",
    sub: "Think, experiment, learn, connect and keep moving, all within one founder space.",
    items: [
      { n: "01", title: "A place to drop in", body: "Enter the District Cafe for daily prompts, open conversations and quick breaks." },
      { n: "02", title: "A space that is yours", body: "Build your evolving District with your journey, business, needs and progress." },
      { n: "03", title: "A toolkit to move forward", body: "Ask ID, explore industries, run thought experiments and discover possible intersections." },
    ],
  },

  steps: {
    items: [
      { n: "01", word: "ENTER", body: "Arrive at the Cafe or step into your own District." },
      { n: "02", word: "EXPLORE", body: "Find ideas, tools, conversations and people worth discovering." },
      { n: "03", word: "LEARN", body: "Use questions, simulations and interactions to develop your thinking." },
      { n: "04", word: "UPDATE", body: "Reflect on interactions and outcomes, then update the context you choose to share." },
    ],
    button: { label: "See the full journey", href: "/how-it-works" },
  },

  closing: {
    eyebrow: "YOUR NEXT MOVE STARTS WITH YOU",
    heading: "Come in. Make yourself at home.",
    sub: "Start building your District and explore what could be possible.",
    button: "Create your ID",
  },
} as const;
