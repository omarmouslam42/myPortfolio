"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { examplePrompts, heroWords, profile, quickPicks, whatsappLink } from "@/data/profile";
import { ArrowUp, ReturnArrow } from "./Icons";
import { HeroWall } from "./HeroWall";

const ease = [0.16, 1, 0.3, 1] as const;

function useRotatingIndex(length: number, every: number) {
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setI((n) => (n + 1) % length), every);
    return () => clearInterval(t);
  }, [length, every, reduce]);
  return i;
}

/** Types, holds, and erases each example request in turn. */
function useTypewriter(lines: string[], active: boolean) {
  const reduce = useReducedMotion();
  const [text, setText] = useState("");
  useEffect(() => {
    if (!active || reduce) return;
    let line = 0;
    let pos = 0;
    let deleting = false;
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      const full = lines[line];
      if (!deleting) {
        pos++;
        setText(full.slice(0, pos));
        if (pos === full.length) {
          deleting = true;
          timer = setTimeout(tick, 1700);
          return;
        }
        timer = setTimeout(tick, 42 + Math.random() * 40);
      } else {
        pos--;
        setText(full.slice(0, pos));
        if (pos === 0) {
          deleting = false;
          line = (line + 1) % lines.length;
          timer = setTimeout(tick, 350);
          return;
        }
        timer = setTimeout(tick, 20);
      }
    };
    timer = setTimeout(tick, 1200);
    return () => clearTimeout(timer);
  }, [lines, active, reduce]);
  return reduce ? lines[0] : text;
}

const headline = ["I", "build"];

export function Hero() {
  const wordIndex = useRotatingIndex(heroWords.length, 2600);
  const [value, setValue] = useState("");
  const [focused, setFocused] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const typed = useTypewriter(examplePrompts, value === "" && !focused);

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = value.trim()
      ? value.trim().toLowerCase().startsWith("hi")
        ? value.trim()
        : `Hi Omar, I need: ${value.trim()}`
      : "Hi Omar, I'd like to talk about a project.";
    window.open(whatsappLink(msg), "_blank", "noopener,noreferrer");
  };

  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden px-5 pt-36 pb-24 sm:px-8 sm:pt-44 sm:pb-32">
      <HeroWall />
      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center text-center">

        <h1
          id="hero-title"
          className="font-serif text-[clamp(2.75rem,7.2vw,5.6rem)] leading-[1.02] font-normal"
        >
          <span className="sr-only">
            I build {heroWords.join(", ")} for your business.
          </span>
          <span aria-hidden="true" className="block">
            {headline.map((w, i) => (
              <motion.span
                key={w}
                className="mr-[0.22em] inline-block"
                initial={{ opacity: 0, y: 28, filter: "blur(10px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 0.9, ease, delay: 0.1 + i * 0.08 }}
              >
                {w}
              </motion.span>
            ))}
          </span>
          <span aria-hidden="true" className="relative block h-[1.08em] overflow-hidden">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={heroWords[wordIndex]}
                className="absolute inset-x-0 block"
                initial={{ y: "100%", opacity: 0, filter: "blur(8px)" }}
                animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
                exit={{ y: "-100%", opacity: 0, filter: "blur(8px)" }}
                transition={{ duration: 0.7, ease }}
              >
                {heroWords[wordIndex]}
              </motion.span>
            </AnimatePresence>
          </span>
          <span aria-hidden="true" className="block">
            {["for", "your", "business."].map((w, i) => (
              <motion.span
                key={w}
                className="mr-[0.22em] inline-block last:mr-0"
                initial={{ opacity: 0, y: 28, filter: "blur(10px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 0.9, ease, delay: 0.3 + i * 0.08 }}
              >
                {w}
              </motion.span>
            ))}
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease, delay: 0.55 }}
          className="mt-7 max-w-[54ch] text-[1.08rem] leading-relaxed text-muted sm:text-[1.15rem]"
        >
          I&rsquo;m {profile.firstName}, a software developer. Tell me what your business
          needs and I&rsquo;ll build it, from the database to the screen your customers tap.
        </motion.p>

        <motion.form
          onSubmit={send}
          initial={{ opacity: 0, y: 20, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, ease, delay: 0.7 }}
          className={`mt-10 flex w-full max-w-2xl items-center gap-2 rounded-full border bg-panel-2 py-2 pr-2 pl-6 transition-[border-color,box-shadow] duration-300 ${
            focused
              ? "border-accent/60 shadow-[0_0_0_5px_color-mix(in_srgb,var(--color-accent)_14%,transparent)]"
              : "border-line"
          }`}
        >
          <label htmlFor="project" className="sr-only">
            Describe the project you need
          </label>
          <div className="relative min-w-0 flex-1">
            <input
              ref={inputRef}
              id="project"
              name="project"
              autoComplete="off"
              dir="auto"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              className="w-full bg-transparent py-2.5 text-start text-[1.02rem] text-paper placeholder-transparent outline-none"
              placeholder="Describe the project you need"
            />
            {value === "" && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 flex items-center overflow-hidden whitespace-nowrap text-[1.02rem] text-faint"
              >
                {focused ? "Describe the project you need" : typed}
                {!focused && <span className="caret ml-px inline-block h-[1.15em] w-px bg-muted" />}
              </span>
            )}
          </div>
          <button
            type="submit"
            aria-label="Send on WhatsApp"
            className="group grid size-11 shrink-0 cursor-pointer place-items-center rounded-full bg-accent text-on-accent transition-transform duration-300 ease-[var(--ease-out-expo)] hover:scale-[1.07] active:scale-95"
          >
            <ArrowUp className="size-5 transition-transform duration-300 ease-[var(--ease-out-expo)] group-hover:-translate-y-0.5" />
          </button>
        </motion.form>

        <ul className="mt-6 grid w-full max-w-2xl grid-cols-1 gap-x-6 gap-y-2.5 text-left sm:grid-cols-2">
          {quickPicks.map((q, i) => (
            <motion.li
              key={q.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease, delay: 0.85 + i * 0.05 }}
            >
              <button
                type="button"
                onClick={() => {
                  setValue(q.text);
                  inputRef.current?.focus();
                }}
                className="group flex cursor-pointer items-center gap-2 text-[0.95rem] text-faint transition-colors duration-200 hover:text-paper"
              >
                <ReturnArrow className="size-4 shrink-0 transition-transform duration-300 ease-[var(--ease-out-expo)] group-hover:translate-x-0.5" />
                {q.label}
              </button>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
