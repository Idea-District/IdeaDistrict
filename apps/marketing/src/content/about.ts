/** About `/about`, word for word from the client's Framer draft (docs/CONTENT.md). */

export const ABOUT = {
  eyebrow: "ABOUT IDEA DISTRICT",
  /** Three lines, as in the draft. */
  heading: ["Ideas.", "People.", "Possibilities."],
  quote: "“The right connections shouldn’t depend on chance. They should emerge from understanding.”",
  body: "Idea District begins with entrepreneurship because building a business brings together uncertainty, decisions, changing needs and a constant search for the next useful possibility. Our ambition is to build a toolkit founders can return to throughout that journey.",
  buttons: {
    primary: "Come into the District",
    secondary: { label: "Back to Home", href: "/" },
  },
} as const;
