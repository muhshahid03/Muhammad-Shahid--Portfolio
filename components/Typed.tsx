"use client";

import { useEffect, useRef } from "react";
import { ROLES } from "@/lib/data";

/** Typing effect for the role line under the name. */
export default function Typed() {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let r = 0;
    let c = ROLES[0].length;
    let del = true;
    let timer: ReturnType<typeof setTimeout>;

    const tick = () => {
      const word = ROLES[r];
      if (del) {
        c--;
        el.textContent = word.slice(0, c);
        if (c === 0) {
          del = false;
          r = (r + 1) % ROLES.length;
        }
        timer = setTimeout(tick, 38);
      } else {
        c++;
        el.textContent = ROLES[r].slice(0, c);
        if (c === ROLES[r].length) {
          del = true;
          timer = setTimeout(tick, 1600);
        } else timer = setTimeout(tick, 75);
      }
    };
    timer = setTimeout(tick, 2600);
    return () => clearTimeout(timer);
  }, []);

  return (
    <p className="typed" aria-label="Data Analyst">
      <span id="typed" ref={ref}>
        Data Analyst
      </span>
      <span className="caret" aria-hidden="true"></span>
    </p>
  );
}
