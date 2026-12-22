import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Work } from "@/components/Work";
import { Styles } from "@/components/Styles";
import { About, Contact, Footer, Skills } from "@/components/Sections";
import { Providers } from "@/components/Providers";
import { LangProvider } from "@/i18n/I18n";
import type { Lang } from "@/i18n/dict";

export function Site({ lang }: { lang: Lang }) {
  return (
    <LangProvider lang={lang}>
      <Providers>
        <Header />
        <main>
          <Hero />
          <Work />
          <Styles />
          <Skills />
          <About />
          <Contact />
        </main>
        <Footer />
      </Providers>
    </LangProvider>
  );
}
