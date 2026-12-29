"use client";

import Words from "./Words";
import { useScrollVar } from "./useScrollVar";

export default function Manifesto() {
  const ref = useScrollVar<HTMLElement>();
  return (
    <section id="manifesto" className="manifesto track" ref={ref} aria-label="What I do">
      <div className="sticky mf-wrap">
        <p className="mf-text">
          <Words
            text="I fix the product data behind online stores: wrong prices, stale stock and broken listings. Every number I deliver traces back to its source."
            red={["traces back to its source"]}
          />
          <span className="mf-dot" aria-hidden="true" />
        </p>
      </div>
    </section>
  );
}
