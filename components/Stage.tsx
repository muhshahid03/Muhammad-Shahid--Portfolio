"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * One fixed WebGL canvas behind the page. Each [data-scene] element on the page is a "stage": the canvas draws that
 * scene inside the stage's rectangle and drives it from the scroll position, so every cube sits exactly where the
 * layout says. Scenes: hero (a cloud of cubes that scatters), map (lines fan out to clusters), systems (one core cube
 * with satellites that fly in). Only scenes that are on screen are drawn.
 */

const RED = 0x1f4fd8;
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (t: number) => t * t * (3 - 2 * t);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

function rng(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const BOX = new THREE.BoxGeometry(1, 1, 1);
const tint = (m: THREE.InstancedMesh, r: () => number) => {
  const c = new THREE.Color();
  for (let i = 0; i < m.count; i++) m.setColorAt(i, c.setRGB(0.8 + r() * 0.08, 0.87 + r() * 0.08, 0.96 + r() * 0.04));
  if (m.instanceColor) m.instanceColor.needsUpdate = true;
};
const mat = () => new THREE.MeshLambertMaterial({ color: 0xffffff, transparent: true });

/** A blocky shape: a random walk over a small grid, so every cluster looks different but stays "built from cubes". */
function shape(seed: number, n: number, span = 3): [number, number, number][] {
  const r = rng(seed);
  const set = new Map<string, [number, number, number]>();
  let p: [number, number, number] = [0, 0, 0];
  set.set("0,0,0", p);
  while (set.size < n) {
    const ax = Math.floor(r() * 3);
    const q = [...p] as [number, number, number];
    q[ax] += r() < 0.5 ? -1 : 1;
    if (Math.abs(q[0]) > span || Math.abs(q[1]) > span || Math.abs(q[2]) > Math.max(1, span - 1)) continue;
    p = q;
    set.set(q.join(","), q);
  }
  return [...set.values()];
}

interface Ctx {
  W: number;
  H: number;
  t: number;
  still: boolean;
}
interface Scene {
  el: HTMLElement;
  track: HTMLElement;
  group: THREE.Group;
  update(p: number, rect: DOMRect, c: Ctx, wx: (fx: number) => number, wy: (fy: number) => number): void;
}

const dummy = new THREE.Object3D();
const iso = { x: 0.62, y: -0.78 };

/* ---------- hero: a swarm that flies together into a Rubik's cube, twists, then scatters on scroll ---------- */
const AXES = [new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, 1, 0), new THREE.Vector3(0, 0, 1)];
/** Four turns and then the same four undone, so the cube returns to solved every eight turns and never drifts. */
const MOVES: [number, number, number][] = [
  [1, 1, 1],
  [0, 1, -1],
  [2, -1, 1],
  [1, -1, -1],
];
const SEQ = [...MOVES, ...[...MOVES].reverse().map(([ax, l, d]) => [ax, l, -d] as [number, number, number])];
const RUBIK_START = 0.5; // seconds after load when the cubes start to fly in
const RUBIK_FLY = 2.2; // how long one cube takes to arrive
const RUBIK_TWIST_AT = 4.6; // seconds after load when the first turn happens

