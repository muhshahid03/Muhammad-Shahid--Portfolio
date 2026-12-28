"use client";

import { MAP_POINTS } from "./Stage";
import { useScrollVar } from "./useScrollVar";

export default function MapSection() {
  const ref = useScrollVar<HTMLElement>();
  return (
    <section id="connect" className="mapsec track" ref={ref} aria-label="Your whole store, mapped">
      <div className="sticky">
        <div className="stage" data-scene="map">
          {MAP_POINTS.map((m) => (
            <span key={m.label} className="map-label" style={{ left: `${m.fx * 100}%`, top: `${m.fy * 100}%` }}>
              {m.label}
            </span>
          ))}
        </div>
        <p className="map-l">
          I map your <b>full catalogue</b> across every channel &mdash;
        </p>
        <p className="map-r">and tie each price back to the files, rules and sources behind it.</p>
      </div>
    </section>
  );
}
