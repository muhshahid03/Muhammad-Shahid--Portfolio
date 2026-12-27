/** The site is one story in nine chapters: a store's data goes wrong, and here is how it gets fixed. */
export const CHAPTERS = [
  { n: 1, id: "top", title: "The mess" },
  { n: 2, id: "about", title: "The person" },
  { n: 3, id: "projects", title: "The proof" },
  { n: 4, id: "experience", title: "The practice" },
  { n: 5, id: "process", title: "The method" },
  { n: 6, id: "connect", title: "The connection" },
  { n: 7, id: "skills", title: "The tools" },
  { n: 8, id: "services", title: "The offer" },
  { n: 9, id: "contact", title: "Your move" },
] as const;

export const chapter = (n: number) => CHAPTERS[n - 1];

/** The line that closes chapter n and leads into chapter n + 1. */
export const BRIDGES: Record<number, string> = {
  1: "Prices drift, stock goes stale, listings break. So who keeps it in order?",
  2: "Talk is cheap. Here is the proof.",
  3: "Where did I learn to do this? On the job.",
  4: "Every fix followed the same five steps.",
  5: "Here is how those steps connect a whole store.",
  6: "Built with a small set of tools.",
  7: "Here is what that means for your store.",
  8: "Ready to put your catalogue in order?",
};
