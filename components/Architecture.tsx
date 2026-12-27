import Chapter from "./Chapter";

const CARDS = [
  { k: "Product", t: "One record per product. Price, quantity, title and listing fields live on that record, so there is one version of the truth." },
  { k: "Channel", t: "Amazon, eBay, Walmart, Shopify and B2B platforms are views of the same product, not five separate spreadsheets." },
  { k: "Time", t: "Every price and quantity change is dated, so I can show what changed and when, not only what is true today." },
  { k: "Source", t: "Every value points back to the vendor file or feed it came from. When a number looks wrong, I open the row." },
];

export default function Architecture() {
  return (
    <section id="structure" className="section alt">
      <div className="wrap">
        <div className="section-head">
          <Chapter n={7} />
          <h2>
            <span className="num">07</span>How I organise a catalogue
          </h2>
          <p>Four ideas hold every catalogue I work on together.</p>
        </div>
        <div className="arch-grid">
          {CARDS.map((c, i) => (
            <div key={c.k} className="card arch-card">
              <p className="arch-no">0{i + 1}</p>
              <h3>{c.k}</h3>
              <p>{c.t}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
