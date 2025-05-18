import React from "react";
import NavbarPage from "@/components/common/Navbar";
import TechSection from "@/components/ui/TechSection";
import TechCard from "@/components/common/TechCard";
import WhatWeOffer from "@/components/ui/WhatWeOffer";
import Footer from "@/components/common/Footer";
import GetStarted from "@/components/marketing/GetStarted";
import InterestedLearning from "@/components/marketing/InterestedLearning";

const HomePage = () => {
  return (
    <>
      <NavbarPage />
      <TechSection />
      <TechCard />
      <WhatWeOffer />
      <InterestedLearning />
      <GetStarted />
      <Footer />
    </>
  );
};

export default HomePage;
