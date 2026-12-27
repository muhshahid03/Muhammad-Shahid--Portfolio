import { chapter } from "@/lib/story";

/** Small label above a section heading: "Chapter 3 · The proof". */
export default function Chapter({ n }: { n: number }) {
  const c = chapter(n);
  return (
    <p className="chapter">
      Chapter {c.n} <span aria-hidden="true">&middot;</span> {c.title}
    </p>
  );
}
