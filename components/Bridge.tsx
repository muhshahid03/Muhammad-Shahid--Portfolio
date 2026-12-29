import { chapter } from "@/lib/story";

/** The red thread between two sections: a line that drops from the section above and ends in a dot. StoryThread sets --p. */
export default function Bridge({ from }: { from: number }) {
  const next = chapter(from + 1);
  return (
    <a className="bridge" data-nodot={from === 1 ? "" : undefined} data-anchor={from <= 2 ? "" : undefined} href={`#${next.id}`} aria-label={`Continue to ${next.title}`}>
      <span className="bridge-rail" aria-hidden="true">
        <span className="bridge-fill" />
        <span className="bridge-dot" />
      </span>
    </a>
  );
}
