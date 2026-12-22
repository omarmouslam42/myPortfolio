import type { Viewport } from "next";
import { type Lang, dictionaries } from "@/i18n/dict";
import { arabicSans, arabicSerif, sans, sansAr, serif, serifAr } from "./fonts";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#101216" },
    { media: "(prefers-color-scheme: light)", color: "#f6f7f9" },
  ],
};

export const metaFor = (lang: Lang) => ({
  title: dictionaries[lang].meta.title,
  description: dictionaries[lang].meta.description,
});

// Runs before the first paint so the page never flashes the wrong theme.
const themeScript = `try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: light)").matches?"light":"dark";document.documentElement.dataset.theme=t}catch(e){}`;

export function RootHtml({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  const fonts =
    lang === "ar"
      ? [sansAr.variable, serifAr.variable, arabicSans.variable, arabicSerif.variable]
      : [sans.variable, serif.variable];
  return (
    <html lang={lang} dir={dictionaries[lang].dir} className={`${fonts.join(" ")} antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
