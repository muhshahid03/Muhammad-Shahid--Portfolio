import type { CSSProperties, ReactNode } from "react";

/** Splits a sentence into word spans, each with its own index (--w) and a stable pseudo-random offset (--x, --y). */
export default function Words({ text, red = [] }: { text: string; red?: string[] }) {
  const words = text.split(" ");
  const redSet = new Set(red.flatMap((r) => r.split(" ")));
  return (
    <>
      {words.map((w, i) => {
        const a = Math.sin(i * 12.9898 + 4.1) * 43758.5453;
        const b = Math.sin(i * 78.233 + 1.7) * 12345.6789;
        const x = (a - Math.floor(a) - 0.5) * 2;
        const y = (b - Math.floor(b) - 0.5) * 2;
        return (
          <span
            key={i}
            className={`wd${redSet.has(w.replace(/[.,]/g, "")) ? " red" : ""}`}
            style={{ "--w": (i / words.length).toFixed(3), "--x": x.toFixed(3), "--y": y.toFixed(3) } as CSSProperties}
          >
            {w}{" "}
          </span>
        );
      })}
    </>
  );
}

export function Letters({ text }: { text: ReactNode & string }) {
  return (
    <>
      {text.split("").map((ch, i) => {
        const a = Math.sin(i * 9.1 + text.length) * 43758.5453;
        const b = Math.sin(i * 17.7 + 2.3) * 12345.6789;
        const c = Math.sin(i * 5.3 + 7.1) * 9876.543;
        const f = (v: number) => (v - Math.floor(v) - 0.5) * 2;
        return (
          <span
            key={i}
            className="lt"
            aria-hidden="true"
            style={{ "--x": f(a).toFixed(3), "--y": f(b).toFixed(3), "--r": f(c).toFixed(3) } as CSSProperties}
          >
            {ch === " " ? "\u00a0" : ch}
          </span>
        );
      })}
    </>
  );
}