function heroScene(el: HTMLElement): Scene {
  const r = rng(7);
  const N = 260;
  const cloud = new THREE.InstancedMesh(BOX, mat(), N);
  cloud.frustumCulled = false;
  tint(cloud, r);
  const base = Array.from({ length: N }, () => ({
    x: Math.pow(r(), 1.7) * 0.44,
    y: r(),
    z: (r() - 0.5) * 160,
    s: 5 + r() * 11,
    rx: r() * 6,
    ry: r() * 6,
    sp: 0.1 + r() * 0.4,
    dx: (r() - 0.3) * 1.2,
    dy: (r() - 0.6) * 1.2,
    ph: r() * 6.28,
  }));
  const pairs: [number, number][] = [];
  for (let k = 0; k < 1400 && pairs.length < 50; k++) {
    const a = Math.floor(r() * N);
    const b = Math.floor(r() * N);
    if (a !== b && Math.hypot(base[a].x - base[b].x, (base[a].y - base[b].y) * 0.6) < 0.06) pairs.push([a, b]);
  }
  const lineGeo = new THREE.BufferGeometry();
  const lp = new Float32Array(pairs.length * 6);
  lineGeo.setAttribute("position", new THREE.BufferAttribute(lp, 3));
  const lineMat = new THREE.LineBasicMaterial({ color: RED, transparent: true, opacity: 0.8 });
  const lines = new THREE.LineSegments(lineGeo, lineMat);
  lines.frustumCulled = false;

  // the Rubik's cube: 27 cubelets
  const grid: THREE.Vector3[] = [];
  for (let x = -1; x <= 1; x++) for (let y = -1; y <= 1; y++) for (let z = -1; z <= 1; z++) grid.push(new THREE.Vector3(x, y, z));
  const cube = new THREE.InstancedMesh(BOX, mat(), 27);
  cube.frustumCulled = false;
  const col = new THREE.Color();
  grid.forEach((g, i) => {
    const corner = Math.abs(g.x) + Math.abs(g.y) + Math.abs(g.z) === 3;
    const edge = Math.abs(g.x) + Math.abs(g.y) + Math.abs(g.z) === 2;
    cube.setColorAt(i, corner ? col.setRGB(0.5, 0.64, 0.96) : edge ? col.setRGB(0.74, 0.82, 0.98) : col.setRGB(0.9, 0.94, 1));
  });
  if (cube.instanceColor) cube.instanceColor.needsUpdate = true;
  const from = grid.map(() => new THREE.Vector3((r() - 0.5) * 2200, (r() - 0.5) * 1400, (r() - 0.5) * 500));
  const fromQ = grid.map(() => new THREE.Quaternion().setFromEuler(new THREE.Euler(r() * 6, r() * 6, r() * 6)));
  const delay = grid.map(() => r() * 1.3);
  // neighbours: each pair of cubelets one step apart is joined by a line while the cube is being built
  const nb: [number, number][] = [];
  grid.forEach((g, i) => grid.forEach((h, j) => j > i && g.distanceToSquared(h) === 1 && nb.push([i, j])));
  const cGeo = new THREE.BufferGeometry();
  const cp = new Float32Array(nb.length * 6);
  cGeo.setAttribute("position", new THREE.BufferAttribute(cp, 3));
  const cMat = new THREE.LineBasicMaterial({ color: RED, transparent: true, opacity: 1 });
  const cLines = new THREE.LineSegments(cGeo, cMat);
  cLines.frustumCulled = false;
  const rig = new THREE.Group();
  rig.add(cube, cLines);

  const group = new THREE.Group();
  group.add(cloud, lines, rig);
  const pos = new Float32Array(N * 3);
  const P = grid.map(() => new THREE.Vector3());
  const Q = grid.map(() => new THREE.Quaternion());
  const tp = new THREE.Vector3();
  const tq = new THREE.Quaternion();
  const turn = new THREE.Quaternion();

  return {
    el,
    track: (el.closest(".track") as HTMLElement) ?? el,
    group,
    update(p, rect, c, wx, wy) {
      const k = rect.width / 1000;
      const sc = Math.min(1.25, Math.max(0.55, k));
      const q = ease(clamp(p / 0.85));
      for (let i = 0; i < N; i++) {
        const b = base[i];
        const drift = c.still ? 0 : Math.sin(c.t * 0.5 + b.ph) * 6;
        const x = wx(b.x) + b.dx * q * 900 * sc + drift;
        const y = wy(b.y) - b.dy * q * 500 * sc + drift * 0.6;
        const z = b.z + q * 300;
        pos[i * 3] = x;
        pos[i * 3 + 1] = y;
        pos[i * 3 + 2] = z;
        dummy.position.set(x, y, z);
        dummy.rotation.set(b.rx + (c.still ? 0 : c.t * b.sp) + q * 3, b.ry + (c.still ? 0 : c.t * b.sp * 0.7) + q * 4, 0);
        dummy.scale.setScalar(b.s * sc * (1 - q * 0.35));
        dummy.updateMatrix();
        cloud.setMatrixAt(i, dummy.matrix);
      }
      cloud.instanceMatrix.needsUpdate = true;
      (cloud.material as THREE.Material).opacity = 1 - q;
      pairs.forEach(([a, b], i) => {
        lp.set([pos[a * 3], pos[a * 3 + 1], pos[a * 3 + 2], pos[b * 3], pos[b * 3 + 1], pos[b * 3 + 2]], i * 6);
      });
      lineGeo.attributes.position.needsUpdate = true;
      lineMat.opacity = 0.85 * (1 - q * 1.6 > 0 ? 1 - q * 1.6 : 0);

      // --- Rubik's cube ---
      const u = 44 * sc;
      const tt = c.still ? 99 : c.t;
      rig.position.set(wx(rect.width < 700 ? 0.66 : 0.7), wy(rect.width < 700 ? 0.5 : 0.55), 0);
      rig.rotation.set(iso.x, iso.y + (c.still ? 0 : Math.sin(c.t * 0.35) * 0.18) + q * 2.2, 0);
      // 1) where each cubelet is when the cube is solved-and-turning
      const k8 = tt >= RUBIK_TWIST_AT ? Math.floor((tt - RUBIK_TWIST_AT) / 1.6) : -1;
      const ph = k8 >= 0 ? ease(clamp(((tt - RUBIK_TWIST_AT) % 1.6) / 0.9)) : 0;
      grid.forEach((g, i) => {
        P[i].copy(g);
        Q[i].identity();
      });
      const rot = (i: number, ax: number, ang: number) => {
        turn.setFromAxisAngle(AXES[ax], ang);
        P[i].applyQuaternion(turn);
        Q[i].premultiply(turn);
      };
      if (k8 >= 0) {
        const m = k8 % SEQ.length;
        for (let j = 0; j <= m; j++) {
          const [ax, layer, dir] = SEQ[j];
          const ang = (j === m ? ph : 1) * dir * (Math.PI / 2);
          for (let i = 0; i < 27; i++) if (Math.round(P[i].getComponent(ax)) === layer) rot(i, ax, ang);
        }
      }
      // 2) blend from the scattered start to that place, with each cubelet on its own delay
      let settled = 1;
      for (let i = 0; i < 27; i++) {
        const a = ease(clamp((tt - RUBIK_START - delay[i]) / RUBIK_FLY));
        settled = Math.min(settled, a);
        tp.copy(P[i]).multiplyScalar(u);
        tp.lerpVectors(from[i], tp, a);
        tq.slerpQuaternions(fromQ[i], Q[i], a);
        dummy.position.copy(tp).addScaledVector(tp, q * 1.6);
        dummy.quaternion.copy(tq);
        dummy.scale.setScalar(u * 0.93 * (1 - q * 0.5));
        dummy.updateMatrix();
        cube.setMatrixAt(i, dummy.matrix);
        P[i].copy(tp);
      }
      cube.instanceMatrix.needsUpdate = true;
      (cube.material as THREE.Material).opacity = clamp(1 - q * 1.3);
      // 3) connection lines: visible while the cubes are still finding each other, gone once the cube is built
      nb.forEach(([i, j], n) => cp.set([P[i].x, P[i].y, P[i].z, P[j].x, P[j].y, P[j].z], n * 6));
      cGeo.attributes.position.needsUpdate = true;
      cMat.opacity = clamp(1 - (settled - 0.55) / 0.4) * clamp(1 - q * 2);
    },
  };
}

