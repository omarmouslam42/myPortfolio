"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { whatsappLink } from "@/data/profile";
import { useI18n } from "@/i18n/I18n";
import { Moon, Sun } from "./Icons";

const hrefs = ["#work", "#styles", "#tools", "#about", "#contact"] as const;

function ThemeToggle() {
  const { t } = useI18n();
  const toggle = () => {
    const root = document.documentElement;
    const next = root.dataset.theme === "light" ? "dark" : "light";
    const apply = () => {
      root.dataset.theme = next;
      try {
        localStorage.setItem("theme", next);
      } catch {}
    };
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!document.startViewTransition || reduce) return apply();
    root.dataset.sweep = next === "light" ? "up" : "down";
    document.startViewTransition(apply);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={t.nav.theme}
      className="group grid size-10 cursor-pointer place-items-center rounded-full text-muted transition-colors hover:bg-paper/[0.07] hover:text-paper"
    >
      <Sun className="size-[19px] transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:rotate-45 light:hidden" />
      <Moon className="hidden size-[18px] transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:-rotate-12 light:block" />
    </button>
  );
}

function LangSwitch() {
  const { lang, t } = useI18n();
  const other = t.nav.switchTo;
  return (
    <Link
      href={lang === "en" ? "/ar" : "/"}
      hrefLang={lang === "en" ? "ar" : "en"}
      lang={lang === "en" ? "ar" : "en"}
      aria-label={other.aria}
      onClick={() => {
        document.cookie = `lang=${lang === "en" ? "ar" : "en"}; path=/; max-age=31536000; samesite=lax`;
      }}
      className="grid h-10 min-w-10 place-items-center rounded-full px-2.5 text-[0.9rem] font-medium text-muted no-underline transition-colors hover:bg-paper/[0.07] hover:text-paper"
    >
      {other.label}
    </Link>
  );
}

export function Header() {
  const { t } = useI18n();
  const links = hrefs.map((href) => ({ href, label: t.nav.links[href.slice(1) as keyof typeof t.nav.links] }));
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const [current, setCurrent] = useState<string | null>(null);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 12);
    setHidden(y > prev && y > 420);
  });

  // Mark the link of the section in view.
  useEffect(() => {
    const sections = hrefs
      .map((h) => document.querySelector<HTMLElement>(h))
      .filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setCurrent(`#${e.target.id}`);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  const pill = hovered ?? current;

  return (
    <motion.header
      initial={{ y: -90, opacity: 0 }}
      animate={{ y: hidden ? -100 : 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="pointer-events-none fixed inset-x-0 top-3 z-50 flex justify-center px-3 sm:top-5"
    >
      <motion.nav
        aria-label={t.nav.label}
        layout
        className={`pointer-events-auto flex items-center gap-1 rounded-full border p-1.5 backdrop-blur-xl transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled
            ? "border-line-strong bg-panel/80 shadow-[0_16px_40px_-20px_rgb(0_0_0/0.55)]"
            : "border-line bg-panel/50"
        }`}
      >
        <a
          href="#top"
          aria-label={`${t.person.name}, ${t.nav.backToTop}`}
          className="group grid size-10 place-items-center rounded-full bg-[#101216] no-underline transition-transform duration-500 ease-[var(--ease-out-expo)] hover:rotate-[-40deg]"
        >
          <svg viewBox="0 0 64 64" className="size-full" aria-hidden="true">
            <circle
              cx="32"
              cy="32"
              r="15"
              fill="none"
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray="78 16.2"
              transform="rotate(-14 32 32)"
              className="stroke-[#ff6a2b] light:stroke-[#f6f4ee]"
            />
            <circle cx="43.5" cy="20.5" r="3.2" className="fill-[#f6f4ee]" />
          </svg>
        </a>

        <ul className="hidden items-center px-1 md:flex" onMouseLeave={() => setHovered(null)}>
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onMouseEnter={() => setHovered(l.href)}
                aria-current={current === l.href ? "location" : undefined}
                className={`relative block rounded-full px-4 py-2 text-[0.94rem] no-underline transition-colors duration-200 ${
                  pill === l.href ? "text-paper" : "text-muted"
                }`}
              >
                {pill === l.href && (
                  <motion.span
                    layoutId="nav-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-full bg-paper/[0.08]"
                  />
                )}
                <span className="relative">{l.label}</span>
              </a>
            </li>
          ))}
        </ul>

        <span className="mx-1 hidden h-5 w-px bg-line-strong md:block" aria-hidden="true" />
        <ThemeToggle />
        <LangSwitch />
        <a
          href={whatsappLink(t.wa.generic)}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full bg-accent px-5 py-2.5 text-[0.94rem] font-medium text-on-accent no-underline transition-transform duration-300 ease-[var(--ease-out-expo)] hover:scale-[1.04] active:scale-[0.97]"
        >
          {t.nav.hire}
        </a>
      </motion.nav>
    </motion.header>
  );
}
