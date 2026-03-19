import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { StatsSection } from "@/components/StatsSection";
import { FounderSection } from "@/components/FounderSection";
import { MusicFocusSection } from "@/components/MusicFocusSection";
import { ServicesSection } from "@/components/ServicesSection";
import { ShowcaseSection } from "@/components/ShowcaseSection";
import { Footer } from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import PageTransition from "@/components/PageTransition";

const Index = () => {
  return (
    <PageTransition>
      <div className="min-h-screen bg-background overflow-x-hidden">
        <Navbar />
        <HeroSection />
        <AboutSection />
        <StatsSection />
        <FounderSection />
        <MusicFocusSection />
        <ServicesSection />
        <ShowcaseSection />
        <Footer />
        <BackToTop />
      </div>
    </PageTransition>
  );
};

export default Index;
