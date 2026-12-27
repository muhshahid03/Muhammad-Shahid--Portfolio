"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { CASES } from "@/lib/cases";
import Chapter from "./Chapter";

export default function Projects() {
  const [i, setI] = useState(0);
  const c = CASES[i];
  return (
    <section id="projects" className="section alt">
      <div className="wrap">
        <div className="section-head">
          <Chapter n={8} />
          <h2>
            <span className="num">08</span>The proof: three projects
          </h2>
          <p>Pick a project. Each shows the before, the after, and how one number traces back to its source.</p>
        </div>
        <div className="tabs" role="tablist" aria-label="Case studies">
          {CASES.map((x, k) => (
            <button
              key={x.slug}
              type="button"
              role="tab"
              id={`tab-${x.slug}`}
              aria-selected={i === k}
              aria-controls="case-panel"
              className={i === k ? "on" : ""}
              onClick={() => setI(k)}
            >
              {x.title.split(":")[0].split(",")[0]}
            </button>
          ))}
        </div>
        <div className="win case-win" role="tabpanel" id="case-panel" aria-labelledby={`tab-${c.slug}`}>
          <div className="win-bar">
            <i />
            <i />
            <i />
            <span>case / {c.slug}</span>
          </div>
          <div className="case-body">
            <div className="case-cover">
              {c.cover ? (
                <Image key={c.slug} src={c.cover.src} alt={c.cover.alt} width={c.width} height={c.height} sizes="(max-width: 860px) 92vw, 520px" />
              ) : (
                <span className="cs-cover-text">{c.tags[0]}</span>
              )}
            </div>
            <div className="case-info">
              <h3>{c.title}</h3>
              <div className="ba">
                <div>
                  <p className="ba-k">Before</p>
                  <p>{c.before}</p>
                </div>
                <div>
                  <p className="ba-k ok">After</p>
                  <p>{c.after}</p>
                </div>
              </div>
              <ol className="trace" aria-label="Trace from metric to source">
                <li>
                  <span>Metric</span>
                  {c.trace.metric}
                </li>
                <li>
                  <span>Record</span>
                  {c.trace.record}
                </li>
                <li>
                  <span>Source</span>
                  {c.trace.source}
                </li>
              </ol>
              <p className="tag-line">
                {c.tags.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </p>
              <Link href={`/work/${c.slug}`} className="btn primary">
                Read the full case study &rarr;
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
