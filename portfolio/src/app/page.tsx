import Loader from "@/components/ui/Loader";
import Nav from "@/components/layout/Nav";
import HeroSection from "@/components/sections/HeroSection";
import StorySection from "@/components/sections/StorySection";
import StorybookSection from "@/components/sections/StorybookSection";
import { AutomationSection, ServicesSection } from "@/components/sections/ServicesSection";
import { ProcessSection, TestimonialsSection } from "@/components/sections/ProofSection";
import { FinalCTASection, Footer } from "@/components/sections/CTASection";

export default function Home() {
  return (
    <>
      <Loader />
      <Nav />
      <main>
        <HeroSection />
        <StorySection />
        <StorybookSection />
        <AutomationSection />
        <ServicesSection />
        <ProcessSection />
        <TestimonialsSection />
        <FinalCTASection />
      </main>
      <Footer />
    </>
  );
}
