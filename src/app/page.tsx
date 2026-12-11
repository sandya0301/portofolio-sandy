import { LoadingScreen } from "@/components/ui/LoadingScreen";
import { HeroSection } from "@/components/sections/HeroSection";
import { MarqueeRibbon } from "@/components/sections/MarqueeRibbon";
import { AboutSection } from "@/components/sections/AboutSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { HighlightsSection } from "@/components/sections/HighlightsSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { Footer } from "@/components/layout/Footer";

export default function HomePage() {
  return (
    <>
      <LoadingScreen />
      <HeroSection />
      <MarqueeRibbon />
      <AboutSection />
      <ProjectsSection />
      <SkillsSection />
      <HighlightsSection />
      <ContactSection />
      <Footer backToTopHref="#top" />
    </>
  );
}
