"use client";

import type { CSSProperties } from "react";
import { useInView } from "./useInView";

const STEPS = [
  { title: "Brief", text: "A short chat or message about your goal, your data and your deadline." },
  { title: "Audit", text: "I look at the data: what is there, what is missing and what needs fixing." },
  { title: "Build", text: "Cleaning, analysis and dashboards, with progress shared along the way." },
  { title: "Review", text: "We go through the results together and I adjust based on your feedback." },
  { title: "Handover", text: "You get the files, a plain-language summary and a walkthrough. Questions after delivery are welcome." },
];

export default function ServiceFlow() {
  const [ref, seen] = useInView<HTMLDivElement>(0.35);
  return (
    <div className="flow-wrap" ref={ref}>
      <div className="sub-head">
        <h3>How a project runs, start to finish</h3>
        <p>Five clear steps, so you always know what happens next.</p>
      </div>
      <ol className={`flow${seen ? " in" : ""}`}>
        <span className="flow-line" aria-hidden="true" />
        {STEPS.map((s, i) => (
          <li key={s.title} className="flow-step" style={{ "--i": i } as CSSProperties}>
            <span className="flow-dot" aria-hidden="true">
              {i + 1}
            </span>
            <h4>{s.title}</h4>
            <p>{s.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
