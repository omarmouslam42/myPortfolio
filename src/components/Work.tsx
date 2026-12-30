"use client";

import { useCallback, useRef, useState } from "react";
import { AnimatePresence, motion, type MotionValue, useScroll, useTransform } from "framer-motion";
import { type Project, projects, whatsappLink } from "@/data/profile";
import { useI18n } from "@/i18n/I18n";
import type { Dict } from "@/i18n/dict";
import { ProjectPreview, projectScreens } from "./Previews";
import { ArrowUpRight } from "./Icons";
import { BrandIcon } from "./BrandIcons";
import { type Showcase, ShowcaseModal } from "./ShowcaseModal";

const ease = [0.16, 1, 0.3, 1] as const;

/** One accent per project, used for the glow behind its screen. */
const accent: Record<string, string> = {
  roma: "184 153 107",
  fmsystem: "212 176 106",
  barber: "214 180 121",
  mobile: "15 157 107",
  erp: "79 124 255",
  odoo: "160 90 140",
  shop: "255 122 69",
};

/** The project with its Arabic text laid over it, when there is any. */
const localized = (p: Project, t: Dict): Project => ({ ...p, ...t.work.projects[p.id], category: (t.work.categories[p.category] ?? p.category) as Project["category"] });

/** A public website, as opposed to a system that opens on a sign-in page. */
const isSite = (raw: Project) => raw.category === "Websites";

function toShowcase(raw: Project, t: Dict): Showcase {
  const p = localized(raw, t);
  return {
    key: `work-${p.id}`,
    title: p.name,
    subtitle: p.tagline,
    description: p.summary,
    icon: <BrandIcon id={p.id} size="lg" />,
    features: p.features,
    screens: (projectScreens[p.id] ?? []).map((s) => ({ ...s, label: t.work.screens[s.label] ?? s.label })),
    techLabel: t.work.techLabel,
    tech: p.stack,
    cta: { href: whatsappLink(t.wa.project(p.name)), label: t.work.cta },
    secondary: p.liveUrl ? { href: p.liveUrl, label: isSite(raw) ? t.work.liveSite : t.work.live } : undefined,
    note: !p.screenshots ? t.work.noteDrawn : isSite(raw) ? t.work.noteSite : t.work.noteReal,
  };
}

