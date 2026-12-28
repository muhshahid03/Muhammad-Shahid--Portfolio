"use client";

import Words from "./Words";
import { useScrollVar } from "./useScrollVar";

const STEPS = [
  { t: "Count", d: "List every product, channel and price source." },
  { t: "Catch", d: "Run rule checks and rank the errors, worst first." },
  { t: "Correct", d: "Fix the data at the source, with repeatable steps." },
  { t: "Compare", d: "Check prices against competitors and vendor costs." },
  { t: "Check", d: "A weekly routine, so errors show up in days." },
];

export default function Systems() {
  const ref = useScrollVar<HTMLElement>();
  return (
    <section id="process" className="systems track" ref={ref} aria-label="I start where spreadsheets stop">
      <div className="sticky">
        <h2 className="sys-h" aria-label="I start where spreadsheets stop.">
          <Words text="I start where spreadsheets stop." />
        </h2>
        <p className="sys-side">
          Product data lives in vendor files, order systems and marketplace exports. I turn it into one living catalogue.
        </p>
        <div className="stage" data-scene="systems" />
        <p className="sys-axis" aria-hidden="true">
          4+ CHANNELS &rarr; 1 CATALOGUE
        </p>
        <ol className="sys-steps">
          {STEPS.map((s, i) => (
            <li key={s.t} style={{ "--a": (0.45 + i * 0.1).toFixed(2) } as React.CSSProperties}>
              <i aria-hidden="true" />
              <b>{s.t}</b>
              <span>{s.d}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
