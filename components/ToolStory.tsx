"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";

/* ---------- helpers ---------- */

function useInView<T extends Element>(threshold = 0.3) {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      setSeen(true);
      return;
    }
    // Starts when enough of the panel is visible and resets once it has fully left the screen,
    // so the animation replays every time the visitor scrolls back to it.
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.intersectionRatio >= threshold) setSeen(true);
          else if (!e.isIntersecting) setSeen(false);
        });
      },
      { threshold: [0, threshold] },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, seen] as const;
}

const reduced = () => typeof window !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Reveals `total` characters over time once `start` is true. */
function useTyped(total: number, start: boolean, perTick = 2, tickMs = 22) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!start) {
      setN(0);
      return;
    }
    if (reduced()) {
      setN(total);
      return;
    }
    const id = setInterval(() => {
      setN((v) => {
        if (v >= total) {
          clearInterval(id);
          return total;
        }
        return Math.min(total, v + perTick);
      });
    }, tickMs);
    return () => clearInterval(id);
  }, [start, total, perTick, tickMs]);
  return n;
}

function CountUp({ to, start, prefix = "", suffix = "", decimals = 0 }: { to: number; start: boolean; prefix?: string; suffix?: string; decimals?: number }) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!start) {
      setV(0);
      return;
    }
    if (reduced()) {
      setV(to);
      return;
    }
    let raf = 0;
    const t0 = performance.now();
    const dur = 1400;
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / dur);
      setV(to * (1 - Math.pow(1 - p, 3)));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [start, to]);
  return (
    <>
      {prefix}
      {v.toFixed(decimals)}
      {suffix}
    </>
  );
}

/* ---------- tiny syntax highlighter ---------- */

type Lang = "m" | "sql" | "dax" | "excel" | "py";
const KW: Record<Lang, string> = {
  m: "let|in|each|type|if|then|else|and|or|not|null|true|false",
  sql: "SELECT|FROM|WHERE|GROUP BY|ORDER BY|AS|AND|OR|DESC|ASC|DATE|JOIN|ON|LIMIT",
  dax: "VAR|RETURN",
  excel: "(?!)",
  py: "import|from|as|def|return|for|in|if|else|None|True|False",
};
const CM: Record<Lang, string> = { m: "//.*", sql: "--.*", dax: "//.*|--.*", excel: "(?!)", py: "#.*" };
const FN: Record<Lang, string> = {
  m: "\\b[A-Z][A-Za-z]+\\.[A-Z]\\w+",
  sql: "\\b[A-Za-z_]+(?=\\()",
  dax: "\\b[A-Z][A-Za-z.]+(?=\\()",
  excel: "\\b[A-Z][A-Z.]+(?=\\()",
  py: "\\b[A-Za-z_]+(?=\\()",
};

interface Tok {
  t: string;
  c?: string;
}
function tokenize(code: string, lang: Lang): Tok[] {
  const re = new RegExp(
    `(${CM[lang]})|("(?:[^"]|"")*"|'[^']*')|\\b(${KW[lang]})\\b|(${FN[lang]})|(\\b\\d+(?:\\.\\d+)?\\b)`,
    lang === "sql" ? "gi" : "g",
  );
  const out: Tok[] = [];
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(code))) {
    if (m.index > last) out.push({ t: code.slice(last, m.index) });
    const cls = m[1] ? "cm" : m[2] ? "st" : m[3] ? "kw" : m[4] ? "fn" : "nu";
    out.push({ t: m[0], c: cls });
    last = m.index + m[0].length;
  }
  if (last < code.length) out.push({ t: code.slice(last) });
  return out;
}

function Code({ code, lang, n, typing }: { code: string; lang: Lang; n: number; typing: boolean }) {
  const toks = useMemo(() => tokenize(code, lang), [code, lang]);
  let left = n;
  const nodes: ReactNode[] = [];
  toks.forEach((tk, i) => {
    if (left <= 0) return;
    const part = tk.t.slice(0, left);
    left -= part.length;
    nodes.push(
      tk.c ? (
        <span key={i} className={`tok-${tk.c}`}>
          {part}
        </span>
      ) : (
        part
      ),
    );
  });
  return (
    <pre className="story-code" aria-label={`${lang.toUpperCase()} code example`}>
      <code>
        {nodes}
        {typing && n < code.length && <span className="story-caret" aria-hidden="true" />}
      </code>
    </pre>
  );
}

