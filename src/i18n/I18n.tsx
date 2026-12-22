"use client";

import { createContext, useContext } from "react";
import { type Dict, type Lang, dictionaries } from "./dict";

type Value = { lang: Lang; t: Dict; rtl: boolean };

const Ctx = createContext<Value>({ lang: "en", t: dictionaries.en, rtl: false });

export function LangProvider({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  const t = dictionaries[lang];
  return <Ctx.Provider value={{ lang, t, rtl: t.dir === "rtl" }}>{children}</Ctx.Provider>;
}

export const useI18n = () => useContext(Ctx);