function ProjectPanel({
  p: raw,
  i,
  total,
  progress,
  onOpen,
}: {
  p: Project;
  i: number;
  total: number;
  progress: MotionValue<number>;
  onOpen: () => void;
}) {
  const { t } = useI18n();
  const p = localized(raw, t);
  // As the panels after this one slide over it, it sinks back a little.
  const start = i / total;
  const scale = useTransform(progress, [start, 1], [1, 1 - (total - 1 - i) * 0.035]);
  const dim = useTransform(progress, [start, Math.min(1, start + 1 / total)], [0, i === total - 1 ? 0 : 0.35]);
  const rgb = accent[p.id] ?? "120 130 160";

  return (
    <li className="md:sticky md:h-[min(660px,82vh)]" style={{ top: `calc(5.5rem + ${i * 14}px)` }}>
      <motion.div
        style={{ scale, transformOrigin: "50% 0%" }}
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.9, ease }}
        className="relative h-full"
      >
        <motion.div
          layoutId={`work-${p.id}-card`}
          transition={{ duration: 0.55, ease }}
          className="relative grid h-full overflow-hidden rounded-[36px] border border-line bg-panel shadow-[0_30px_60px_-30px_rgb(0_0_0/0.45)] md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.25fr)]"
        >
          <div className="flex flex-col gap-6 p-7 sm:p-10 md:p-7 lg:p-10">
            <div className="flex items-center gap-3.5">
              <BrandIcon id={p.id} size="lg" />
              <span className="rounded-full border border-line-strong px-3 py-1 text-[0.85rem] text-muted">{p.category}</span>
            </div>
            <div>
              <h3 className="font-serif text-[clamp(1.9rem,3.2vw,2.75rem)] leading-[1.05]">{p.name}</h3>
              <p className="mt-3 max-w-[40ch] text-[1.05rem] leading-relaxed text-muted">{p.tagline}</p>
            </div>
            <ul className="space-y-2.5 text-[0.98rem]">
              {p.features.slice(0, 3).map((f) => (
                <li key={f} className="flex gap-3">
                  <span className="mt-[0.6em] size-1.5 shrink-0 rounded-full" style={{ background: `rgb(${rgb})` }} />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
            {/* Left out where the fixed-height card has no room for it. The dialog always lists it. */}
            {p.stack.length > 0 && (
              <ul className="flex flex-wrap gap-1.5 md:max-lg:hidden md:[@media(max-height:680px)]:hidden">
                {p.stack.map((t) => (
                  <li key={t} className="rounded-full bg-panel-2 px-3 py-1 text-[0.85rem] text-muted">
                    {t}
                  </li>
                ))}
              </ul>
            )}
            <div className="mt-auto flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={onOpen}
                className="group/btn inline-flex cursor-pointer items-center gap-2 rounded-full bg-accent px-5 py-2.5 font-medium text-on-accent transition-transform duration-300 ease-[var(--ease-out-expo)] hover:scale-[1.04] active:scale-[0.97]"
              >
                {t.work.open}
                <ArrowUpRight className="size-4 transition-transform duration-300 ease-[var(--ease-out-expo)] group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
              </button>
              {p.liveUrl && isSite(raw) && (
                <a
                  href={p.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/site inline-flex items-center gap-1.5 rounded-full border border-line-strong px-3.5 py-2.5 text-[0.95rem] text-paper no-underline transition-[background-color] duration-300 hover:bg-paper/5"
                >
                  <span dir="ltr">{new URL(p.liveUrl).hostname.replace(/^www\./, "")}</span>
                  <ArrowUpRight className="size-4 transition-transform duration-300 ease-[var(--ease-out-expo)] group-hover/site:translate-x-0.5 group-hover/site:-translate-y-0.5" />
                </a>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={onOpen}
            aria-label={t.work.openAria(p.name)}
            className="group relative min-h-[300px] cursor-pointer overflow-hidden bg-panel-2 md:min-h-0"
          >
            <span
              className="absolute inset-0 opacity-70 transition-opacity duration-700 group-hover:opacity-100"
              style={{ background: `radial-gradient(70% 60% at 60% 45%, rgb(${rgb} / 0.35), transparent 70%)` }}
            />
            <motion.div
              layoutId={`work-${p.id}-preview`}
              transition={{ duration: 0.55, ease }}
              className="absolute inset-6 flex items-center sm:inset-10"
            >
              <div dir="ltr" className="aspect-[4/3] w-full transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:-translate-y-2 group-hover:scale-[1.03] [&>*]:shadow-[0_40px_70px_-30px_rgb(0_0_0/0.55)]">
                <ProjectPreview id={p.id} />
              </div>
            </motion.div>
          </button>
        </motion.div>
        <motion.div style={{ opacity: dim }} className="pointer-events-none absolute inset-0 rounded-[36px] bg-ink" />
      </motion.div>
    </li>
  );
}

export function Work() {
  const { t } = useI18n();
  const [selected, setSelected] = useState<string | null>(null);
  const current = projects.find((p) => p.id === selected) ?? null;
  const close = useCallback(() => setSelected(null), []);
  const listRef = useRef<HTMLUListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start start", "end end"] });

  return (
    <section id="work" aria-labelledby="work-title" className="mx-auto max-w-7xl px-5 pb-28 sm:px-8 sm:pb-36">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <motion.h2
          id="work-title"
          initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.8, ease }}
          className="font-serif text-[clamp(2.2rem,4.6vw,3.6rem)] leading-[1.05]"
        >
          {t.work.title}
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.8, ease, delay: 0.1 }}
          className="max-w-[38ch] text-muted"
        >
          {t.work.intro}
        </motion.p>
      </div>

      <ul ref={listRef} className="mt-12 flex flex-col gap-6 md:gap-[18vh]">
        {projects.map((p, i) => (
          <ProjectPanel
            key={p.id}
            p={p}
            i={i}
            total={projects.length}
            progress={scrollYProgress}
            onOpen={() => setSelected(p.id)}
          />
        ))}
      </ul>

      <motion.a
        href={whatsappLink(t.wa.work)}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.8, ease }}
        className="group mt-10 flex flex-col items-center justify-center gap-5 rounded-[36px] border border-dashed border-line-strong px-8 py-14 text-center no-underline transition-colors duration-300 hover:border-paper/40 hover:bg-panel sm:flex-row sm:gap-7 sm:text-start"
      >
        <span className="grid size-14 place-items-center rounded-full bg-accent text-on-accent transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:rotate-45 group-hover:scale-110">
          <ArrowUpRight className="size-6" />
        </span>
        <span>
          <span className="block font-serif text-[1.9rem] leading-tight">{t.work.next}</span>
          <span className="mt-1 block text-muted">{t.work.nextHint}</span>
        </span>
      </motion.a>

      <AnimatePresence>
        {current && <ShowcaseModal key={current.id} item={toShowcase(current, t)} onClose={close} />}
      </AnimatePresence>
    </section>
  );
}
