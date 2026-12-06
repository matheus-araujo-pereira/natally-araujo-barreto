import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { PillarsSection } from "@/components/PillarsSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { CredentialsSection } from "@/components/CredentialsSection";
import { RecommendationsSection } from "@/components/RecommendationsSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-ivory text-espresso">
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-marsala focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-white"
      >
        Ir para o conteúdo principal
      </a>

      <Navbar />

      <main id="conteudo-principal" className="flex-1">
        <HeroSection />
        <AboutSection />
        <PillarsSection />
        <ExperienceSection />
        <CredentialsSection />
        <RecommendationsSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
