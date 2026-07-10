import HeroSection from "@/components/HeroSection";
import InducteeGallery from "@/components/InducteeGallery";
import GoatAwardsSection from "@/components/GoatAwardsSection";
import AboutSection from "@/components/AboutSection";
import Footer from "@/components/Footer";
import SponsorsSection from "@/components/SponsorsSection";

export default function Home() {
  return (
    <main className="bg-[#121212]">
      <HeroSection />
      <AboutSection />
      <InducteeGallery />
      <GoatAwardsSection />
      <SponsorsSection />
      <Footer />
    </main>
  );
}


