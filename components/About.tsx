import Image from "next/image";
import { CheckIcon } from "./icons";
import { tc } from "@/lib/titlecase";

const CHECKS = [
  { cls: "c-green", text: "Excel and Power BI for Dashboards and Reporting" },
  { cls: "c-purple", text: "Power Query for Data Transformation and Cleaning" },
  { cls: "c-blue", text: "SQL and Python Data Analysis" },
  { cls: "c-amber", text: "E-commerce data, pricing and listings" },
];

const TILES = [
  { n: "3M+", label: "Products managed" },
  { n: "3+", label: "Years of experience" },
  { n: "4+", label: "Sales channels" },
  { n: "98%+", label: "Data accuracy held in a past role" },
];

export default function About() {
  return (
    <section id="about" className="section alt">
      <div className="wrap">
        <div className="section-head">
          <h2>{tc("Someone has to own the data")}</h2>
        </div>
        <div className="about2">
          <div className="about-left">
            <h3 className="about-title">{tc("Accurate catalogue data is what online sales run on")}</h3>
            <p>
              When a price is wrong, stock is out of date or a listing is half-finished, the sale is lost or the order
              goes wrong. I work with that data every day: I compare vendor products with competitors, set prices with
              the right markups, keep quantities current across channels and fix listings.
            </p>
            <p>
              I also build the Power BI dashboards and SQL and Python checks that show where the data is going wrong, so
              the same problem does not come back next week.
            </p>
            <ul className="checks">
              {CHECKS.map((c) => (
                <li key={c.text}>
                  <span className={`chk ${c.cls}`}>
                    <CheckIcon />
                  </span>
                  {c.text}
                </li>
              ))}
            </ul>
          </div>
          <div className="about-right">
          <figure className="about-photo">
            <Image src="/img/shahid.jpeg" alt="Muhammad Shahid Zafar, e-commerce data analyst" width={640} height={640} sizes="(max-width: 860px) 80vw, 380px" />
            <figcaption>
              <b>Muhammad Shahid Zafar</b>
              <span>E-commerce data analyst, Islamabad</span>
            </figcaption>
          </figure>
          <div className="tiles">
            {TILES.map((t) => (
              <div key={t.label} className="tile">
                <strong>{t.n}</strong>
                <span>{t.label}</span>
              </div>
            ))}
          </div>
          </div>
        </div>
      </div>
    </section>
  );
}
