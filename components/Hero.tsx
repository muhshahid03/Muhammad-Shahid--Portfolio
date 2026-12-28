"use client";

import Image from "next/image";
import { POSITIONING, POSITIONING_LONG } from "@/lib/data";
import { Letters } from "./Words";
import { useScrollVar } from "./useScrollVar";

export default function Hero() {
  const ref = useScrollVar<HTMLElement>();
  return (
    <section className="hero track" ref={ref}>
      <div className="sticky">
        <div className="stage" data-scene="hero" />
        <h1 className="hero-h" aria-label={POSITIONING}>
          <span className="hh top">
            <span className="hrow l1">
              <Letters text="I fix the" />
            </span>
            <span className="hrow l2">
              <Letters text="product data" />
            </span>
          </span>
          <span className="hh bot">
            <span className="hrow l3">
              <Letters text="behind your" />
            </span>
            <span className="hrow l4">
              <Letters text="online store" />
              <i className="hero-dot" aria-hidden="true" />
            </span>
          </span>
        </h1>
        <div className="hero-side">
          <p>{POSITIONING_LONG}</p>
          <p className="who">
            <Image src="/img/shahid.jpeg" alt="Portrait of Muhammad Shahid Zafar" width={96} height={96} sizes="40px" preload />
            <span>Muhammad Shahid Zafar, e-commerce data analyst</span>
          </p>
        </div>
        <p className="hero-in">
          <b>IN</b> / 4+ CHANNELS, 3M+ PRODUCTS
        </p>
        <p className="hero-out">
          <b>OUT</b> / ONE CLEAN CATALOGUE
        </p>
      </div>
    </section>
  );
}
