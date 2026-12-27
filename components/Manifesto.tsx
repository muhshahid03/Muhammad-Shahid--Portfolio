"use client";

import type { CSSProperties } from "react";
import { useScrollVar } from "./useScrollVar";

const LINES = [
  "Every sale starts as a row in a spreadsheet.",
  "When the row is wrong, the sale is wrong.",
  "A price that drifted. A count that went stale. A listing with no title.",
  "I make the rows right, and I keep them right.",
];

export default function Manifesto() {
  const ref = useScrollVar<HTMLElement>();
  return (
    <section id="manifesto" className="manifesto" ref={ref} aria-label="What I believe">
      <div className="mf-stage">
        <p className="chapter">Chapter 2 &middot; The belief</p>
        <div className="mf-lines">
          {LINES.map((t, i) => (
            <p key={t} className="mf-line" style={{ "--a": (i * 0.2).toFixed(2) } as CSSProperties}>
              {t}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
