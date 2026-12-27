/** The site is one story in twelve chapters: a store's data goes wrong, and here is how it gets fixed. */
export const CHAPTERS = [
  { n: 1, id: "top", title: "The mess" },
  { n: 2, id: "manifesto", title: "The belief" },
  { n: 3, id: "connect", title: "The map" },
  { n: 4, id: "lineage", title: "The address" },
  { n: 5, id: "process", title: "The method" },
  { n: 6, id: "ask", title: "The question" },
  { n: 7, id: "structure", title: "The structure" },
  { n: 8, id: "projects", title: "The proof" },
  { n: 9, id: "about", title: "The person" },
  { n: 10, id: "services", title: "The offer" },
  { n: 11, id: "skills", title: "The stack" },
  { n: 12, id: "contact", title: "Your move" },
] as const;

export const chapter = (n: number) => CHAPTERS[n - 1];

/** The line that closes chapter n and leads into chapter n + 1. */
export const BRIDGES: Record<number, string> = {
  1: "Prices drift, stock goes stale, listings break. What do I believe about that?",
  2: "Start by seeing where every product lives.",
  3: "Then ask where one number came from.",
  4: "Finding the source is step one of a method.",
  5: "Once the data is clean, you can question it.",
  6: "That works because of how the catalogue is organised.",
  7: "Here is the proof, in three projects.",
  8: "Behind the projects is a person.",
  9: "Here is what I can do for your store.",
  10: "These are the tools I do it with.",
  11: "Ready to put your catalogue in order?",
};
