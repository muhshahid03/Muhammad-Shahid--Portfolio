import Image from "next/image";
import type { CSSProperties } from "react";
import { POSITIONING, POSITIONING_LONG, RESUME } from "@/lib/data";
import { DownloadIcon } from "./icons";

export default function Hero() {
  return (
    <section className="hero">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="chapter">Chapter 1 <span aria-hidden="true">&middot;</span> The mess</p>
          <p className="eyebrow">Muhammad Shahid Zafar &middot; E-commerce data analyst</p>
          <h1 className="pos" aria-label={POSITIONING}>
            {POSITIONING.split(" ").map((w, i) => (
              <span key={i} className={`w${i >= 5 ? " hl" : ""}`} aria-hidden="true" style={{ "--i": i } as CSSProperties}>
                <span>{w}</span>{" "}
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
            <a className="btn" href={RESUME} download>
              Download CV <DownloadIcon />
            </a>
          </div>
        </div>
        <div className="orbit still" aria-hidden="false">
          <div className="ring ring-a"></div>
          <div className="photo">
            <Image
              src="/img/shahid.jpeg"
              alt="Portrait of Muhammad Shahid Zafar"
              width={1024}
              height={1024}
              sizes="(max-width: 560px) 82vw, 400px"
              preload
            />
          </div>
        </div>
      </div>
    </section>
  );
}
