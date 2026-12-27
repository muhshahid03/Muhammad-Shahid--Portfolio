"use client";

import { useEffect, useMemo, useRef, useState } from "react";

export interface StoryNode {
  id: string;
  caption: string;
}

/* ---------- a small, real Rubik's cube: 27 pieces, quarter-turn moves ---------- */

type V = [number, number, number];
type M = number[]; // 3x3, row-major
type Move = { axis: 0 | 1 | 2; layer: -1 | 0 | 1; dir: 1 | -1 };

const S = 62; // piece size in px
const GAP = 1.1;

const rot = (axis: number, a: number): M => {
  const c = Math.cos(a);
  const s = Math.sin(a);
  if (axis === 0) return [1, 0, 0, 0, c, -s, 0, s, c];
  if (axis === 1) return [c, 0, s, 0, 1, 0, -s, 0, c];
  return [c, -s, 0, s, c, 0, 0, 0, 1];
};
const mulM = (a: M, b: M): M => {
  const r: M = [];
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) r.push(a[i * 3] * b[j] + a[i * 3 + 1] * b[3 + j] + a[i * 3 + 2] * b[6 + j]);
  return r;
};
const mulV = (a: M, v: V): V => [
  a[0] * v[0] + a[1] * v[1] + a[2] * v[2],
  a[3] * v[0] + a[4] * v[1] + a[5] * v[2],
  a[6] * v[0] + a[7] * v[1] + a[8] * v[2],
];
const ID: M = [1, 0, 0, 0, 1, 0, 0, 0, 1];

interface State {
  pos: V[];
  R: M[];
}

const solved = (): State => {
  const pos: V[] = [];
  for (let x = -1; x <= 1; x++) for (let y = -1; y <= 1; y++) for (let z = -1; z <= 1; z++) pos.push([x, y, z]);
  return { pos, R: pos.map(() => ID) };
};

const applyMove = (st: State, m: Move): State => {
  const q = rot(m.axis, (m.dir * Math.PI) / 2);
  const pos = st.pos.map((p, i) => (p[m.axis] === m.layer ? (mulV(q, p).map(Math.round) as V) : p));
  const R = st.R.map((r, i) => (st.pos[i][m.axis] === m.layer ? mulM(q, r) : r));
  return { pos, R };
};

