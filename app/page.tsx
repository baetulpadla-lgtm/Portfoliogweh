import { WrappedCanvas } from "@/components/wrapped/WrappedCanvas";
import { Navbar } from "@/components/sections/Navbar";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { CreativeShowcaseSection } from "@/components/sections/CreativeShowcaseSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <WrappedCanvas>
      <Navbar />
      <main>
        <HeroSection />
        <ProjectsSection />
        <CreativeShowcaseSection />
        <ExperienceSection />
        <ContactSection />
      </main>
      <Footer />
    </WrappedCanvas>
  );
}
