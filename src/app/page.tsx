import { SiteHeader } from "@/components/SiteHeader";
import { ScrollProgressBar } from "@/components/ScrollProgressBar";
import { Scene3DBackground } from "@/components/Scene3DBackground";
import { MotionProvider } from "@/components/MotionContext";
import { HeroSection } from "@/components/HeroSection";
import { ProfileSection } from "@/components/ProfileSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { SkillsSection } from "@/components/SkillsSection";
import { CredentialsSection } from "@/components/CredentialsSection";
import { ContactSection } from "@/components/ContactSection";
import { SiteFooter } from "@/components/SiteFooter";

export default function HomePage() {
  return (
    <MotionProvider>
      <Scene3DBackground />
      <ScrollProgressBar />
      <div className="relative z-10">
        <SiteHeader />
        <main id="main-content">
          <HeroSection />
          <ProfileSection />
          <ProjectsSection />
          <SkillsSection />
          <CredentialsSection />
          <ContactSection />
        </main>
        <SiteFooter />
      </div>
    </MotionProvider>
  );
}
