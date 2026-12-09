import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import FeaturesSection from "@/components/FeaturesSection";
import WhyChooseSection from "@/components/WhyChooseSection";
import CTASection from "@/components/CTASection";
import WhatsAppCTA from "@/components/WhatsAppCTA";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-slate-50/70">
      <Header />
      <HeroSection />
      <FeaturesSection />
      <WhyChooseSection />
      <WhatsAppCTA />
      <CTASection />
      <Footer />
    </div>
  );
};

export default Index;
