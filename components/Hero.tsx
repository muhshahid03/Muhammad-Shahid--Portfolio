import Image from "next/image";
import type { CSSProperties } from "react";
import { RESUME } from "@/lib/data";
import Facets from "./Facets";
import Typed from "./Typed";
import Socials from "./Socials";
import { ChartIcon, CodeIcon, DatabaseIcon, DownloadIcon, GridIcon } from "./icons";

const SATELLITES = [
  { a: "0deg", title: "Power BI", icon: <ChartIcon /> },
  { a: "90deg", title: "SQL", icon: <DatabaseIcon /> },
  { a: "180deg", title: "Python", icon: <CodeIcon /> },
  { a: "270deg", title: "Excel", icon: <GridIcon /> },
];

export default function Hero() {
  return (
    <section className="hero">
      <Facets />
      <div className="blob b1" aria-hidden="true"></div>
      <div className="blob b2" aria-hidden="true"></div>
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="hello">Hello, I&apos;m</p>
          <h1>
            <span className="w">
              <span>Muhammad</span>
            </span>{" "}
            <span className="w hl">
              <span>Shahid Zafar</span>
            </span>
          </h1>
          <Typed />
          <p className="lead">
            I turn raw sales and retail data into dashboards and analysis that managers can act on. My work is Power BI,
            SQL, Python and Excel.
          </p>
          <div className="cta-row">
            <a className="btn primary" href="#projects">
              See my projects
            </a>
            <a className="btn" href={RESUME} download>
              Download CV <DownloadIcon />
            </a>
            <a className="btn" href="#contact">
              Contact me
            </a>
          </div>
          <Socials className="hero-socials" />
        </div>
        <div className="orbit" aria-hidden="false">
          <div className="ring ring-a"></div>
          <div className="ring ring-b"></div>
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
          <div className="spin">
            {SATELLITES.map((s) => (
              <div key={s.a} className="sat" style={{ "--a": s.a } as CSSProperties}>
                <div className="fix">
                  <span className="rev" title={s.title}>
                    {s.icon}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
