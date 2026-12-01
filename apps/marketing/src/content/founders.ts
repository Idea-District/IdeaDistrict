/** For Founders `/for-founders`, word for word from the client's Framer draft (docs/CONTENT.md). */

export const FOUNDERS = {
  eyebrow: "FOR FOUNDERS",
  heading: "A toolkit for every stage of building.",
  sub: "Whether you’re exploring an idea, finding your first customers, building a team or navigating a difficult decision, your District is a place to work through what comes next.",

  /** `place` picks the small picture of where the tool lives (src/components/HexMap.tsx). */
  tools: [
    { n: "01", title: "ASK ID", body: "Talk through a business question, clarify a problem or organise your thinking.", place: "askid" },
    { n: "02", title: "SIMULATIONS", body: "Explore hypothetical choices, constraints and trade-offs before acting.", place: "simulator" },
    { n: "03", title: "EXPLORE INDUSTRIES", body: "Learn about markets, business models and areas you may want to investigate.", place: "industries" },
    { n: "04", title: "THE CAFE", body: "Join daily prompts, topic tables and quick activities with fellow founders.", place: "cafe" },
    { n: "05", title: "DISCOVER PEOPLE", body: "Explore founder Districts and understand possible reasons to connect.", place: "islands" },
    { n: "06", title: "OPPORTUNITIES", body: "Explore relevant opportunities, open calls and challenges as the ecosystem grows.", place: "harbour" },
  ],

  button: "Step inside Idea District",
} as const;
