import { BRIDGES, chapter } from "@/lib/story";

/**
 * The thread between two chapters. A line grows from the last sentence of one chapter into a numbered node that opens
 * the next. StoryThread writes --p (0 to 1) on each bridge from the scroll position; the drawing is pure CSS.
 */
export default function Bridge({ from }: { from: number }) {
  const next = chapter(from + 1);
  return (
    <a className="bridge" href={`#${next.id}`} aria-label={`Continue to chapter ${next.n}: ${next.title}`}>
      <span className="bridge-text">{BRIDGES[from]}</span>
      <span className="bridge-rail" aria-hidden="true">
        <span className="bridge-fill" />
      </span>
      <span className="bridge-node" aria-hidden="true">
        {next.n}
      </span>
      <span className="bridge-next">
        Chapter {next.n} &middot; {next.title}
      </span>
    </a>
  );
}
