import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import DoctorIntroSection from "@/components/DoctorIntroSection";
import ServicesSection from "@/components/ServicesSection";
import LocationsSection from "@/components/LocationsSection";
import CTASection from "@/components/CTASection";
import ReviewsSection from "@/components/ReviewsSection";
import FacebookSection from "@/components/FacebookSection";
import Footer from "@/components/Footer";
import EmergencyCallButton from "@/components/EmergencyCallButton";

const Index = () => {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <DoctorIntroSection />
      <ServicesSection />
      <LocationsSection />
      <ReviewsSection />
      <CTASection />
      <FacebookSection />
      <Footer />
      <EmergencyCallButton />
    </main>
  );
};

export default Index;