function Win({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="story-win">
      <div className="story-bar" aria-hidden="true">
        <i /> <i /> <i />
        <span>{title}</span>
      </div>
      <div className="story-body">{children}</div>
    </div>
  );
}

/* ---------- chapter 1: Excel ---------- */

const XL_CODE = `=TRIM(UPPER(A2))
=VALUE(SUBSTITUTE(SUBSTITUTE(B2,"$","")," ",""))
=IFERROR(XLOOKUP(A2,Vendors[SKU],Vendors[Cost]),"Check")
=ROUND(C2*1.25,2)`;

const XL_ROWS = [
  { raw: ["  ab-1001 ", "$12.50 ", "5 "], clean: ["AB-1001", "12.50", "5", "15.63"] },
  { raw: ["ab-1002", " $8.20", " 12"], clean: ["AB-1002", "8.20", "12", "10.25"] },
  { raw: [" AB-1003  ", "$31.00", "3"], clean: ["AB-1003", "31.00", "3", "38.75"] },
];

function ExcelStory() {
  const [ref, seen] = useInView<HTMLDivElement>();
  const n = useTyped(XL_CODE.length, seen, 2, 28);
  const done = n >= XL_CODE.length;
  return (
    <div ref={ref}>
      <Win title="Excel · cleaning formulas">
        <Code code={XL_CODE} lang="excel" n={n} typing={seen} />
        <div className={`xl-sheet${done ? " is-clean" : ""}`} role="table" aria-label="Sample sheet before and after cleaning">
          <div className="xl-row xl-head" role="row">
            <span>SKU</span>
            <span>Cost</span>
            <span>Qty</span>
            <span>Sell price</span>
          </div>
          {XL_ROWS.map((r, i) => (
            <div className="xl-row" role="row" key={i}>
              {r.clean.map((c, j) => (
                <span key={j} className={j === 3 ? "xl-new" : ""}>
                  {done ? c : (r.raw[j] ?? "—")}
                </span>
              ))}
            </div>
          ))}
        </div>
        <p className="story-note">{done ? "Clean, typed and priced with a 25% markup." : "Messy text in. Watch the formulas fix it."}</p>
      </Win>
    </div>
  );
}

/* ---------- chapter 2: Power Query ---------- */

const M_CODE = `let
    Source = Excel.Workbook(File.Contents("supplier_prices.xlsx"), null, true),
    Raw = Source{[Item="Prices", Kind="Sheet"]}[Data],
    Headers = Table.PromoteHeaders(Raw, [PromoteAllScalars=true]),
    Trimmed = Table.TransformColumns(Headers, {{"SKU", Text.Trim}, {"Brand", Text.Proper}}),
    Typed = Table.TransformColumnTypes(Trimmed, {{"Cost", type number}, {"Qty", Int64.Type}}),
    NoBlanks = Table.SelectRows(Typed, each [SKU] <> null and [Cost] > 0),
    Priced = Table.AddColumn(NoBlanks, "Sell Price", each Number.Round([Cost] * 1.25, 2), type number)
in
    Priced`;

const M_STEPS = ["Source", "Navigation", "Promoted Headers", "Trimmed Text", "Changed Type", "Removed Blank Rows", "Added Sell Price"];

function PowerQueryStory() {
  const [ref, seen] = useInView<HTMLDivElement>();
  const n = useTyped(M_CODE.length, seen, 3, 22);
  const typing = seen && n < M_CODE.length;
  const finished = n >= M_CODE.length;
  const lines = (M_CODE.slice(0, n).match(/\n/g) || []).length;
  return (
    <div ref={ref}>
      <Win title="Power Query · Advanced Editor (M)">
        <div className="pq-grid">
          <Code code={M_CODE} lang="m" n={n} typing={typing} />
          <ol className="pq-steps" aria-label="Applied steps">
            <li className="pq-title">Applied steps</li>
            {M_STEPS.map((s, i) => (
              <li key={s} className={finished || lines >= i + 2 ? "on" : ""}>
                <span aria-hidden="true">{finished || lines >= i + 2 ? "✓" : "·"}</span> {s}
              </li>
            ))}
          </ol>
        </div>
      </Win>
    </div>
  );
}

/* ---------- chapter 3: SQL ---------- */

const SQL_CODE = `SELECT date_trunc('month', order_date) AS month,
       category,
       SUM(quantity * unit_price) AS revenue
FROM orders
WHERE order_date >= DATE '2025-07-01'
GROUP BY 1, 2
ORDER BY 1, revenue DESC;`;

