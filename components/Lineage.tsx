"use client";

import type { CSSProperties } from "react";
import { useScrollVar } from "./useScrollVar";

/** One price, traced down to the row it came from. Sample values: arithmetic checks out (14.20 x 1.76 = 24.99). */
const LEVELS = [
  { tag: "Listing", name: "Amazon listing, SKU PS-10482", detail: "Price shown to shoppers: $24.99" },
  { tag: "Rule", name: "Pricing rule", detail: "Vendor cost $14.20 x markup 1.76 = $24.99" },
  { tag: "Check", name: "Competitor check", detail: "Lowest competitor $25.49, so the price stays under it" },
  { tag: "Cost", name: "Vendor cost", detail: "Taken from the vendor price list, updated 2 days ago" },
  { tag: "Source", name: "Source row", detail: "vendor_prices.csv, row 18,204" },
];

export default function Lineage() {
  const ref = useScrollVar<HTMLElement>();
  return (
    <section id="lineage" className="lineage" ref={ref} aria-label="Every price has a source row">
      <div className="ln-stage">
        <div className="ln-copy">
          <p className="chapter">Chapter 4 &middot; The address</p>
          <h2>Every price has a source row.</h2>
          <p>
            When a number looks wrong, the fix starts with finding where it came from. Follow one price from the shopper
            down to the file.
          </p>
          <p className="ln-note">Illustrative example, not real client data.</p>
        </div>
        <div className="win ln-win" role="img" aria-label="A price traced through five levels to its source row">
          <div className="win-bar">
            <i />
            <i />
            <i />
            <span>trace / price / PS-10482</span>
          </div>
          <ol className="ln-list">
            {LEVELS.map((l, i) => (
              <li key={l.tag} className="ln-row" style={{ "--a": (0.08 + i * 0.17).toFixed(2) } as CSSProperties}>
                <span className="ln-dot">{i + 1}</span>
                <span className="ln-line" aria-hidden="true" />
                <div>
                  <p className="ln-tag">{l.tag}</p>
                  <p className="ln-name">{l.name}</p>
                  <p className="ln-detail">{l.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
