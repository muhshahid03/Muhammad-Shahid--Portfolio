const STEPS = [
  { when: "Day 1", title: "Share", text: "You send me one file or a read-only export from a channel. Nothing else is needed." },
  { when: "First week", title: "Map", text: "I map your products, channels and sources, and send you a ranked list of the worst errors." },
  { when: "Second week", title: "Fix and keep", text: "Corrections go in, and a weekly check starts so the errors do not come back." },
];

/** How a project begins. This is the proposed timeline; adjust it to how you really work. */
export default function StartSteps() {
  return (
    <div className="start">
      <h3>Plugs into what you already use</h3>
      <p className="start-stack">
        Marketplaces: Amazon, eBay, Walmart, Shopify, B2B platforms &middot; Files: Excel, Google Sheets, CSV &middot; Data: SQL,
        Power Query, Power BI &middot; Orders: your order management system
      </p>
      <ol className="start-steps">
        {STEPS.map((s) => (
          <li key={s.title}>
            <p className="start-when">{s.when}</p>
            <h4>{s.title}</h4>
            <p>{s.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
