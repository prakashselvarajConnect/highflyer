import AboutSection from "@/components/AboutSection";
import BeforeAfterSection from "@/components/BeforeAfterSection";
import BrandsMarquee from "@/components/BrandsMarquee";
import ContactSection from "@/components/ContactSection";
import CTASection from "@/components/CTASection";
import FAQSection from "@/components/FAQSection";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import IndustriesCarousel from "@/components/IndustriesCarousel";
import KeywordMarquee from "@/components/KeywordMarquee";
import Navbar from "@/components/Navbar";
import NeonDivider from "@/components/ui/NeonDivider";
import PricingEstimator from "@/components/PricingEstimator";
import ProjectsSection from "@/components/ProjectsSection";
import ServiceAreas from "@/components/ServiceAreas";
import ServicesSection from "@/components/ServicesSection";
import Statistics from "@/components/Statistics";
import Testimonials from "@/components/Testimonials";
import WhyHighflyer from "@/components/WhyHighflyer";
import WorkProcess from "@/components/WorkProcess";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <Statistics />
        <BrandsMarquee />
        <AboutSection />
        <KeywordMarquee />
        <ServicesSection />
        <IndustriesCarousel />
        <BeforeAfterSection />
        <NeonDivider />
        <ProjectsSection />
        <NeonDivider />
        <WorkProcess />
        <NeonDivider />
        <WhyHighflyer />
        <NeonDivider />
        <Testimonials />
        <NeonDivider />
        <ServiceAreas />
        <NeonDivider />
        <PricingEstimator />
        <NeonDivider />
        <CTASection />
        <NeonDivider />
        <FAQSection />
        <ContactSection />
      </main>
      <NeonDivider />
      <Footer />
    </>
  );
}
