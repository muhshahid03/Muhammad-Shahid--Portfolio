import Image from "next/image";
import { POSITIONING_LONG, RESUME } from "@/lib/data";
import { DownloadIcon } from "./icons";

export default function Hero() {
  return (
    <section className="hero">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="chapter">Chapter 1 <span aria-hidden="true">&middot;</span> The mess</p>
          <p className="eyebrow">Muhammad Shahid Zafar &middot; E-commerce data analyst</p>
          <h1 className="pos">
            <span className="w">
              <span>I fix the product data</span>
            </span>{" "}
            <span className="w hl">
              <span>behind your online store.</span>
            </span>
          </h1>
          <p className="lead">{POSITIONING_LONG}</p>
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
