"use client";

import { useEffect } from "react";

/** Pointer effects (fine pointers only, skipped when the visitor prefers reduced motion). */
export default function PointerEffects() {
  useEffect(() => {
    if (!matchMedia("(pointer: fine)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cleanups: (() => void)[] = [];
    const on = <K extends keyof HTMLElementEventMap>(el: HTMLElement, type: K, fn: (e: HTMLElementEventMap[K]) => void) => {
      el.addEventListener(type, fn);
      cleanups.push(() => el.removeEventListener(type, fn));
    };

    // 3D tilt on project screenshots.
    document.querySelectorAll<HTMLElement>(".main-shot").forEach((el) => {
      on(el, "pointermove", (e) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = `perspective(900px) rotateY(${(x * 7).toFixed(2)}deg) rotateX(${(-y * 7).toFixed(2)}deg) scale(1.015)`;
      });
      on(el, "pointerleave", () => {
        el.style.transform = "";
      });
    });

    // Magnetic buttons: they lean toward the cursor.
    document.querySelectorAll<HTMLElement>(".hero .btn, .topbar .theme-toggle").forEach((b) => {
      on(b, "pointermove", (e) => {
        const r = b.getBoundingClientRect();
        const x = (e.clientX - (r.left + r.width / 2)) * 0.25;
        const y = (e.clientY - (r.top + r.height / 2)) * 0.35;
        b.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;
      });
      on(b, "pointerleave", () => {
        b.style.transform = "";
      });
    });

    return () => cleanups.forEach((c) => c());
  }, []);

  return null;
}
