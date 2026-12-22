"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { profile, whatsappLink } from "@/data/profile";
import { useI18n } from "@/i18n/I18n";
import { ArrowUpRight, Mail, Phone, Pin } from "./Icons";
import { ToolBoard } from "./ToolBoard";

const ease = [0.16, 1, 0.3, 1] as const;

// mailto: does nothing on computers with no mail app, so open Gmail's compose window instead.
const emailLink = (subject: string) =>
  `https://mail.google.com/mail/?view=cm&fs=1&to=${profile.email}&su=${encodeURIComponent(subject)}`;

function CopyEmail() {
  const { t } = useI18n();
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(profile.email);
          setCopied(true);
          setTimeout(() => setCopied(false), 1800);
        } catch {}
      }}
      className="cursor-pointer rounded-full border border-line px-2.5 py-0.5 text-[0.8rem] text-faint transition-colors hover:border-line-strong hover:text-paper"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={copied ? "done" : "copy"}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.15 }}
          className="block"
        >
          {copied ? t.contact.copied : t.contact.copy}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}

function SerifHeading({ id, children, className = "" }: { id: string; children: React.ReactNode; className?: string }) {
  return (
    <motion.h2
      id={id}
      initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.8, ease }}
      className={`font-serif text-[clamp(2.2rem,4.6vw,3.6rem)] leading-[1.05] ${className}`}
    >
      {children}
    </motion.h2>
  );
}

/** A big rounded panel that opens up from a slightly inset clip as it scrolls in. */
function Panel({ children, className = "", id, labelledBy }: { children: React.ReactNode; className?: string; id?: string; labelledBy?: string }) {
  return (
    <motion.section
      id={id}
      aria-labelledby={labelledBy}
      initial={{ clipPath: "inset(6% 4% 6% 4% round 48px)", opacity: 0.4 }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0% round 32px)", opacity: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 1, ease }}
      className={`rounded-[32px] bg-panel ${className}`}
    >
      {children}
    </motion.section>
  );
}

export function Skills() {
  const { t } = useI18n();
  return (
    <section id="tools" aria-labelledby="skills-title" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SerifHeading id="skills-title" className="text-center">
          {t.tools.title}
        </SerifHeading>
        <p className="mt-3 text-center text-faint">{t.tools.hint}</p>
      </div>
      <div className="mx-auto mt-10 max-w-7xl px-5 sm:px-8">
        <ToolBoard />
      </div>
    </section>
  );
}

export function About() {
  const { t } = useI18n();
  return (
    <section id="about" aria-labelledby="about-title" className="mx-auto max-w-7xl px-5 pb-28 sm:px-8 sm:pb-36">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-20">
        <SerifHeading id="about-title" className="!text-[clamp(2rem,4vw,3.2rem)] !leading-[1.12]">
          {t.about.title}
        </SerifHeading>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8, ease, delay: 0.1 }}
          className="space-y-5 text-[1.06rem] leading-relaxed text-muted lg:pt-3"
        >
          <p>{t.about.p1(t.person.firstName, t.person.location)}</p>
          <p>{t.about.p2}</p>
          <p className="text-faint">{t.about.p3}</p>
        </motion.div>
      </div>
    </section>
  );
}

