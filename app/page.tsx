
import { ContactSection } from "@/shared/ui/ContactSection";
import { FeaturesSection } from "@/shared/ui/FeaturesSection";
import { Footer } from "@/shared/ui/Footer";
import { HeroSection } from "@/shared/ui/HeroSection";
import { ServicesSection } from "@/shared/ui/ServicesSection";
import Image from "next/image";

export default function Home() {
  return (
    <>
      <HeroSection />
      <FeaturesSection />
      <ServicesSection />
      <ContactSection />
      <Footer />
    </>
  );
}
