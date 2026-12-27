"use client";

import type { CSSProperties } from "react";
import { useInView } from "./useInView";
import { SHOW_GAPS } from "./Gap";

/** My own method for catalogue data. Each step says what I do, what it catches and what the owner gets. */
const STEPS = [
  {
    title: "Count",
    does: "List every product, channel and price source, and count what is live where.",
    catches: "Products missing from a channel, duplicates and orphan listings.",
    gives: "A one-page map of your catalogue.",
  },
  {
    title: "Catch",
    does: "Run rule checks on price, quantity and listing fields, and flag what breaks them.",
    catches: "Prices below cost, stale or negative stock, empty titles and mismatched details.",
    gives: "A ranked list of errors, worst first.",
  },
  {
    title: "Correct",
    does: "Fix the data at the source with repeatable steps in Power Query, SQL or Python, not by hand.",
    catches: "The same error coming back after every vendor update.",
    gives: "Clean files and the steps that made them.",
  },
  {
    title: "Compare",
    does: "Check prices and markups against competitors and vendor costs.",
    catches: "Products priced too low to profit or too high to sell.",
    gives: "Price and markup recommendations.",
  },
  {
    title: "Check",
    does: "Set up a weekly routine and a dashboard so errors show up in days, not months.",
    catches: "Quiet drift between your data and each marketplace.",
    gives: "A routine you can run without me.",
  },
];

export default function Process() {
  const [ref, seen] = useInView<HTMLDivElement>(0.3);
  return (
    <section id="process" className="section">
      <div className="wrap">
        <div className="section-head">
          <h2>
            <span className="num">04</span>My process: the 5C catalogue check
          </h2>
          <p>
            The method I use on catalogue data: Count, Catch, Correct, Compare, Check. Each step has one job and one thing
            you receive.
          </p>
        </div>
        <div className="flow-wrap" ref={ref}>
          <ol className={`flow${seen ? " in" : ""}`}>
            <span className="flow-line" aria-hidden="true" />
            {STEPS.map((s, i) => (
              <li key={s.title} className="flow-step" style={{ "--i": i } as CSSProperties}>
                <span className="flow-dot" aria-hidden="true">
                  {i + 1}
                </span>
                <h4>{s.title}</h4>
                <p>{s.does}</p>
                <p className="flow-k">Catches</p>
                <p>{s.catches}</p>
                <p className="flow-k">You get</p>
                <p>{s.gives}</p>
              </li>
            ))}
          </ol>
        </div>
        {SHOW_GAPS && <p className="gap-chip">ADD FIGURE: typical time each step takes, and one real result of running all five</p>}
        <div className="cta-band">
          <h3>Have a catalogue that needs this?</h3>
          <p>Send me one line about your store. I reply with what I would check first.</p>
          <div className="cta-row">
            <a className="btn primary" href="#contact">
              Start with a message
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
