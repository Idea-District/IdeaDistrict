/** How it works `/how-it-works`, word for word from the client's Framer draft (docs/CONTENT.md). */

export const HOW_IT_WORKS = {
  heading: "A journey that gets richer as you use it.",
  sub: "Idea District begins with your context, then gives you ways to explore, learn and discover. The experience is designed to connect those activities rather than leave them as separate tools.",

  /** `scene` is what the pinned picture shows beside each step (src/scenes/types.ts). */
  steps: [
    { n: "01", title: "START WITH YOUR CONTEXT", body: "Share what you’re building, the challenges you’re facing and what you’re working towards.", scene: "empty" },
    { n: "02", title: "BUILD YOUR DISTRICT", body: "Your journey, business, needs and capabilities form a space you can keep updating.", scene: "district" },
    { n: "03", title: "SPEND TIME IN THE CAFE", body: "Daily Brew, Open Table and Quick Breaks give you reasons to return and engage.", scene: "cafe" },
    { n: "04", title: "USE YOUR TOOLKIT", body: "Ask ID, explore industries and run simulations to think through possible next moves.", scene: "toolkit" },
    { n: "05", title: "DISCOVER MEANINGFUL INTERSECTIONS", body: "Explore other founders’ Districts and understand why a connection may be relevant.", scene: "bridge" },
    { n: "06", title: "LEARN AND UPDATE", body: "Reflect on interactions and outcomes, then update the context you choose to share.", scene: "newtile" },
  ],

  button: "Experience the full journey",
} as const;