function ChatDemo() {
  const { t, rtl } = useI18n();
  const chat = t.contact.chat;
  return (
    <div className="rounded-[24px] border border-line bg-panel-2 p-5 sm:p-6" aria-label={t.contact.chatLabel}>
      <div className="flex items-center gap-3 border-b border-line pb-4">
        <span className="grid size-9 place-items-center rounded-full border-2 border-paper font-serif">O</span>
        <div>
          <p className="text-[0.95rem] font-medium">{t.person.firstName}</p>
          <p className="flex items-center gap-1.5 text-[0.8rem] text-faint">
            <span className="size-1.5 rounded-full bg-live" /> {t.contact.chatTitle}
          </p>
        </div>
      </div>
      <ul className="mt-5 flex flex-col gap-2.5">
        {chat.map((m, i) => (
          <motion.li
            key={i}
            initial={{ opacity: 0, y: 14, scale: 0.94 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.8 }}
            transition={{ duration: 0.5, ease, delay: 0.3 + i * 0.55 }}
            className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-[0.95rem] leading-snug ${
              m.from === "client"
                ? "self-start rounded-es-md bg-panel-3 text-paper"
                : "self-end rounded-ee-md bg-paper text-ink"
            }`}
            style={{ transformOrigin: (m.from === "client") !== rtl ? "bottom left" : "bottom right" }}
          >
            {m.text}
          </motion.li>
        ))}
        <motion.li
          aria-hidden="true"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 2.7 }}
          className="flex gap-1 self-start rounded-2xl rounded-es-md bg-panel-3 px-4 py-3.5"
        >
          {[0, 1, 2].map((d) => (
            <motion.span
              key={d}
              className="size-1.5 rounded-full bg-muted"
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 0.9, repeat: Infinity, delay: d * 0.15 }}
            />
          ))}
        </motion.li>
      </ul>
    </div>
  );
}

export function Contact() {
  const { t } = useI18n();
  const emailHref = emailLink(t.contact.emailSubject);
  return (
    <div className="mx-auto max-w-7xl px-3 pb-6 sm:px-8 sm:pb-10">
      <Panel id="contact" labelledBy="contact-title" className="scene-orange px-6 py-14 sm:px-12 sm:py-20 lg:px-16">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-16">
          <div>
            <SerifHeading id="contact-title" className="!text-[clamp(2.5rem,5.4vw,4.4rem)]">
              {t.contact.title}
            </SerifHeading>
            <p className="mt-5 max-w-[42ch] text-[1.08rem] text-muted">
              {t.contact.text}
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href={whatsappLink(t.wa.generic)}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-medium text-on-accent no-underline transition-transform duration-300 ease-[var(--ease-out-expo)] hover:scale-[1.04] active:scale-[0.97]"
              >
                {t.contact.whatsapp}
                <ArrowUpRight className="size-4 transition-transform duration-300 ease-[var(--ease-out-expo)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a
                href={emailHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-line-strong px-6 py-3 text-paper no-underline transition-colors duration-200 hover:bg-paper/[0.06]"
              >
                <Mail className="size-4" />
                {t.contact.email}
              </a>
            </div>
            <ul className="mt-10 space-y-3 text-muted">
              <li className="flex items-center gap-3">
                <Mail className="size-[18px] text-faint" />
                <a href={emailHref} target="_blank" rel="noopener noreferrer" dir="ltr" className="hover:text-paper">
                  {profile.email}
                </a>
                <CopyEmail />
              </li>
              <li className="flex items-center gap-3">
                <Phone className="size-[18px] text-faint" />
                <a href={profile.phoneHref} dir="ltr" className="tabular-nums hover:text-paper">
                  {profile.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Pin className="size-[18px] text-faint" />
                {t.person.location}
              </li>
            </ul>
          </div>
          <ChatDemo />
        </div>
      </Panel>
    </div>
  );
}

export function Footer() {
  const { t } = useI18n();
  const social = [
    { href: profile.linkedin, label: "LinkedIn" },
    { href: profile.github, label: "GitHub" },
  ].filter((s) => s.href);

  return (
    <footer className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-10 text-[0.92rem] text-faint sm:px-8">
      <p>
        {t.person.name}, {t.person.role}
      </p>
      <ul className="flex items-center gap-6">
        {social.map((s) => (
          <li key={s.label}>
            <a href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-paper">
              {s.label}
            </a>
          </li>
        ))}
        <li>
          <a href="#top" className="hover:text-paper">
            {t.nav.backToTop}
          </a>
        </li>
      </ul>
    </footer>
  );
}
