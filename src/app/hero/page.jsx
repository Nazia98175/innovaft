"use client";
import NavbarPage from "@/components/common/Navbar";
import EnrollWhatWeOffer from "@/components/enroll/EnrollWhatWeOffer";
import Hero from "@/components/enroll/Hero";
import StatsSection from "@/components/enroll/StatsSection";
import TestimonialsSection from "@/components/enroll/TestimonialsSection";
import WhyInnovaft from "@/components/enroll/WhyInnovaft";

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
    </>
  );
};

export default HeroPage;
