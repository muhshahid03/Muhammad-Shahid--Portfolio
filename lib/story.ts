/** The thread: ids of the sections in order. Each bridge between two sections is a red line that drops into the next one. */
export const CHAPTERS = [
  { n: 1, id: "top", title: "Messy data" },
  { n: 2, id: "manifesto", title: "What I do" },
  { n: 3, id: "connect", title: "The map" },
  { n: 4, id: "lineage", title: "The address" },
  { n: 5, id: "stack", title: "Your stack" },
  { n: 6, id: "process", title: "The method" },
  { n: 7, id: "ask", title: "Ask" },
  { n: 8, id: "structure", title: "The structure" },
  { n: 9, id: "projects", title: "The proof" },
  { n: 10, id: "about", title: "The person" },
  { n: 11, id: "services", title: "The offer" },
  { n: 12, id: "skills", title: "The tools" },
  { n: 13, id: "contact", title: "Your move" },
] as const;

export const chapter = (n: number) => CHAPTERS[n - 1];
export const BRIDGES: Record<number, string> = {};
