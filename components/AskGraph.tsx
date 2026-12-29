"use client";

import { useEffect, useRef, useState } from "react";
import { tc } from "@/lib/titlecase";

interface N {
  id: string;
  label: string;
  x: number;
  y: number;
}
const NODES: N[] = [
  { id: "file", label: "vendor_prices.csv", x: 78, y: 60 },
  { id: "comp", label: "Competitor feed", x: 78, y: 190 },
  { id: "oms", label: "Order system", x: 78, y: 320 },
  { id: "vendor", label: "Vendor cost", x: 232, y: 60 },
  { id: "price", label: "Pricing rule", x: 232, y: 190 },
  { id: "stock", label: "Stock count", x: 232, y: 320 },
  { id: "sku", label: "SKU PS-10482", x: 386, y: 190 },
  { id: "amazon", label: "Amazon", x: 534, y: 80 },
  { id: "ebay", label: "eBay", x: 534, y: 190 },
  { id: "walmart", label: "Walmart", x: 534, y: 300 },
];
const EDGES: [string, string][] = [
  ["file", "vendor"],
  ["vendor", "price"],
  ["comp", "price"],
  ["price", "sku"],
  ["oms", "stock"],
  ["stock", "sku"],
  ["sku", "amazon"],
  ["sku", "ebay"],
  ["sku", "walmart"],
];
const byId = Object.fromEntries(NODES.map((n) => [n.id, n]));
const ekey = (a: string, b: string) => `${a}>${b}`;

/** Each question walks a path through the graph, in order. Sample answers, clearly labelled as a demo. */
const QUESTIONS = [
  {
    q: "Where did the Amazon price for this SKU come from?",
    a: "Amazon shows $24.99. That is the vendor cost of $14.20 from vendor_prices.csv (row 18,204) times a 1.76 markup, kept under the lowest competitor at $25.49.",
    path: ["amazon", "sku", "price", "vendor", "file"],
  },
  {
    q: "Why did stock drop on Walmart?",
    a: "Walmart reads the shared stock count. Nine orders came through the order system and took it from 12 units to 3, so Walmart showed 3.",
    path: ["walmart", "sku", "stock", "oms"],
  },
  {
    q: "If the vendor changes the cost, what is affected?",
    a: "The new cost flows through the pricing rule to the SKU, then to Amazon, eBay and Walmart. One update fixes all three.",
    path: ["file", "vendor", "price", "sku", "amazon", "ebay", "walmart"],
  },
];

function pathEdges(path: string[]) {
  // edges are undirected for walking: match either direction
  const out: string[] = [];
  for (let i = 0; i < path.length - 1; i++) {
    const a = path[i];
    const b = path[i + 1];
    out.push(EDGES.some(([x, y]) => x === a && y === b) ? ekey(a, b) : ekey(b, a));
  }
  return out;
}

export default function AskGraph() {
  const [qi, setQi] = useState<number | null>(null);
  const [step, setStep] = useState(0); // how many nodes of the path are lit
  const [typed, setTyped] = useState(0);
  const timers = useRef<number[]>([]);

  const clear = () => {
    timers.current.forEach((t) => clearTimeout(t));
    timers.current = [];
  };
  useEffect(() => clear, []);

  const ask = (i: number) => {
    clear();
    setQi(i);
    setStep(0);
    setTyped(0);
    const { path, a } = QUESTIONS[i];
    path.forEach((_, k) => timers.current.push(window.setTimeout(() => setStep(k + 1), 350 + k * 380)));
    const start = 350 + path.length * 380;
    for (let c = 1; c <= a.length; c += 3) timers.current.push(window.setTimeout(() => setTyped(Math.min(a.length, c + 2)), start + (c / 3) * 14));
  };

  const cur = qi === null ? null : QUESTIONS[qi];
  const litNodes = new Set(cur ? cur.path.slice(0, step) : []);
  const walked = new Set(cur ? pathEdges(cur.path).slice(0, Math.max(0, step - 1)) : []);
  const onPath = litNodes.size;
  const walkedCount = walked.size;

  return (
    <section id="ask" className="section">
      <div className="wrap">
        <div className="section-head">
          <h2>{tc("Ask your catalogue a question")}</h2>
          <p>Pick a question. The answer walks the same path through the data that I would walk to fix it.</p>
        </div>
        <div className="ask-grid">
          <div className="win ask-chat">
            <div className="win-bar">
              <i />
              <i />
              <i />
              <span>ask / demo with sample data</span>
            </div>
            <div className="ask-body">
              {cur ? (
                <>
                  <p className="ask-q">{cur.q}</p>
                  <p className="ask-a" aria-live="polite">
                    {cur.a.slice(0, typed)}
                    {typed < cur.a.length && <span className="story-caret" />}
                  </p>
                </>
              ) : (
                <p className="ask-hint">Choose a question below.</p>
              )}
            </div>
            <div className="ask-btns" role="group" aria-label="Sample questions">
              {QUESTIONS.map((q, i) => (
                <button key={q.q} type="button" className={qi === i ? "on" : ""} onClick={() => ask(i)}>
                  {q.q}
                </button>
              ))}
            </div>
          </div>
          <a className="orb-btn small" href="#contact">
            Ask your
            <br />
            own numbers
          </a>
          <div className="win ask-graph">
            <div className="win-bar">
              <i />
              <i />
              <i />
              <span>
                {NODES.length} nodes &middot; {EDGES.length} edges
              </span>
            </div>
            <svg viewBox="0 0 612 380" role="img" aria-label="Graph of files, rules and sales channels">
              {EDGES.map(([a, b]) => (
                <line
                  key={ekey(a, b)}
                  className={`ag-edge${walked.has(ekey(a, b)) ? " walked" : ""}`}
                  x1={byId[a].x}
                  y1={byId[a].y}
                  x2={byId[b].x}
                  y2={byId[b].y}
                />
              ))}
              {NODES.map((n) => (
                <g key={n.id} className={`ag-node${litNodes.has(n.id) ? " on" : ""}`} transform={`translate(${n.x} ${n.y})`}>
                  <circle r="9" />
                  <text y="30" textAnchor="middle">
                    {n.label}
                  </text>
                </g>
              ))}
            </svg>
            <p className="ask-legend">
              <span>idle {NODES.length - onPath}</span>
              <span className="p">on the path {onPath}</span>
              <span className="w">walked edge {walkedCount}</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
