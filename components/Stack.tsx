import { tc } from "@/lib/titlecase";
const IN = ["Amazon", "eBay", "Walmart", "Shopify", "B2B platforms", "Excel and Google Sheets", "Power BI"];
const OUT = [
  "Your prices, traced to the row",
  "Every channel's stock matched",
  "A weekly error check you can open",
  "A clean catalogue file for each channel",
];

export default function Stack() {
  return (
    <section id="stack" className="section stack">
      <div className="wrap">
        <h2 className="mid-h">{tc("Plugs into the stack you already run")}</h2>
        <div className="stack-grid">
          <ul className="stack-in" aria-label="Connects to">
            <li className="stack-k">Connects to</li>
            {IN.map((x) => (
              <li key={x}>
                <span>{x}</span>
                <i aria-hidden="true" />
              </li>
            ))}
          </ul>
          <div className="win stack-win" aria-hidden="true">
            <div className="win-bar">
              <span>Catalogue / PS-10482</span>
            </div>
            <div className="stack-body">
              <div className="stack-rows">
                <p>Amazon listing</p>
                <p>Pricing rule</p>
                <p>Competitor check</p>
                <p>Vendor cost</p>
                <p className="on">Source row 18,204</p>
              </div>
              <div className="stack-num">
                <small>vendor_prices.csv &middot; row 18,204</small>
                <strong>14.20</strong>
              </div>
            </div>
          </div>
          <ul className="stack-out" aria-label="In two weeks">
            <li className="stack-k">In two weeks</li>
            {OUT.map((x) => (
              <li key={x}>
                <i aria-hidden="true" />
                <span>{x}</span>
              </li>
            ))}
          </ul>
        </div>
        <a className="orb-btn" href="#contact">
          Run it on
          <br />
          your data
        </a>
      </div>
    </section>
  );
}
