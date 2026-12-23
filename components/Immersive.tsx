"use client";

import { useEffect, useRef, useState } from "react";
import { NAV } from "@/lib/data";

const RAIL = [{ id: "top", label: "Home" }, ...NAV] as const;
const TILT = ".svc, .skill, .tile, .card";
const SPOT = ".svc, .skill, .tile, .card, .story-win";

/**
 * The immersive layer: animated data-network background, depth orbs, cursor/touch glow, card tilt and spotlight,
 * mouse and scroll parallax, scene reveals and a section rail. Everything is switched off for visitors who prefer
 * reduced motion, and the page stays fully usable without it.
 */
export default function Immersive() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const glow = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState("top");

  useEffect(() => {
    const root = document.documentElement;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = matchMedia("(pointer: fine)").matches;
    root.classList.add("immersive");
    if (still) root.classList.add("immersive-still");
    const cleanups: Array<() => void> = [() => root.classList.remove("immersive", "immersive-still")];

    /* ---- scroll depth + mouse parallax variables ---- */
    let sy = 0;
    let tx = 0;
    let ty = 0;
    let mx = 0;
    let my = 0;
    let raf = 0;
    const loop = () => {
      mx += (tx - mx) * 0.07;
      my += (ty - my) * 0.07;
      root.style.setProperty("--sy", String(Math.round(sy)));
      root.style.setProperty("--mx", mx.toFixed(3));
      root.style.setProperty("--my", my.toFixed(3));
      raf = requestAnimationFrame(loop);
    };
    const onScroll = () => {
      sy = scrollY;
    };
    sy = scrollY;
    if (!still) {
      raf = requestAnimationFrame(loop);
      addEventListener("scroll", onScroll, { passive: true });
      cleanups.push(() => {
        cancelAnimationFrame(raf);
        removeEventListener("scroll", onScroll);
      });
    }

    /* ---- pointer: glow, parallax target, card tilt + spotlight ---- */
    let glowTimer = 0;
    let hot: HTMLElement | null = null;
    const clearHot = () => {
      if (hot) {
        hot.style.transform = "";
        hot.classList.remove("is-hot");
        hot = null;
      }
    };
    const onMove = (e: PointerEvent) => {
      if (still) return;
      tx = (e.clientX / innerWidth - 0.5) * 2;
      ty = (e.clientY / innerHeight - 0.5) * 2;
      const g = glow.current;
      if (g) {
        g.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
        g.classList.add("on");
        if (e.pointerType !== "mouse") {
          clearTimeout(glowTimer);
          glowTimer = window.setTimeout(() => g.classList.remove("on"), 700);
        }
      }
      const el = (e.target as HTMLElement | null)?.closest?.(SPOT) as HTMLElement | null;
      if (hot && hot !== el) clearHot();
      if (!el) return;
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      el.style.setProperty("--gx", `${(px * 100).toFixed(1)}%`);
      el.style.setProperty("--gy", `${(py * 100).toFixed(1)}%`);
      el.classList.add("is-hot");
      if (fine && el.matches(TILT)) {
        el.style.transform = `perspective(900px) rotateX(${((0.5 - py) * 7).toFixed(2)}deg) rotateY(${((px - 0.5) * 9).toFixed(2)}deg) translateY(-3px)`;
      }
      hot = el;
    };
    const onLeave = () => {
      clearHot();
      glow.current?.classList.remove("on");
    };
    addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    cleanups.push(() => {
      removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      clearTimeout(glowTimer);
    });

    /* ---- scene reveals (replay each time a section comes back into view) ---- */
    const scenes = Array.from(document.querySelectorAll<HTMLElement>("main > section.section, .footer"));
    scenes.forEach((s) => s.classList.add("scene"));
    if (still) {
      scenes.forEach((s) => s.classList.add("in-view"));
    } else {
      const io = new IntersectionObserver(
        (entries) =>
          entries.forEach((e) => {
            if (e.intersectionRatio >= 0.1) e.target.classList.add("in-view");
            else if (!e.isIntersecting) e.target.classList.remove("in-view");
          }),
        { threshold: [0, 0.1] },
      );
      scenes.forEach((s) => io.observe(s));
      cleanups.push(() => io.disconnect());
    }
    cleanups.push(() => scenes.forEach((s) => s.classList.remove("scene", "in-view")));

    /* ---- rail: which section is current ---- */
    const targets = RAIL.map((r) => document.getElementById(r.id)).filter(Boolean) as HTMLElement[];
    const rio = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    targets.forEach((t) => rio.observe(t));
    cleanups.push(() => rio.disconnect());

    /* ---- animated data-network background ---- */
    const cv = canvas.current;
    if (cv) {
      const ctx = cv.getContext("2d");
      if (ctx) {
        let W = 0;
        let H = 0;
        let dpr = 1;
        type P = { x: number; y: number; vx: number; vy: number; z: number };
        let pts: P[] = [];
        let mouseX = -9999;
        let mouseY = -9999;
        let color = "122,162,255";
        const readColor = () => {
          const cs = getComputedStyle(root);
          const light = root.getAttribute("data-theme") === "light";
          color = light ? "31,79,216" : "122,162,255";
          void cs;
        };
        const size = () => {
          dpr = Math.min(1.5, devicePixelRatio || 1);
          W = innerWidth;
          H = innerHeight;
          cv.width = W * dpr;
          cv.height = H * dpr;
          cv.style.width = `${W}px`;
          cv.style.height = `${H}px`;
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
          const n = Math.round(Math.min(W < 700 ? 34 : 70, (W * H) / 20000));
          pts = Array.from({ length: n }, () => ({
            x: Math.random() * W,
            y: Math.random() * H,
            vx: (Math.random() - 0.5) * 0.25,
            vy: (Math.random() - 0.5) * 0.25,
            z: 0.3 + Math.random() * 0.9,
          }));
        };
        const onPtr = (e: PointerEvent) => {
          mouseX = e.clientX;
          mouseY = e.clientY;
        };
        const draw = () => {
          ctx.clearRect(0, 0, W, H);
          const off = scrollY * 0.12;
          const link = W < 700 ? 90 : 130;
          for (const p of pts) {
            if (!still) {
              p.x += p.vx * p.z;
              p.y += p.vy * p.z;
              if (p.x < -20) p.x = W + 20;
              if (p.x > W + 20) p.x = -20;
              if (p.y < -20) p.y = H + 20;
              if (p.y > H + 20) p.y = -20;
            }
          }
          for (let i = 0; i < pts.length; i++) {
            const a = pts[i];
            const ay = (((a.y - off * a.z) % H) + H) % H;
            for (let j = i + 1; j < pts.length; j++) {
              const b = pts[j];
              const by = (((b.y - off * b.z) % H) + H) % H;
              const d = Math.hypot(a.x - b.x, ay - by);
              if (d < link) {
                ctx.strokeStyle = `rgba(${color},${(1 - d / link) * 0.22})`;
                ctx.lineWidth = 1;
                ctx.beginPath();
                ctx.moveTo(a.x, ay);
                ctx.lineTo(b.x, by);
                ctx.stroke();
              }
            }
            const dm = Math.hypot(a.x - mouseX, ay - mouseY);
            if (dm < 160) {
              ctx.strokeStyle = `rgba(245,197,66,${(1 - dm / 160) * 0.45})`;
              ctx.beginPath();
              ctx.moveTo(a.x, ay);
              ctx.lineTo(mouseX, mouseY);
              ctx.stroke();
            }
            ctx.fillStyle = `rgba(${color},${0.35 + a.z * 0.3})`;
            ctx.beginPath();
            ctx.arc(a.x, ay, 1.2 + a.z * 1.3, 0, Math.PI * 2);
            ctx.fill();
          }
        };
        let frame = 0;
        const tick = () => {
          if (!document.hidden) draw();
          frame = requestAnimationFrame(tick);
        };
        readColor();
        size();
        draw();
        if (!still) frame = requestAnimationFrame(tick);
        addEventListener("resize", size);
        addEventListener("pointermove", onPtr, { passive: true });
        const mo = new MutationObserver(readColor);
        mo.observe(root, { attributes: true, attributeFilter: ["data-theme"] });
        cleanups.push(() => {
          cancelAnimationFrame(frame);
          removeEventListener("resize", size);
          removeEventListener("pointermove", onPtr);
          mo.disconnect();
        });
      }
    }

    return () => cleanups.forEach((c) => c());
  }, []);

  return (
    <>
      <canvas ref={canvas} className="fx-canvas" aria-hidden="true" />
      <div className="fx-orb o1" aria-hidden="true" />
      <div className="fx-orb o2" aria-hidden="true" />
      <div ref={glow} className="fx-glow" aria-hidden="true" />
      <nav className="rail" aria-label="Page sections">
        {RAIL.map((r) => (
          <a key={r.id} href={`#${r.id}`} className={active === r.id ? "on" : ""} aria-label={r.label} aria-current={active === r.id ? "true" : undefined}>
            <span>{r.label}</span>
          </a>
        ))}
      </nav>
    </>
  );
}