/* ---------- map: one dot, lines fan out to six clusters ---------- */
export const MAP_POINTS: { label: string; fx: number; fy: number }[] = [
  { label: "Amazon", fx: 0.1, fy: 0.5 },
  { label: "eBay", fx: 0.26, fy: 0.72 },
  { label: "Walmart", fx: 0.42, fy: 0.86 },
  { label: "Shopify", fx: 0.58, fy: 0.86 },
  { label: "B2B platforms", fx: 0.74, fy: 0.72 },
  { label: "Vendor files", fx: 0.9, fy: 0.5 },
];
function mapScene(el: HTMLElement): Scene {
  const r = rng(31);
  const group = new THREE.Group();
  const clusters = MAP_POINTS.map((pt, i) => {
    const cells = shape(60 + i * 7, 9 + (i % 3) * 3, 2);
    const m = new THREE.InstancedMesh(BOX, mat(), cells.length);
    m.frustumCulled = false;
    tint(m, r);
    const g = new THREE.Group();
    g.add(m);
    group.add(g);
    return { cells, m, g };
  });
  const lineGeo = new THREE.BufferGeometry();
  const lp = new Float32Array(MAP_POINTS.length * 6);
  lineGeo.setAttribute("position", new THREE.BufferAttribute(lp, 3));
  const lines = new THREE.LineSegments(lineGeo, new THREE.LineBasicMaterial({ color: RED }));
  lines.frustumCulled = false;
  const dotGeo = new THREE.SphereGeometry(1, 16, 12);
  const dotMat = new THREE.MeshBasicMaterial({ color: RED, transparent: true });
  const dot = new THREE.Mesh(dotGeo, dotMat);
  const beads = new THREE.InstancedMesh(dotGeo, new THREE.MeshBasicMaterial({ color: RED }), MAP_POINTS.length * 4);
  beads.frustumCulled = false;
  group.add(lines, dot, beads);

  return {
    el,
    track: (el.closest(".track") as HTMLElement) ?? el,
    group,
    update(p, rect, c, wx, wy) {
      const k = clamp(rect.width / 1000, 0.5, 1.3);
      const ox = wx(0.5);
      const oy = wy(0.15);
      dot.position.set(ox, oy, 0);
      dot.scale.setScalar(7 * k);
      let bi = 0;
      clusters.forEach((cl, i) => {
        const a = 0.08 + i * 0.1;
        const t = ease(clamp((p - a) / 0.22));
        const tx = wx(MAP_POINTS[i].fx);
        const ty = wy(MAP_POINTS[i].fy) + 14 * k;
        lp.set([ox, oy, 0, lerp(ox, tx, t), lerp(oy, ty, t), 0], i * 6);
        for (let b = 0; b < 4; b++) {
          const u = ((b + 1) / 5) * t;
          dummy.position.set(lerp(ox, tx, u), lerp(oy, ty, u), 1);
          dummy.rotation.set(0, 0, 0);
          dummy.scale.setScalar(t > (b + 1) / 5 ? 2.6 * k : 0.001);
          dummy.updateMatrix();
          beads.setMatrixAt(bi++, dummy.matrix);
        }
        const u = 12 * k;
        const grow = ease(clamp((p - a - 0.12) / 0.2));
        cl.cells.forEach((v, j) => {
          dummy.position.set(v[0] * u, v[1] * u, v[2] * u);
          dummy.rotation.set(0, 0, 0);
          dummy.scale.setScalar(u * 0.95 * grow + 0.001);
          dummy.updateMatrix();
          cl.m.setMatrixAt(j, dummy.matrix);
        });
        cl.m.instanceMatrix.needsUpdate = true;
        cl.g.position.set(tx, ty - 8 * k, 0);
        cl.g.rotation.set(iso.x, iso.y + (c.still ? 0 : Math.sin(c.t * 0.4 + i) * 0.15), 0);
        (cl.m.material as THREE.Material).opacity = 1;
      });
      beads.instanceMatrix.needsUpdate = true;
      lineGeo.attributes.position.needsUpdate = true;
      dotMat.opacity = 1;
    },
  };
}

