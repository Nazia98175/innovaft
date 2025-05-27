"use client";
import Footer from "@/components/Common/Footer";
import NavbarPage from "@/components/common/Navbar";
import EnrollWhatWeOffer from "@/components/enroll/EnrollWhatWeOffer";
import Hero from "@/components/enroll/Hero";
import StatsSection from "@/components/enroll/StatsSection";
import TestimonialsSection from "@/components/enroll/TestimonialsSection";
import WhyInnovaft from "@/components/enroll/WhyInnovaft";
import GetStarted from "@/components/marketing/GetStarted";
import FindUsSection from "@/components/marketing/FindUs";
import FAQSection from "@/components/marketing/FAQSection";
import SkillsSection from "@/components/enroll/SkillsSection";

const HeroPage = () => {
  return (
    <>
      <div className="bg-[#F2F4FF] min-h-screen">
        <NavbarPage />
        <Hero />
        <StatsSection />
      </div>
      <EnrollWhatWeOffer />
      <WhyInnovaft />
      <TestimonialsSection />
      <SkillsSection />
      <FAQSection />
      <FindUsSection />
      <GetStarted />
      <Footer />
    </>
  );
};

export default HeroPage;
