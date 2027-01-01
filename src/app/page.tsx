import { PageLoader } from "@/components/ui/PageLoader";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { Navigation } from "@/components/ui/Navigation";
import { ChapterRail } from "@/components/ui/ChapterRail";
import { HeroSection } from "@/components/sections/HeroSection";
import { ReleaseSection } from "@/components/sections/ReleaseSection";
import { ConnectSection } from "@/components/sections/ConnectSection";
import { Footer } from "@/components/sections/Footer";

export default function HomePage() {
  return (
    <>
      <PageLoader />
      <ScrollProgress />
      <Navigation />
      <ChapterRail />
      <main id="main-content">
        <HeroSection />
        <ReleaseSection />
        <ConnectSection />
      </main>
      <Footer />
    </>
  );
}
