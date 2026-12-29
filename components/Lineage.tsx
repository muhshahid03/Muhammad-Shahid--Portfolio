"use client";

import type { CSSProperties } from "react";
import { useScrollVar } from "./useScrollVar";
import { tc } from "@/lib/titlecase";

/** One price, traced down to the row it came from. Sample values: 14.20 x 1.76 = 24.99. */
const LEVELS = [
  { tag: "Listing", name: "Amazon listing", sub: "SKU PS-10482", big: "$24.99", k: "Price shown to shoppers", head: "Every Price Has a Source.", text: "Start at the number a shopper sees on Amazon. Nothing on this page is a dead end." },
  { tag: "Rule", name: "Pricing rule", sub: "Markup 1.76", big: "$14.20 x 1.76", k: "Vendor cost times markup", head: "Different Channels. Same Rule.", text: "The same markup rule feeds Amazon, eBay and Walmart, so one change reaches every channel." },
  { tag: "Check", name: "Competitor check", sub: "Lowest $25.49", big: "$25.49", k: "Lowest competitor price", head: "Priced Against the Market.", text: "Each price is compared with competitors, so it stays under the market without selling at a loss." },
  { tag: "Cost", name: "Vendor cost", sub: "Updated 2 days ago", big: "$14.20", k: "Cost from the vendor list", head: "Costs Stay Current.", text: "Vendor costs are refreshed from each price list, so a price is never built on old data." },
  { tag: "Source", name: "Source row", sub: "vendor_prices.csv", big: "Row 18,204", k: "Imported as it was received", head: "Every Number Leads Back to the Original Record.", text: "Open the exact row in the vendor file. Nothing is rounded, merged or changed on the way." },
];

export default function Lineage() {
  const ref = useScrollVar<HTMLElement>();
  const n = LEVELS.length;
  const win = (i: number) => ({ "--a": (0.3 + (i / n) * 0.62).toFixed(3), "--b": i === n - 1 ? "2" : (0.3 + ((i + 1) / n) * 0.62).toFixed(3) }) as CSSProperties;
  return (
    <section id="lineage" className="lineage track" ref={ref} aria-label="Every price has an address">
      <div className="sticky">
        <h2 className="big-h">
          Every Price
          <br />
          Has an Address.
        </h2>
        <div className="ln-tilt">
          <div className="win ln-win" role="img" aria-label="A price traced through five levels to its source row">
            <div className="win-bar">
              <span>Catalogue / Amazon / PS-10482</span>
              <span>illustrative example</span>
            </div>
            <div className="ln-grid">
              <ol className="ln-list">
                {LEVELS.map((l, i) => (
                  <li key={l.tag} className="ln-row" style={win(i)}>
                    <span className="ln-i">{i + 1}</span>
                    <span>
                      <b>{l.name}</b>
                      <small>{l.sub}</small>
                    </span>
                  </li>
                ))}
              </ol>
              <div className="ln-detail">
                {LEVELS.map((l, i) => (
                  <div key={l.tag} className="ln-val" style={win(i)}>
                    <small>{l.k}</small>
                    <strong>{l.big}</strong>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="ln-steps">
          {LEVELS.map((l, i) => (
            <div key={l.tag} className="ln-step" style={win(i)}>
              <p className="ln-n">
                {i + 1} / {n}
              </p>
              <h3>{tc(l.head ?? "")}</h3>
              <p>{l.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
