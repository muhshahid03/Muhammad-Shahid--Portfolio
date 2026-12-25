"use client";

import { useEffect, useRef } from "react";

type RGB = [number, number, number];
interface Pt {
  x: number;
  y: number;
  z: number;
}
type Tri = [number, number, number, number];

const PALETTE: RGB[] = [
  [10, 24, 46],
  [16, 38, 74],
  [24, 56, 108],
  [36, 78, 142],
  [18, 46, 90],
];
const COLS = 16;
const ROWS = 7;

/** Low-poly colour facets behind the hero. Slowly shifting, nudged by the pointer. */
export default function Facets() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    const ctx = cv?.getContext("2d");
    if (!cv || !ctx) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let pts: Pt[] = [];
    let tris: Tri[] = [];
    let W = 0;
    let H = 0;
    let mx = 0;
    let my = 0;
    let running = true;
    let raf = 0;

    const seed = () => {
      pts = [];
      for (let r = 0; r <= ROWS; r++)
        for (let c = 0; c <= COLS; c++)
          pts.push({ x: (c + (Math.random() - 0.5) * 0.7) / COLS, y: (r + (Math.random() - 0.5) * 0.7) / ROWS, z: Math.random() });
      tris = [];
      for (let r = 0; r < ROWS; r++)
        for (let c = 0; c < COLS; c++) {
          const i = r * (COLS + 1) + c;
          const k = i + COLS + 1;
          tris.push([i, i + 1, k, Math.random()], [i + 1, k + 1, k, Math.random()]);
        }
    };
    const size = () => {
      const rect = cv.getBoundingClientRect();
      const d = Math.min(devicePixelRatio || 1, 1.5);
      W = rect.width;
      H = rect.height;
      cv.width = W * d;
      cv.height = H * d;
      ctx.setTransform(d, 0, 0, d, 0, 0);
    };
    const mix = (t: number, v: number) => {
      const f = t * (PALETTE.length - 1);
      const i = Math.floor(f);
      const u = f - i;
      const a = PALETTE[i];
      const b = PALETTE[Math.min(i + 1, PALETTE.length - 1)];
      return "rgb(" + [0, 1, 2].map((n) => Math.round((a[n] + (b[n] - a[n]) * u) * v)).join(",") + ")";
    };
    const draw = (t: number) => {
      ctx.clearRect(0, 0, W, H);
      tris.forEach((tr) => {
        const p = [pts[tr[0]], pts[tr[1]], pts[tr[2]]];
        const cx = (p[0].x + p[1].x + p[2].x) / 3;
        const cy = (p[0].y + p[1].y + p[2].y) / 3;
        const phase = (Math.sin(t * 0.0004 + cx * 5 + cy * 3 + tr[3] * 2) + 1) / 2;
        const shade = 0.7 + tr[3] * 0.5;
        ctx.fillStyle = mix(phase, shade);
        ctx.beginPath();
        p.forEach((q, n) => {
          const x = (q.x + mx * q.z * 0.02) * W;
          const y = (q.y + my * q.z * 0.02) * H;
          if (n) ctx.lineTo(x, y);
          else ctx.moveTo(x, y);
        });
        ctx.closePath();
        ctx.fill();
      });
    };
    let last = 0;
    const loop = (t: number) => {
      raf = requestAnimationFrame(loop);
      // The colour drift is slow, so ~24 fps looks identical and costs far less on phones.
      if (!running || document.hidden || document.documentElement.classList.contains("scrolling") || t - last < 42) return;
      last = t;
      draw(t);
    };
    const onResize = () => {
      size();
      draw(0);
    };
    const onMove = (e: PointerEvent) => {
      mx = e.clientX / innerWidth - 0.5;
      my = e.clientY / innerHeight - 0.5;
    };

    seed();
    size();
    draw(0);
    addEventListener("resize", onResize);

    let io: IntersectionObserver | undefined;
    if (!reduce) {
      addEventListener("pointermove", onMove);
      if ("IntersectionObserver" in window) {
        io = new IntersectionObserver((en) => {
          running = en[0].isIntersecting;
        });
        io.observe(cv);
      }
      raf = requestAnimationFrame(loop);
    }

    return () => {
      removeEventListener("resize", onResize);
      removeEventListener("pointermove", onMove);
      io?.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  return <canvas className="facets" id="facets" ref={ref} aria-hidden="true"></canvas>;
}
