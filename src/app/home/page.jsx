"use client";
import React from "react";
import NavbarPage from "@/components/common/Navbar";
import TechSection from "@/components/marketing/TechSection";
import TechCard from "@/components/marketing/TechCard";
import WhatWeOffer from "@/components/marketing/WhatWeOffer";
import GetStarted from "@/components/marketing/GetStarted";
import InterestedLearning from "@/components/marketing/InterestedLearning";
import Feedback from "@/components/marketing/Feedback";
import ProjectCarousel from "@/components/ui/ProjectCarousel";
import FAQSection from "@/components/marketing/FAQSection";
import Footer from "@/components/Common/Footer";

const HomePage = () => {
  return (
    <>
      <NavbarPage />
      <TechSection />
      {/* <TechCard /> */}
      {/* <WhatWeOffer /> */}
      <Feedback />
      <ProjectCarousel />
      <InterestedLearning />
      <FAQSection />
      <GetStarted />
      <Footer />
    </>
  );
};

export default HomePage;
