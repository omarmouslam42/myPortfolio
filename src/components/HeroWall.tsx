"use client";

import { useEffect } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { StylePreview } from "./StylePreviews";
import { ProjectPreview } from "./Previews";

type Tile = { kind: "style" | "project"; id: string };

const pool: Tile[] = [
  { kind: "project", id: "erp" },
  { kind: "style", id: "devtool" },
  { kind: "style", id: "loud" },
  { kind: "project", id: "odoo" },
  { kind: "style", id: "calm" },
  { kind: "style", id: "lookbook" },
  { kind: "project", id: "shop" },
  { kind: "style", id: "apothecary" },
];

const COLUMNS = 5;
const PER_COLUMN = 4;
const durations = [70, 88, 64, 82, 76];

function columnTiles(c: number) {
  return Array.from({ length: PER_COLUMN }, (_, i) => pool[(c * 3 + i) % pool.length]);
}

/**
 * The hero's moving background: a tilted wall of website screens drifting in
 * alternating directions, leaning a little toward the mouse.
 */
export function HeroWall() {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 20 });
  const sy = useSpring(my, { stiffness: 60, damping: 20 });
  const rotateX = useTransform(sy, (v) => 32 - v * 6);
  const rotateY = useTransform(sx, (v) => v * 8);
  const x = useTransform(sx, (v) => v * -40);

  useEffect(() => {
    if (reduce) return;
    const onMove = (e: PointerEvent) => {
      mx.set(e.clientX / window.innerWidth - 0.5);
      my.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [mx, my, reduce]);

  return (
    <div aria-hidden="true" dir="ltr" className="pointer-events-none absolute inset-0 overflow-hidden [perspective:1300px]">
      <motion.div
        initial={{ opacity: 0, scale: 1.12 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0 light:[filter:saturate(0.55)]"
      >
        <motion.div
          style={{ rotateX, rotateY, rotateZ: -14, x }}
          className="absolute top-[-30%] left-1/2 flex w-max -translate-x-1/2 gap-5"
        >
          {Array.from({ length: COLUMNS }, (_, c) => {
            const tiles = columnTiles(c);
            return (
              <div key={c}>
                <div
                  className={`wall-col flex flex-col ${c % 2 ? "wall-col-down" : ""}`}
                  style={{ animationDuration: `${durations[c]}s` }}
                >
                  {[...tiles, ...tiles].map((t, i) => (
                    <div key={`${t.id}-${i}`} className="mb-5 aspect-[4/3] w-[300px] rounded-[22px] bg-panel p-4">
                      {t.kind === "style" ? <StylePreview id={t.id} /> : <ProjectPreview id={t.id} />}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </motion.div>
      </motion.div>

      {/* Fades that keep the headline readable over the wall. */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_62%_58%_at_50%_46%,rgb(var(--wash)/0.95)_0%,rgb(var(--wash)/0.82)_55%,rgb(var(--wash)/0.5)_100%)] light:bg-[radial-gradient(ellipse_66%_62%_at_50%_48%,rgb(var(--wash)/0.985)_0%,rgb(var(--wash)/0.94)_58%,rgb(var(--wash)/0.7)_100%)]" />
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-ink to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-b from-transparent to-ink" />

      <div className="film-grain absolute inset-0" />
    </div>
  );
}
