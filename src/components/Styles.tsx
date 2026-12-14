"use client";

import { useCallback, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { whatsappLink } from "@/data/profile";
import { type StyleSample, StylePreview, styleSamples, styleScreens } from "./StylePreviews";
import { ArrowUpRight } from "./Icons";
import { BrandIcon } from "./BrandIcons";
import { type Showcase, ShowcaseModal } from "./ShowcaseModal";

const ease = [0.16, 1, 0.3, 1] as const;

function toShowcase(s: StyleSample): Showcase {
  return {
    key: `style-${s.id}`,
    title: s.name,
    subtitle: `Good for: ${s.goodFor.toLowerCase()}`,
    description: s.description,
    icon: <BrandIcon id={s.id} size="lg" />,
    screens: styleScreens[s.id] ?? [],
    techLabel: "Tech I'd build it with",
    tech: s.tech,
    cta: { href: whatsappLink(`Hi Omar, I like the "${s.name}" style for my business.`), label: "I want this style" },
    note: "A style sample drawn in code, inspired by the Refero Styles library. It is not a client project.",
  };
}

export function Styles() {
  const [selected, setSelected] = useState<string | null>(null);
  const current = styleSamples.find((s) => s.id === selected) ?? null;
  const close = useCallback(() => setSelected(null), []);

  return (
    <section id="styles" aria-labelledby="styles-title" className="mx-auto max-w-7xl px-5 pb-28 sm:px-8 sm:pb-36">
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
        <motion.h2
          id="styles-title"
          initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.8, ease }}
          className="font-serif text-[clamp(2.2rem,4.6vw,3.6rem)] leading-[1.05]"
        >
          Styles I can build for you
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.8, ease, delay: 0.1 }}
          className="max-w-[46ch] text-muted"
        >
          Pick a look you like and I&rsquo;ll build your site in it. These are style samples inspired by the{" "}
          <a href="https://styles.refero.design/" target="_blank" rel="noopener noreferrer" className="underline hover:text-paper">
            Refero Styles
          </a>{" "}
          library, not client projects.
        </motion.p>
      </div>

      <ul className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {styleSamples.map((s, i) => (
          <motion.li
            key={s.id}
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease, delay: (i % 3) * 0.08 }}
          >
            <button
              type="button"
              onClick={() => setSelected(s.id)}
              aria-label={`Open the ${s.name} style`}
              className="group block w-full cursor-pointer text-left"
            >
              <motion.div
                layoutId={`style-${s.id}-card`}
                transition={{ duration: 0.55, ease }}
                className="rounded-[32px] bg-panel p-3 transition-colors duration-300 group-hover:bg-panel-2"
              >
                <motion.div
                  layoutId={`style-${s.id}-preview`}
                  transition={{ duration: 0.55, ease }}
                  className="aspect-[4/3] rounded-[24px] p-6 sm:p-8"
                >
                  <div className="h-full w-full transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:-translate-y-1.5 group-hover:scale-[1.03]">
                    <StylePreview id={s.id} />
                  </div>
                </motion.div>
              </motion.div>
              <div className="mt-4 flex items-center gap-3.5 px-1">
                <span className="transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:-rotate-6 group-hover:scale-105">
                  <BrandIcon id={s.id} />
                </span>
                <div className="min-w-0">
                  <h3 className="text-[1.2rem] font-semibold tracking-[-0.03em]">{s.name}</h3>
                  <p className="text-[0.95rem] leading-snug text-muted">Good for: {s.goodFor.toLowerCase()}</p>
                </div>
                <ArrowUpRight className="ml-auto size-5 shrink-0 -translate-x-2 text-faint opacity-0 transition-all duration-300 ease-[var(--ease-out-expo)] group-hover:translate-x-0 group-hover:opacity-100" />
              </div>
            </button>
          </motion.li>
        ))}
      </ul>

      <AnimatePresence>
        {current && <ShowcaseModal key={current.id} item={toShowcase(current)} onClose={close} />}
      </AnimatePresence>
    </section>
  );
}
