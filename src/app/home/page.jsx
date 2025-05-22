'use client'
import React from "react";
import NavbarPage from "@/components/common/Navbar";
import TechSection from "@/components/marketing/TechSection";
import TechCard from "@/components/marketing/TechCard";
import WhatWeOffer from "@/components/marketing/WhatWeOffer";
import Footer from "@/components/Common/Footer";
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