const SQL_ROWS = [
  ["2025-07", "Brakes", "61,240"],
  ["2025-07", "Filters", "44,905"],
  ["2025-07", "Lighting", "35,860"],
];

function SqlStory() {
  const [ref, seen] = useInView<HTMLDivElement>();
  const n = useTyped(SQL_CODE.length, seen, 2, 24);
  const done = n >= SQL_CODE.length;
  return (
    <div ref={ref}>
      <Win title="PostgreSQL · query">
        <Code code={SQL_CODE} lang="sql" n={n} typing={seen} />
        <div className={`sql-result${done ? " show" : ""}`} role="table" aria-label="Sample query result">
          <div className="sql-row sql-head" role="row">
            <span>month</span>
            <span>category</span>
            <span>revenue</span>
          </div>
          {SQL_ROWS.map((r, i) => (
            <div className="sql-row" role="row" key={i} style={{ transitionDelay: `${i * 140}ms` }}>
              {r.map((c, j) => (
                <span key={j}>{c}</span>
              ))}
            </div>
          ))}
        </div>
      </Win>
    </div>
  );
}

/* ---------- chapter 4: Python ---------- */

const PY_CODE = `import pandas as pd

df = pd.read_csv("orders.csv", parse_dates=["order_date"])
df["category"] = df["category"].str.strip().str.title()
df = df.dropna(subset=["sku", "unit_price"]).drop_duplicates("order_id")
df["revenue"] = df["quantity"] * df["unit_price"]

month = df["order_date"].dt.to_period("M")
monthly = df.groupby([month, "category"])["revenue"].sum()
monthly = monthly.unstack().div(1000).round(0)
print(monthly.tail(3))`;

const PY_ROWS = [
  ["2025-10", "86", "64", "55"],
  ["2025-11", "101", "75", "65"],
  ["2025-12", "146", "108", "94"],
];

function PythonStory() {
  const [ref, seen] = useInView<HTMLDivElement>();
  const n = useTyped(PY_CODE.length, seen, 3, 22);
  const done = n >= PY_CODE.length;
  return (
    <div ref={ref}>
      <Win title="Python · pandas (Jupyter)">
        <Code code={PY_CODE} lang="py" n={n} typing={seen} />
        <div className={`sql-result py-result${done ? " show" : ""}`} role="table" aria-label="Sample pandas output, revenue in thousands of dollars">
          <div className="sql-row sql-head" role="row">
            <span>month</span>
            <span>Brakes</span>
            <span>Filters</span>
            <span>Lighting</span>
          </div>
          {PY_ROWS.map((r, i) => (
            <div className="sql-row" role="row" key={i} style={{ transitionDelay: `${i * 140}ms` }}>
              {r.map((c, j) => (
                <span key={j}>{c}</span>
              ))}
            </div>
          ))}
        </div>
        <p className="story-note">Revenue in $K by category. The same answer as the SQL query, ready for charts or a model.</p>
      </Win>
    </div>
  );
}

/* ---------- chapter 5: Power BI ---------- */

const DAX_CODE = `Revenue MoM % =
VAR Cur = [Total Revenue]
VAR Prev = CALCULATE([Total Revenue], DATEADD('Date'[Date], -1, MONTH))
RETURN DIVIDE(Cur - Prev, Prev)`;

const MONTHS = ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const REV = [142, 168, 176, 205, 241, 348]; // $K, sums to 1,280
const DONUT = [
  { label: "Brakes", pct: 42, cls: "d1" },
  { label: "Filters", pct: 31, cls: "d2" },
  { label: "Lighting", pct: 27, cls: "d3" },
];

