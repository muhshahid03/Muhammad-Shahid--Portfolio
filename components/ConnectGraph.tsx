"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import data from "@/lib/graph-data.json";

type Pt = [number, number];
interface GNode {
  id: string;
  label: string;
  sub?: string;
  kind: string;
  a: number;
  d: Pt;
  m: Pt;
  final?: boolean;
}
const NODES = data.nodes as GNode[];
const EDGES = data.edges as { from: string; to: string; a: number; b: number; dashed?: boolean }[];

/** Cubic curve between two nodes: horizontal flow on desktop, vertical on phones. */
function curve(a: Pt, b: Pt, vertical: boolean) {
  if (vertical) {
    const dy = (b[1] - a[1]) * 0.5;
    return `M${a[0]} ${a[1]} C${a[0]} ${a[1] + dy} ${b[0]} ${b[1] - dy} ${b[0]} ${b[1]}`;
  }
  const dx = (b[0] - a[0]) * 0.5;
  return `M${a[0]} ${a[1]} C${a[0] + dx} ${a[1]} ${b[0] - dx} ${b[1]} ${b[0]} ${b[1]}`;
}

function Icon({ kind }: { kind: string }): ReactNode {
  if (kind.startsWith("text:")) {
    const t = kind.slice(5);
    return (
      <text className="cg-glyph" textAnchor="middle" dominantBaseline="central" fontSize={t.length > 2 ? 15 : 22}>
        {t}
      </text>
    );
  }
  if (kind === "db")
    return <path className="cg-ico" d="M-13 -10a13 5 0 1 0 26 0a13 5 0 1 0 -26 0M-13 -10v20a13 5 0 0 0 26 0v-20M-13 0a13 5 0 0 0 26 0" />;
  if (kind === "bars") return <path className="cg-ico fill" d="M-12 2h6v10h-6zM-3 -6h6v18h-6zM6 -13h6v25h-6z" />;
  if (kind === "sheet") return <path className="cg-ico" d="M-11 -14h22v28h-22zM-11 -4h22M-11 6h22M0 -14v28" />;
  return <path className="cg-ico" d="M-12 0l8 9l16 -18" />;
}

function Layout({ k }: { k: "d" | "m" }) {
  const L = data.layouts[k];
  const pos = (n: GNode) => n[k];
  const byId = Object.fromEntries(NODES.map((n) => [n.id, n]));
  return (
    <svg className={`cg-svg cg-${k}`} viewBox={`0 0 ${L.w} ${L.h}`} preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      {/* faint rails show where lines will go, so nothing "pops in" */}
      {EDGES.map((e) => (
        <path key={`g-${e.from}-${e.to}`} className="cg-rail" d={curve(pos(byId[e.from]), pos(byId[e.to]), L.vertical)} />
      ))}
      {EDGES.map((e) => (
        <path
          key={`${e.from}-${e.to}`}
          className={`cg-edge${e.dashed ? " dashed" : ""}`}
          d={curve(pos(byId[e.from]), pos(byId[e.to]), L.vertical)}
          pathLength={1}
          style={{ "--a": e.a, "--b": e.b } as CSSProperties}
        />
      ))}
      {NODES.map((n) => {
        const [x, y] = pos(n);
        const r = n.final ? L.r + 4 : L.r;
        return (
          <g key={n.id} className={`cg-node${n.final ? " final" : ""}`} style={{ "--a": n.a } as CSSProperties}>
            <g transform={`translate(${x} ${y})`}>
              <circle r={r} className="cg-disc" />
              <Icon kind={n.kind} />
              <text className="cg-label" y={r + 20} textAnchor="middle">
                {n.label}
              </text>
              {n.sub && (
                <text className="cg-sub" y={r + 37} textAnchor="middle">
                  {n.sub}
                </text>
              )}
            </g>
          </g>
        );
      })}
    </svg>
  );
}

/**
 * Scroll-driven connectivity graph. The section is tall and its stage is sticky, so the page does not move while the
 * graph plays. One number, --p (0 to 1), is written on the section from the scroll position. Everything else (line
 * drawing, node reveal, captions) is plain CSS calculated from --p, so scrolling back up reverses it exactly.
 */
export default function ConnectGraph() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.style.setProperty("--p", "1"); // finished picture, no scroll animation
      return;
    }
    let raf = 0;
    let near = false;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const span = r.height - innerHeight;
      const p = span > 0 ? Math.min(1, Math.max(0, -r.top / span)) : 0;
      el.style.setProperty("--p", p.toFixed(4));
    };
    const onScroll = () => {
      if (near && !raf) raf = requestAnimationFrame(update);
    };
    // Only listen to scroll while the section is on or near the screen.
    const io = new IntersectionObserver(
      ([e]) => {
        near = e.isIntersecting;
        if (near) onScroll();
      },
      { rootMargin: "50% 0px" },
    );
    io.observe(el);
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section id="connect" className="connect" ref={root} aria-label="How your data connects">
      <div className="connect-stage">
        <div className="connect-head">
          <p className="chapter">Chapter 3 &middot; The map</p>
          <h2 className="connect-title">Your whole store, mapped</h2>
          <div className="connect-caps">
            {data.captions.map((c) => (
              <p key={c.text} className="connect-cap" style={{ "--a": c.a, "--b": c.b } as CSSProperties}>
                {c.text}
              </p>
            ))}
          </div>
        </div>
        <div className="cg">
          <Layout k="d" />
          <Layout k="m" />
        </div>
      </div>
    </section>
  );
}
