"use client";

import { useEffect, useRef, useState } from "react";

export type Screen = { label: string; C: () => React.ReactElement };

/** Every drawn screen is designed on this canvas, then scaled to fit. */
export const CANVAS_W = 360;
export const CANVAS_H = 270;

/**
 * Renders children on a fixed 360x270 canvas and scales it to the container's
 * width, so a drawn screen keeps its proportions at any size.
 */
export function Scaled({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => setScale(entry.contentRect.width / CANVAS_W));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={ref} dir="ltr" className={`relative aspect-[4/3] w-full ${className}`}>
      <div
        className="absolute top-0 left-0 origin-top-left"
        style={{ width: CANVAS_W, height: CANVAS_H, transform: `scale(${scale})`, opacity: scale ? 1 : 0 }}
      >
        {children}
      </div>
    </div>
  );
}

/** A phone outline for the mobile screens. */
export function Phone({ bg, children }: { bg: string; children: React.ReactNode }) {
  return (
    <div
      className="relative h-[240px] w-[118px] shrink-0 overflow-hidden rounded-[22px] border-[4px] border-[#0c0d10] shadow-[0_18px_40px_-16px_rgb(0_0_0/0.7)]"
      style={{ background: bg }}
    >
      <span className="absolute top-1.5 left-1/2 z-10 h-[9px] w-9 -translate-x-1/2 rounded-full bg-[#0c0d10]" />
      <div className="flex h-full flex-col pt-6">{children}</div>
    </div>
  );
}

export function PhonePair({ children }: { children: React.ReactNode }) {
  return <div className="flex h-full items-center justify-center gap-6">{children}</div>;
}