function mulberry(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** A fixed scramble, and the moves that undo it. Scrolling plays the undo moves one by one. */
function build() {
  const rnd = mulberry(11);
  const scramble: Move[] = [];
  while (scramble.length < 20) {
    const m: Move = { axis: Math.floor(rnd() * 3) as 0 | 1 | 2, layer: ([-1, 1] as const)[Math.floor(rnd() * 2)], dir: rnd() < 0.5 ? 1 : -1 };
    const p = scramble[scramble.length - 1];
    if (p && p.axis === m.axis && p.layer === m.layer) continue;
    scramble.push(m);
  }
  let st = solved();
  scramble.forEach((m) => (st = applyMove(st, m)));
  const solve: Move[] = [...scramble].reverse().map((m) => ({ ...m, dir: (-m.dir) as 1 | -1 }));
  const states: State[] = [st];
  solve.forEach((m) => states.push(applyMove(states[states.length - 1], m)));
  return { solve, states };
}

/* ---------- scroll story: pose of the whole cube at each point of the page ---------- */

interface Pose {
  u: number; // 0..1 down the page
  x: number; // vw from centre
  y: number; // vh from centre
  s: number; // scale
  rx: number;
  ry: number;
}
const POSES: Pose[] = [
  { u: 0.0, x: 29, y: 4, s: 1.55, rx: -24, ry: -32 },
  { u: 0.17, x: -27, y: 0, s: 1.45, rx: -14, ry: 40 },
  { u: 0.34, x: 28, y: 4, s: 1.6, rx: -28, ry: 110 },
  { u: 0.5, x: -28, y: -2, s: 1.45, rx: -10, ry: 170 },
  { u: 0.66, x: 27, y: 2, s: 1.6, rx: -30, ry: 230 },
  { u: 0.82, x: -26, y: 0, s: 1.45, rx: -18, ry: 300 },
  { u: 1.0, x: -22, y: -2, s: 1.75, rx: -24, ry: 405 },
];
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
function poseAt(u: number): Pose {
  for (let i = 0; i < POSES.length - 1; i++) {
    const a = POSES[i];
    const b = POSES[i + 1];
    if (u <= b.u) {
      const t = (u - a.u) / (b.u - a.u);
      const e = t * t * (3 - 2 * t);
      return { u, x: lerp(a.x, b.x, e), y: lerp(a.y, b.y, e), s: lerp(a.s, b.s, e), rx: lerp(a.rx, b.rx, e), ry: lerp(a.ry, b.ry, e) };
    }
  }
  return POSES[POSES.length - 1];
}

const FACE_COLORS = ["#f2b705", "#ef6a3a", "#f4f6fb", "#2f63f0", "#22b573", "#e8443a"]; // +x, -x, -y(top), +y, +z, -z
const FACES = [
  "rotateY(90deg)", // +x
  "rotateY(-90deg)", // -x
  "rotateX(90deg)", // top (-y in screen space)
  "rotateX(-90deg)", // bottom
  "", // front +z
  "rotateY(180deg)", // back -z
];

/**
 * The site-wide story element: a Rubik's cube that sits behind the page. It starts scrambled (a catalogue out of
 * order). Each section makes a few moves toward solving it, and it is fully solved by the end. Scroll position drives
 * every move, so the page and the cube always tell the same story.
 */
export default function CubeStory({ nodes }: { nodes: readonly StoryNode[] }) {
  const { solve, states } = useMemo(build, []);
  const pieces = useMemo(() => solved().pos, []);
  const cubies = useRef<(HTMLDivElement | null)[]>([]);
  const place = useRef<HTMLDivElement>(null);
  const pose = useRef<HTMLDivElement>(null);
  const [cap, setCap] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    document.documentElement.classList.add("cube-on");
    let tops: number[] = [];
    let raf = 0;
    let lastCap = -1;
    let lastDone = false;

    const render = (u: number) => {
      // moves: hold the scramble through the hero, finish just before the last section
      const total = solve.length;
      const t = Math.min(1, Math.max(0, (u - 0.06) / 0.86)) * total;
      const k = Math.min(total - 1, Math.floor(t));
      const f = t >= total ? 1 : t - k;
      const e = f * f * (3 - 2 * f);
      const base = states[k];
      const mv = solve[k];
      const q = rot(mv.axis, mv.dir * e * (Math.PI / 2));
      for (let i = 0; i < 27; i++) {
        const el = cubies.current[i];
        if (!el) continue;
        let p = base.pos[i];
        let R = base.R[i];
        if (p[mv.axis] === mv.layer) {
          p = mulV(q, p);
          R = mulM(q, R);
        }
        el.style.transform = `matrix3d(${R[0]},${R[3]},${R[6]},0,${R[1]},${R[4]},${R[7]},0,${R[2]},${R[5]},${R[8]},0,${(p[0] * S * GAP).toFixed(2)},${(p[1] * S * GAP).toFixed(2)},${(p[2] * S * GAP).toFixed(2)},1)`;
      }
      const ps = poseAt(u);
      const small = innerWidth < 860;
      const x = small ? 0 : ps.x;
      const y = small ? -16 : ps.y;
      const sc = (small ? ps.s * 0.5 : ps.s * Math.min(1, innerWidth / 1400 + 0.25)) * (innerHeight / 800 > 1.2 ? 1.1 : 1);
      if (place.current) {
        place.current.style.transform = `translate3d(${((x * innerWidth) / 100).toFixed(1)}px, ${((y * innerHeight) / 100).toFixed(1)}px, 0) scale(${sc.toFixed(3)})`;
        place.current.style.opacity = small ? "0.38" : "0.5";
        place.current.style.setProperty("--inv", (1 / sc).toFixed(3));
      }
      if (pose.current) pose.current.style.transform = `rotateX(${ps.rx.toFixed(1)}deg) rotateY(${ps.ry.toFixed(1)}deg)`;
      const c = Math.min(nodes.length - 1, Math.round(u * (nodes.length - 1)));
      if (c !== lastCap) {
        lastCap = c;
        setCap(c);
      }
      const d = t >= total - 0.001;
      if (d !== lastDone) {
        lastDone = d;
        setDone(d);
      }
    };

    const update = () => {
      raf = 0;
      if (!tops.length) return;
      const atEnd = scrollY + innerHeight >= document.documentElement.scrollHeight - 6;
      const y = atEnd ? Infinity : scrollY + innerHeight * 0.12; // the hero is a pure "scrambled" state until About arrives
      let i = 0;
      for (let k = 0; k < tops.length; k++) if (tops[k] <= y) i = k;
      const next = tops[i + 1];
      const frac = next === undefined || atEnd ? 0 : Math.min(1, Math.max(0, (y - tops[i]) / (next - tops[i])));
      render((i + frac) / (nodes.length - 1));
    };
    const measure = () => {
      tops = nodes.map((n) => (n.id === "top" ? 0 : (document.getElementById(n.id)?.getBoundingClientRect().top ?? 0) + scrollY));
      update();
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    measure();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", measure);
    addEventListener("load", measure);
    const ro = new ResizeObserver(measure);
    ro.observe(document.body);
    return () => {
      document.documentElement.classList.remove("cube-on");
      cancelAnimationFrame(raf);
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", measure);
      removeEventListener("load", measure);
      ro.disconnect();
    };
  }, [nodes, solve, states]);

  return (
    <div className={`cube-stage${done ? " is-solved" : ""}`} aria-hidden="true">
      <div className="cube-place" ref={place}>
        <div className="cube-idle">
          <div className="cube-pose" ref={pose}>
            <div className="cube" style={{ ["--s" as string]: `${S}px` }}>
              {pieces.map((p, i) => (
                <div key={i} className="cubie" ref={(el) => void (cubies.current[i] = el)}>
                  {FACES.map((tr, f) => {
                    const lit = (f === 0 && p[0] === 1) || (f === 1 && p[0] === -1) || (f === 2 && p[1] === -1) || (f === 3 && p[1] === 1) || (f === 4 && p[2] === 1) || (f === 5 && p[2] === -1);
                    return (
                      <i
                        key={f}
                        className={lit ? "face lit" : "face"}
                        style={{ transform: `${tr} translateZ(${S / 2}px)`, ["--c" as string]: FACE_COLORS[f] }}
                      />
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
        <p className="cube-cap">{nodes[cap].caption}</p>
      </div>
    </div>
  );
}