/* ---------- systems: a core cube, satellites fly in and connect ---------- */
function systemsScene(el: HTMLElement): Scene {
  const r = rng(99);
  const group = new THREE.Group();
  const core: [number, number, number][] = [];
  for (let x = -2; x < 2; x++) for (let y = -2; y < 2; y++) for (let z = -2; z < 2; z++) core.push([x + 0.5, y + 0.5, z + 0.5]);
  const coreMesh = new THREE.InstancedMesh(BOX, mat(), core.length);
  coreMesh.frustumCulled = false;
  tint(coreMesh, r);
  const coreGrp = new THREE.Group();
  coreGrp.add(coreMesh);
  group.add(coreGrp);

  const SAT = 10;
  const sats = Array.from({ length: SAT }, (_, i) => {
    const cells = shape(200 + i * 3, 4 + (i % 4) * 2, 1);
    const m = new THREE.InstancedMesh(BOX, mat(), cells.length);
    m.frustumCulled = false;
    tint(m, r);
    const g = new THREE.Group();
    g.add(m);
    group.add(g);
    const ang = (i / SAT) * Math.PI * 2 + 0.3;
    const rad = 0.62 + (i % 3) * 0.13;
    return { cells, m, g, tx: Math.cos(ang) * rad, ty: Math.sin(ang) * rad * 0.82, sx: (r() - 0.5) * 3, sy: (r() - 0.5) * 3 };
  });
  const lineGeo = new THREE.BufferGeometry();
  const lp = new Float32Array(SAT * 6);
  lineGeo.setAttribute("position", new THREE.BufferAttribute(lp, 3));
  const lines = new THREE.LineSegments(lineGeo, new THREE.LineBasicMaterial({ color: RED, transparent: true, opacity: 0.9 }));
  lines.frustumCulled = false;
  group.add(lines);

  return {
    el,
    track: (el.closest(".track") as HTMLElement) ?? el,
    group,
    update(p, rect, c, wx, wy) {
      const k = clamp(Math.min(rect.width / 1000, rect.height / 560), 0.4, 1.3);
      const cx = wx(0.5);
      const cy = wy(0.5);
      const half = Math.min(rect.width * 0.46, rect.height * 0.62);
      const u = 19 * k;
      const built = ease(clamp(p / 0.2));
      core.forEach((v, j) => {
        dummy.position.set(v[0] * u, v[1] * u, v[2] * u);
        dummy.rotation.set(0, 0, 0);
        dummy.scale.setScalar(u * 0.96 * built + 0.001);
        dummy.updateMatrix();
        coreMesh.setMatrixAt(j, dummy.matrix);
      });
      coreMesh.instanceMatrix.needsUpdate = true;
      coreGrp.position.set(cx, cy, 0);
      coreGrp.rotation.set(iso.x, iso.y + (c.still ? 0 : c.t * 0.2), 0);
      const dir = new THREE.Vector3();
      sats.forEach((s, i) => {
        const a = 0.06 + i * 0.05;
        const t = ease(clamp((p - a) / 0.3));
        const x = lerp(cx + s.sx * rect.width, cx + s.tx * half * (rect.width / rect.height > 1.4 ? 1.25 : 1), t);
        const y = lerp(cy + s.sy * rect.height, cy + s.ty * half * 0.62, t);
        s.g.position.set(x, y, 0);
        s.g.rotation.set(iso.x + (1 - t) * 3, iso.y + (1 - t) * 4 + (c.still ? 0 : Math.sin(c.t * 0.5 + i) * 0.2), 0);
        const su = 10 * k;
        s.cells.forEach((v, j) => {
          dummy.position.set(v[0] * su, v[1] * su, v[2] * su);
          dummy.rotation.set(0, 0, 0);
          dummy.scale.setScalar(su * 0.95);
          dummy.updateMatrix();
          s.m.setMatrixAt(j, dummy.matrix);
        });
        s.m.instanceMatrix.needsUpdate = true;
        (s.m.material as THREE.Material).opacity = clamp(t * 3);
        const lt = ease(clamp((p - a - 0.18) / 0.2));
        dir.set(x - cx, y - cy, 0);
        lp.set([cx, cy, 0, cx + dir.x * lt, cy + dir.y * lt, 0], i * 6);
      });
      lineGeo.attributes.position.needsUpdate = true;
    },
  };
}

