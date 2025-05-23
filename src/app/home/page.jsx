"use client";
import React from "react";
import NavbarPage from "@/components/common/Navbar";
import TechSection from "@/components/marketing/TechSection";
import TechCard from "@/components/marketing/TechCard";
import WhatWeOffer from "@/components/marketing/WhatWeOffer";
import Footer from "@/components/Common/Footer";
import GetStarted from "@/components/marketing/GetStarted";
import InterestedLearning from "@/components/marketing/InterestedLearning";
import Feedback from "@/components/ui/Feedback";
import ProjectCarousel from "@/components/ui/ProjectCarousel";
import FAQSection from "@/components/ui/FAQSection";
import WhyChooseUs from "@/components/marketing/WhyWEChooseUs";
import FindUsSection from "@/components/marketing/FindUs";

const HomePage = () => {
  return (
    <>
      <NavbarPage />
      <TechSection />
      {/* <TechCard /> */}
      <WhatWeOffer />
      <Feedback />
      <ProjectCarousel />
      <InterestedLearning />
      <FAQSection />
      {/* <WhyChooseUs /> */}
      <FindUsSection />
      <GetStarted />
      <Footer />
    </>
  );
};

export default HomePage;
