import { AnimatedBackground } from '@/components/AnimatedBackground';
import { Navigation } from '@/components/Navigation';
import { HeroSection } from '@/components/sections/HeroSection';
import { AboutSection } from '@/components/sections/AboutSection';
import { SkillsSection } from '@/components/sections/SkillsSection';
import { ProjectsSection } from '@/components/sections/ProjectsSection';
import { CertificateSection } from '@/components/sections/CertificateSection';
import { HallOfFameSection } from "@/components/sections/HallOfFameSection";
import { ContactSection } from '@/components/sections/ContactSection';
import { Footer } from '@/components/Footer';

export default function Home() {
  return (
    <div className="w-full min-h-screen overflow-x-hidden overflow-y-auto scroll-smooth relative">
      <AnimatedBackground />
      <Navigation />

      <main className="w-full relative z-10">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <CertificateSection />
        <HallOfFameSection /> 
        <ContactSection />
        <Footer />
      </main>
    </div>
  );
}