function PowerBiStory() {
  const [ref, seen] = useInView<HTMLDivElement>(0.25);
  const n = useTyped(DAX_CODE.length, seen, 2, 24);
  const max = 360;
  const bx = (i: number) => 26 + i * 44;
  const by = (v: number) => 110 - (v / max) * 100;
  const line = REV.map((v, i) => `${i ? "L" : "M"}${bx(i) + 13},${by(v)}`).join(" ");
  const R = 34;
  const C = 2 * Math.PI * R;
  let acc = 0;
  return (
    <div ref={ref} className={seen ? "pbi in" : "pbi"}>
      <Win title="Power BI · Sales overview (sample)">
        <div className="pbi-kpis">
          <div>
            <small>Revenue</small>
            <b>
              <CountUp to={1.28} start={seen} prefix="$" suffix="M" decimals={2} />
            </b>
          </div>
          <div>
            <small>Orders</small>
            <b>
              <CountUp to={18.4} start={seen} suffix="K" decimals={1} />
            </b>
          </div>
          <div>
            <small>Avg order</small>
            <b>
              <CountUp to={69.6} start={seen} prefix="$" decimals={1} />
            </b>
          </div>
        </div>
        <div className="pbi-charts">
          <figure>
            <svg viewBox="0 0 290 150" role="img" aria-label="Monthly revenue bar chart, July to December, rising to 348 thousand dollars">
              {REV.map((v, i) => (
                <g key={i}>
                  <rect className="pbi-bar" x={bx(i)} y={by(v)} width="26" height={110 - by(v)} rx="4" style={{ transitionDelay: `${i * 110}ms` }}>
                    <title>{`${MONTHS[i]}: $${v}K`}</title>
                  </rect>
                  <text x={bx(i) + 13} y="126" textAnchor="middle" className="pbi-t">
                    {MONTHS[i]}
                  </text>
                </g>
              ))}
              <path className="pbi-line" d={line} pathLength={1} />
            </svg>
            <figcaption>Monthly revenue ($K)</figcaption>
          </figure>
          <figure>
            <svg viewBox="0 0 110 150" role="img" aria-label="Donut chart of revenue share by category">
              <g transform="translate(55 58) rotate(-90)">
                {DONUT.map((d) => {
                  const len = (d.pct / 100) * C;
                  const off = -acc;
                  acc += len;
                  return (
                    <circle
                      key={d.label}
                      className={`pbi-seg ${d.cls}`}
                      r={R}
                      cx="0"
                      cy="0"
                      fill="none"
                      strokeWidth="16"
                      strokeDasharray={`${len - 1.5} ${C}`}
                      strokeDashoffset={off}
                    >
                      <title>{`${d.label}: ${d.pct}%`}</title>
                    </circle>
                  );
                })}
              </g>
              <g className="pbi-legend">
                {DONUT.map((d, i) => (
                  <g key={d.label} transform={`translate(22 ${118 + i * 11})`}>
                    <rect width="7" height="7" rx="2" className={d.cls} />
                    <text x="11" y="6.5" className="pbi-t">
                      {d.label}
                    </text>
                  </g>
                ))}
              </g>
            </svg>
            <figcaption>Share by category</figcaption>
          </figure>
        </div>
        <Code code={DAX_CODE} lang="dax" n={n} typing={seen} />
      </Win>
    </div>
  );
}

/* ---------- section ---------- */

const CHAPTERS = [
  {
    no: "01",
    title: "Excel: clean it",
    text: "Supplier files arrive with stray spaces, text numbers and mixed case. Layered formulas (TRIM, SUBSTITUTE, VALUE, XLOOKUP, IFERROR) turn them into clean, typed columns.",
    node: <ExcelStory />,
  },
  {
    no: "02",
    title: "Power Query: automate it",
    text: "The same cleaning, written once as M code. Every applied step is repeatable, so next week's file refreshes in one click instead of an hour of manual work.",
    node: <PowerQueryStory />,
  },
  {
    no: "03",
    title: "SQL: ask the question",
    text: "With the data in PostgreSQL, a short query answers the business question: monthly revenue by category, grouped and ranked.",
    node: <SqlStory />,
  },
  {
    no: "04",
    title: "Python: go deeper",
    text: "When the question outgrows a query, I switch to Python. Pandas cleans, reshapes and summarises the same data in a few lines, and scraping libraries collect it in the first place.",
    node: <PythonStory />,
  },
  {
    no: "05",
    title: "Power BI: show the answer",
    text: "A data model, a few DAX measures and clear visuals turn those numbers into a dashboard a manager can read in ten seconds.",
    node: <PowerBiStory />,
  },
] as const;

export default function ToolStory() {
  return (
    <div className="story">
      <div className="story-head">
        <h3>From messy data to a decision</h3>
        <p>
          A typical workflow in five steps, with the real code I write. The numbers here are illustrative sample data, not
          client data.
        </p>
      </div>
      {CHAPTERS.map((c) => (
        <article className="story-step" key={c.no}>
          <div className="story-copy">
            <span className="story-no">{c.no}</span>
            <h4>{c.title}</h4>
            <p>{c.text}</p>
          </div>
          <div className="story-visual">{c.node}</div>
        </article>
      ))}
    </div>
  );
}
