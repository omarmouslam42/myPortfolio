import { Geist, IBM_Plex_Sans_Arabic, Noto_Naskh_Arabic, Source_Serif_4 } from "next/font/google";

export const sans = Geist({ subsets: ["latin"], variable: "--font-sans-face" });

export const serif = Source_Serif_4({ subsets: ["latin"], axes: ["opsz"], variable: "--font-serif-face" });

// Arabic faces sit behind the Latin ones, so English words inside Arabic text keep the site's look.
export const arabicSans = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-ar-sans",
});

export const arabicSerif = Noto_Naskh_Arabic({ subsets: ["arabic"], variable: "--font-ar-serif" });

// The Arabic page needs the Latin faces without their size-matched fallback: that fallback
// claims every character, so Arabic letters would stop there and never reach the Arabic fonts.
export const sansAr = Geist({ subsets: ["latin"], variable: "--font-sans-face", adjustFontFallback: false });

export const serifAr = Source_Serif_4({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-serif-face",
  adjustFontFallback: false,
});
