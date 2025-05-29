"use client";
import NavbarPage from "@/components/common/Navbar";
import FindUsSection from "@/components/marketing/FindUs";
import GetStarted from "@/components/marketing/GetStarted";
import InterestedLearning from "@/components/marketing/InterestedLearning";
import TechSection from "@/components/marketing/TechSection";
import WhatWeOffer from "@/components/marketing/WhatWeOffer";
import TechCard from "@/components/marketing/TechCard";
import WhyChooseUs from "@/components/marketing/WhyChooseUs";
import FAQSection from "@/components/marketing/FAQSection";
import Feedback from "@/components/marketing/Feedback";
import ProjectCarousel from "@/components/marketing/ProjectCarousel";
import Footer from "@/components/common/Footer";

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
      <WhyChooseUs />
      <FindUsSection />
      <GetStarted />
      <Footer />
    </>
  );
};

export default HomePage;
