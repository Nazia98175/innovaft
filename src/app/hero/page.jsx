"use client";
import NavbarPage from "@/components/common/Navbar";
import Hero from "@/components/enroll/Hero";
import StatsSection from "@/components/enroll/StatsSection";

const HeroPage = () => {
  return (
    <>
      <div className="bg-[#F2F4FF] min-h-screen">
        <NavbarPage />
        <Hero />
        <StatsSection />
      </div>
    </>
  );
};

export default HeroPage;