export default function Stage() {
  const host = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = host.current;
    if (!canvas) return;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "low-power" });
    } catch {
      return; // no WebGL: the page still works, only the cubes are missing
    }
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    renderer.setClearColor(0x000000, 0);
    const scene = new THREE.Scene();
    scene.add(new THREE.AmbientLight(0xffffff, 1.55));
    const sun = new THREE.DirectionalLight(0xffffff, 1.6);
    sun.position.set(-300, 500, 700);
    scene.add(sun);
    const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, -3000, 3000);

    const builders: Record<string, (el: HTMLElement) => Scene> = { hero: heroScene, map: mapScene, systems: systemsScene };
    const scenes: Scene[] = [];
    document.querySelectorAll<HTMLElement>("[data-scene]").forEach((el) => {
      const b = builders[el.dataset.scene ?? ""];
      if (b) {
        const s = b(el);
        s.group.visible = false;
        scene.add(s.group);
        scenes.push(s);
      }
    });

    let W = 0;
    let H = 0;
    const resize = () => {
      W = innerWidth;
      H = innerHeight;
      renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
      renderer.setSize(W, H, false);
      cam.left = -W / 2;
      cam.right = W / 2;
      cam.top = H / 2;
      cam.bottom = -H / 2;
      cam.updateProjectionMatrix();
    };
    resize();
    addEventListener("resize", resize);

    let raf = 0;
    let running = true;
    const t0 = performance.now();
    const frame = () => {
      raf = requestAnimationFrame(frame);
      const c: Ctx = { W, H, t: (performance.now() - t0) / 1000, still };
      let any = false;
      for (const s of scenes) {
        const rect = s.el.getBoundingClientRect();
        const vis = rect.bottom > -100 && rect.top < H + 100;
        s.group.visible = vis;
        if (!vis) continue;
        any = true;
        const tr = s.track === s.el ? rect : s.track.getBoundingClientRect();
        const span = tr.height - H;
        const p = span > 1 ? clamp(-tr.top / span) : clamp((H - tr.top) / (H + tr.height));
        s.update(p, rect, c, (fx) => rect.left + fx * rect.width - W / 2, (fy) => -(rect.top + fy * rect.height - H / 2));
      }
      if (any) renderer.render(scene, cam);
      else renderer.clear();
    };
    raf = requestAnimationFrame(frame);
    const onVis = () => {
      if (document.hidden) {
        running = false;
        cancelAnimationFrame(raf);
      } else if (!running) {
        running = true;
        raf = requestAnimationFrame(frame);
      }
    };
    document.addEventListener("visibilitychange", onVis);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVis);
      renderer.dispose();
    };
  }, []);

  return <canvas ref={host} className="stage-canvas" aria-hidden="true" />;
}
