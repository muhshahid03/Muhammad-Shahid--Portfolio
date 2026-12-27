import type { ReactNode } from "react";

/**
 * Marks a number or fact that is still missing. Gaps are visible while previewing (NEXT_PUBLIC_SHOW_GAPS=1, or
 * during `next dev`) and are left out of the live site, so a placeholder can never be published by accident.
 * GAPS.md in the repo lists every one of them.
 */
export const SHOW_GAPS = process.env.NEXT_PUBLIC_SHOW_GAPS === "1" || process.env.NODE_ENV === "development";

/** A gap inside a list: pass it as an item and it renders as a marker or nothing at all. */
export type GapItem = { gap: string };
export const gap = (what: string): GapItem => ({ gap: what });
export const isGap = (x: unknown): x is GapItem => typeof x === "object" && x !== null && "gap" in x;

export function GapChip({ children }: { children: ReactNode }) {
  if (!SHOW_GAPS) return null;
  return <span className="gap-chip">ADD FIGURE: {children}</span>;
}
