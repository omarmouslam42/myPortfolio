"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, ChevronLeft, ChevronRight, Close } from "./Icons";
import { useI18n } from "@/i18n/I18n";
import { Scaled, type Screen } from "./Screens";

const ease = [0.16, 1, 0.3, 1] as const;

export type Showcase = {
  /** Prefix shared with the card, for the open/close morph. */
  key: string;
  title: string;
  subtitle: string;
  description: string;
  icon: React.ReactNode;
  features?: string[];
  screens: Screen[];
  techLabel: string;
  tech: string[];
  cta: { href: string; label: string };
  secondary?: { href: string; label: string };
  note: string;
};

const slide = {
  enter: (dir: number) => ({ x: dir * 60, opacity: 0, filter: "blur(6px)", scale: 0.97 }),
  center: { x: 0, opacity: 1, filter: "blur(0px)", scale: 1 },
  exit: (dir: number) => ({ x: dir * -60, opacity: 0, filter: "blur(6px)", scale: 0.97 }),
};

export function ShowcaseModal({ item, onClose }: { item: Showcase; onClose: () => void }) {
  const { t, rtl } = useI18n();
  const [[index, dir], setPage] = useState<[number, number]>([0, 0]);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const count = item.screens.length;

  const go = useCallback((d: number) => setPage(([i]) => [(i + d + count) % count, d]), [count]);
  const jump = (to: number) => setPage(([i]) => [to, to >= i ? 1 : -1]);

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
      else if (e.key === "Tab") {
        const nodes = dialogRef.current?.querySelectorAll<HTMLElement>("a[href], button:not([disabled])");
        if (!nodes?.length) return;
        const first = nodes[0];
        const last = nodes[nodes.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
      opener?.focus?.();
    };
  }, [onClose, go]);

  const Current = item.screens[index].C;
  const titleId = `${item.key}-title`;

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center p-2 sm:items-center sm:p-6">
      <motion.div
        className="absolute inset-0 bg-ink/75 backdrop-blur-md"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        onClick={onClose}
      />
      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        layoutId={`${item.key}-card`}
        transition={{ duration: 0.55, ease }}
        className="relative max-h-[94dvh] w-full max-w-6xl overflow-y-auto rounded-[32px] border border-line bg-panel"
      >
        <div className="grid gap-3 p-3 sm:p-4 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)] lg:gap-6">
          <div>
            <motion.div
              layoutId={`${item.key}-preview`}
              transition={{ duration: 0.55, ease }}
              className="group relative overflow-hidden rounded-[24px] bg-panel-2 p-4 sm:p-7"
            >
              <Scaled>
                <AnimatePresence initial={false} custom={dir}>
                  <motion.div
                    key={index}
                    custom={dir}
                    variants={slide}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.5, ease }}
                    drag="x"
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.3}
                    onDragEnd={(_, info) => {
                      if (info.offset.x < -50) go(1);
                      else if (info.offset.x > 50) go(-1);
                    }}
                    className="absolute inset-0 cursor-grab active:cursor-grabbing"
                  >
                    <Current />
                  </motion.div>
                </AnimatePresence>
              </Scaled>

              <div dir="ltr" className="pointer-events-none absolute inset-x-3 bottom-3 flex items-center justify-between sm:inset-x-4 sm:bottom-4">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={index}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.25 }}
                    className="rounded-full bg-ink/80 px-3 py-1 text-[0.85rem] text-paper backdrop-blur"
                    aria-live="polite"
                  >
                    <bdi>{item.screens[index].label}</bdi>
                    <span className="text-faint">
                      {" "}
                      {index + 1}/{count}
                    </span>
                  </motion.span>
                </AnimatePresence>
                <span className="pointer-events-auto flex gap-1.5">
                  <button
                    type="button"
                    onClick={() => go(-1)}
                    aria-label={t.modal.prev}
                    className="grid size-9 cursor-pointer place-items-center rounded-full bg-ink/80 text-paper backdrop-blur transition-transform duration-300 hover:-translate-x-0.5"
                  >
                    <ChevronLeft className="size-[18px]" />
                  </button>
                  <button
                    type="button"
                    onClick={() => go(1)}
                    aria-label={t.modal.next}
                    className="grid size-9 cursor-pointer place-items-center rounded-full bg-ink/80 text-paper backdrop-blur transition-transform duration-300 hover:translate-x-0.5"
                  >
                    <ChevronRight className="size-[18px]" />
                  </button>
                </span>
              </div>
            </motion.div>

            <div dir="ltr" role="tablist" aria-label={t.modal.screens} className="mt-3 flex gap-2.5 overflow-x-auto pb-1">
              {item.screens.map((s, i) => (
                <button
                  key={s.label}
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  onClick={() => jump(i)}
                  className="group/thumb w-28 shrink-0 cursor-pointer text-start sm:w-36 sm:min-w-24 sm:shrink"
                >
                  <span className="relative block rounded-[14px] bg-panel-2 p-1.5">
                    {i === index && (
                      <motion.span
                        layoutId={`${item.key}-thumb`}
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                        className="absolute inset-0 rounded-[14px] ring-2 ring-paper"
                      />
                    )}
                    <span className="pointer-events-none block opacity-80 transition-opacity duration-300 group-hover/thumb:opacity-100">
                      <Scaled>
                        <s.C />
                      </Scaled>
                    </span>
                  </span>
                  <span className={`mt-1.5 block truncate text-[0.85rem] ${i === index ? "text-paper" : "text-faint"}`}>
                    <bdi>{s.label}</bdi>
                  </span>
                </button>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8, transition: { duration: 0.15 } }}
            transition={{ duration: 0.5, ease, delay: 0.18 }}
            className="flex flex-col px-3 pt-2 pb-5 sm:px-5 lg:pt-6 lg:pe-14"
          >
            <div className="flex items-center gap-4">
              {item.icon}
              <div className="min-w-0">
                <h3 id={titleId} className="text-[1.45rem] leading-tight font-semibold tracking-[-0.03em]">
                  {item.title}
                </h3>
                <p className="text-muted">{item.subtitle}</p>
              </div>
            </div>
            <p className="mt-5 max-w-[56ch] leading-relaxed text-muted">{item.description}</p>

            {item.features && item.features.length > 0 && (
              <ul className="mt-5 grid gap-2">
                {item.features.map((f, i) => (
                  <motion.li
                    key={f}
                    initial={{ opacity: 0, x: rtl ? 8 : -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, ease, delay: 0.25 + i * 0.05 }}
                    className="flex items-start gap-2.5"
                  >
                    <Check className="mt-0.5 size-[18px] shrink-0 text-live" />
                    {f}
                  </motion.li>
                ))}
              </ul>
            )}

            {item.tech.length > 0 && (
              <div className="mt-6">
                <h4 className="text-[0.95rem] font-semibold">{item.techLabel}</h4>
                <ul className="mt-2.5 flex flex-wrap gap-2">
                  {item.tech.map((t, i) => (
                    <motion.li
                      key={t}
                      initial={{ opacity: 0, scale: 0.8, y: 6 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      transition={{ type: "spring", stiffness: 380, damping: 24, delay: 0.3 + i * 0.05 }}
                      className="rounded-full border border-line-strong bg-panel-2 px-3 py-1 text-[0.9rem]"
                    >
                      {t}
                    </motion.li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-7 flex flex-wrap items-center gap-3 lg:mt-auto lg:pt-7">
              <a
                href={item.cta.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 font-medium text-on-accent no-underline transition-transform duration-300 ease-[var(--ease-out-expo)] hover:scale-[1.03]"
              >
                {item.cta.label}
                <ArrowUpRight className="size-4" />
              </a>
              {item.secondary && (
                <a
                  href={item.secondary.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-line-strong px-5 py-2.5 text-paper no-underline hover:bg-paper/5"
                >
                  {item.secondary.label}
                  <ArrowUpRight className="size-4" />
                </a>
              )}
            </div>
            <p className="mt-5 text-[0.85rem] text-faint">{item.note}</p>
          </motion.div>
        </div>

        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label={t.modal.close}
          className="absolute end-5 top-5 z-10 grid size-10 cursor-pointer place-items-center rounded-full bg-ink/80 text-paper backdrop-blur transition-transform duration-300 hover:rotate-90 sm:end-6 sm:top-6"
        >
          <Close className="size-5" />
        </button>
      </motion.div>
    </div>
  );
}
