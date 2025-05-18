import React from "react";
import NavbarPage from "@/components/Common/Navbar";
import TechSection from "@/components/ui/TechSection";
import TechCard from "@/components/Common/TechCard";
import WhatWeOffer from "@/components/ui/WhatWeOffer";
import Footer from "@/components/Common/Footer";
import GetStarted from "@/components/marketing/GetStarted";
import InterestedLearning from "@/components/marketing/InterestedLearning";

const page = () => {
  return (
    <div>
      <NavbarPage />
      <TechSection />
      <TechCard />
      <WhatWeOffer />
      <InterestedLearning />
      <GetStarted />
      <Footer />
    </div>
  );
};

export default page;
