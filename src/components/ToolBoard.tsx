"use client";

import { useRef, useState } from "react";
import { motion, useDragControls } from "framer-motion";
import { type ToolKind, tools } from "@/data/profile";
import { useI18n } from "@/i18n/I18n";
import { Grip } from "./Icons";

type Tool = (typeof tools)[number];

const kindColor: Record<ToolKind, string> = {
  Frontend: "#7aa7ff",
  Mobile: "#c18bff",
  Backend: "#5fd38d",
  Database: "#ffb86b",
  Workflow: "#ff7d9c",
};

const kinds = Object.keys(kindColor) as ToolKind[];

function Tile({
  tool,
  index,
  dim,
  onDragOver,
  onDragState,
}: {
  tool: Tool;
  index: number;
  dim: boolean;
  onDragOver: (from: string, x: number, y: number) => void;
  onDragState: (dragging: boolean) => void;
}) {
  const { t } = useI18n();
  const controls = useDragControls();
  const [dragging, setDragging] = useState(false);

  return (
    <motion.li
      layout
      data-tool={tool.name}
      drag
      dragControls={controls}
      dragListener={false}
      dragSnapToOrigin
      dragElastic={0.15}
      onPointerDown={(e) => {
        // A mouse can grab the whole tile; on touch screens only the handle, so the page still scrolls.
        if (e.pointerType === "mouse") controls.start(e);
      }}
      onDragStart={() => {
        setDragging(true);
        onDragState(true);
      }}
      onDrag={(_, info) => onDragOver(tool.name, info.point.x - window.scrollX, info.point.y - window.scrollY)}
      onDragEnd={() => {
        setDragging(false);
        onDragState(false);
      }}
      initial={{ opacity: 0, y: 24, scale: 0.94 }}
      whileInView={{ opacity: dim ? 0.35 : 1, y: 0, scale: 1 }}
      animate={{ opacity: dim ? 0.35 : 1 }}
      viewport={{ once: true, amount: 0.4 }}
      whileDrag={{ scale: 1.06, rotate: -2, zIndex: 20, boxShadow: "0 24px 50px -18px rgb(0 0 0 / 0.8)" }}
      transition={{
        layout: { type: "spring", stiffness: 520, damping: 38 },
        default: { duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: (index % 4) * 0.05 },
      }}
      className={`relative flex cursor-grab touch-pan-y items-center gap-3 rounded-[20px] border bg-panel p-4 select-none active:cursor-grabbing ${
        dragging ? "border-line-strong" : "border-line hover:border-line-strong"
      }`}
    >
      <span
        aria-hidden="true"
        className="grid size-10 shrink-0 place-items-center rounded-[12px] font-serif text-[1.15rem]"
        style={{ background: `${kindColor[tool.kind]}22`, color: kindColor[tool.kind] }}
      >
        {tool.name.charAt(0)}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate font-semibold tracking-[-0.02em]">{tool.name}</span>
        <span className="block truncate text-[0.88rem] text-muted">{t.tools.uses[tool.use] ?? tool.use}</span>
      </span>
      <span
        aria-hidden="true"
        onPointerDown={(e) => controls.start(e)}
        className="-me-1 grid size-8 shrink-0 cursor-grab touch-none place-items-center rounded-full text-faint transition-colors hover:text-paper"
      >
        <Grip className="size-[18px]" />
      </span>
    </motion.li>
  );
}

/**
 * The tools, sorted by what they are for. Tiles can be dragged onto each other
 * to rearrange the board; everything else slides out of the way.
 */
export function ToolBoard() {
  const { t } = useI18n();
  const [order, setOrder] = useState(tools);
  const [active, setActive] = useState<ToolKind | null>(null);
  const last = useRef<string | null>(null);

  const onDragOver = (from: string, x: number, y: number) => {
    const target = document
      .elementsFromPoint(x, y)
      .map((el) => (el as HTMLElement).closest<HTMLElement>("[data-tool]"))
      .find((el) => el && el.dataset.tool !== from);
    const to = target?.dataset.tool;
    if (!to || to === last.current) return;
    last.current = to;
    setOrder((prev) => {
      const next = [...prev];
      const a = next.findIndex((t) => t.name === from);
      const b = next.findIndex((t) => t.name === to);
      const [moved] = next.splice(a, 1);
      next.splice(b, 0, moved);
      return next;
    });
  };

  const sortBy = (kind: ToolKind | null) => {
    setActive(kind);
    setOrder(
      kind
        ? [...tools].sort((a, b) => Number(b.kind === kind) - Number(a.kind === kind))
        : tools,
    );
  };

  return (
    <div>
      <div className="flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          onClick={() => sortBy(null)}
          className={`relative cursor-pointer rounded-full px-4 py-1.5 text-[0.92rem] transition-colors ${active === null ? "text-ink" : "text-muted hover:text-paper"}`}
        >
          {active === null && (
            <motion.span layoutId="tool-filter" className="absolute inset-0 rounded-full bg-paper" transition={{ type: "spring", stiffness: 420, damping: 34 }} />
          )}
          <span className="relative">{t.tools.all}</span>
        </button>
        {kinds.map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => sortBy(k)}
            className={`relative flex cursor-pointer items-center gap-2 rounded-full px-4 py-1.5 text-[0.92rem] transition-colors ${active === k ? "text-ink" : "text-muted hover:text-paper"}`}
          >
            {active === k && (
              <motion.span layoutId="tool-filter" className="absolute inset-0 rounded-full bg-paper" transition={{ type: "spring", stiffness: 420, damping: 34 }} />
            )}
            <span className="relative size-2 rounded-full" style={{ background: kindColor[k] }} />
            <span className="relative">{t.tools.kinds[k] ?? k}</span>
          </button>
        ))}
      </div>

      <ul className={`mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4`}>
        {order.map((t, i) => (
          <Tile
            key={t.name}
            tool={t}
            index={i}
            dim={active !== null && t.kind !== active}
            onDragOver={onDragOver}
            onDragState={(d) => {
              if (!d) last.current = null;
            }}
          />
        ))}
      </ul>
    </div>
  );
}
