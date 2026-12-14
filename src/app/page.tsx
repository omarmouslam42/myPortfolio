import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Work } from "@/components/Work";
import { Styles } from "@/components/Styles";
import { About, Contact, Footer, Skills } from "@/components/Sections";
import { Providers } from "@/components/Providers";

export default function Home() {
  return (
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
  );
}
