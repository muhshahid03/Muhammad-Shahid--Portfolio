import Image from "next/image";
import type { CSSProperties } from "react";
import { POSITIONING, POSITIONING_LONG } from "@/lib/data";

export default function Hero() {
  return (
    <section className="hero">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="chapter">Chapter 1 <span aria-hidden="true">&middot;</span> The mess</p>
          <p className="eyebrow who">
            <Image src="/img/shahid.jpeg" alt="Portrait of Muhammad Shahid Zafar" width={96} height={96} sizes="44px" preload />
            <span>Muhammad Shahid Zafar &middot; E-commerce data analyst</span>
          </p>
          <h1 className="pos" aria-label={POSITIONING}>
            {POSITIONING.split(" ").map((w, i) => (
              <span key={i} aria-hidden="true">
                <span className={`w${i >= 5 ? " hl" : ""}`} style={{ "--i": i } as CSSProperties}>
                  <span>{w}</span>
                </span>{" "}
              </span>
            ))}
          </h1>
          <p className="lead">{POSITIONING_LONG}</p>
          <p className="io" aria-label="In: channels and products. Out: one clean catalogue.">
            <span><b>IN</b> 4+ channels, 3M+ products</span>
            <span className="arrow" aria-hidden="true">&rarr;</span>
            <span><b>OUT</b> one clean catalogue</span>
          </p>
          <div className="cta-row">
            <a className="btn primary" href="#projects">
              Read the case studies
            </a>
            <a className="btn" href="#contact">
              Contact me
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
