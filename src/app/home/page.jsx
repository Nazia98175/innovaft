import React from "react";
import NavbarPage from "@/components/common/Navbar";
import TechSection from "@/components/ui/TechSection";
import TechCard from "@/components/common/TechCard";
import WhatWeOffer from "@/components/ui/WhatWeOffer";
import GetStarted from "@/components/marketing/GetStarted";
import InterestedLearning from "@/components/marketing/InterestedLearning";
import Footer from "@/components/Common/Footer";
import Feedback from "@/components/ui/Feedback";
import ProjectCarousel from "@/components/ui/ProjectCarousel";
import FAQSection from "@/components/ui/FAQSection";

const HomePage = () => {
  return (
    <>
      <NavbarPage />
      <TechSection />
      <TechCard />
      <WhatWeOffer />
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
