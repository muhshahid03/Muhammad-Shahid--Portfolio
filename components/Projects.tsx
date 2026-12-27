import Image from "next/image";
import Link from "next/link";
import { CASES } from "@/lib/cases";
import Chapter from "./Chapter";

export default function Projects() {
  return (
    <section id="projects" className="section alt">
      <div className="wrap">
        <div className="section-head">
          <Chapter n={3} />
          <h2>
            <span className="num">03</span>Case studies: the proof
          </h2>
          <p>Three projects, each with the problem, what I found, how I solved it and what changed.</p>
        </div>
        <div className="cs-grid">
          {CASES.map((c, i) => (
            <Link key={c.slug} href={`/work/${c.slug}`} className="cs-card">
              <div className="cs-cover">
                {c.cover ? (
                  <Image src={c.cover.src} alt={c.cover.alt} width={c.width} height={c.height} sizes="(max-width: 860px) 92vw, 360px" />
                ) : (
                  <span className="cs-cover-text">{c.tags[0]}</span>
                )}
              </div>
              <p className="cs-no">Case study {i + 1}</p>
              <h3>{c.title}</h3>
              <p className="cs-hook">{c.hook}</p>
              <p className="tag-line">
                {c.tags.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </p>
              <span className="cs-more">Read the case study &rarr;</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
