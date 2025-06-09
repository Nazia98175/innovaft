"use client";
import Navbar from "@/components/common/Navbar";
import FindUs from "@/components/marketing/FindUs";
import GetStarted from "@/components/marketing/GetStarted";
import InterestedLearning from "@/components/marketing/InterestedLearning";
import WhatWeOffer from "@/components/marketing/WhatWeOffer";
import TechCard from "@/components/marketing/TechCard";
import WhyChooseUs from "@/components/marketing/WhyChooseUs";
import FAQSection from "@/components/marketing/FAQSection";
import Feedback from "@/components/marketing/Feedback";
import ProjectCarousel from "@/components/marketing/ProjectCarousel";
import Footer from "@/components/common/Footer";
import TechSection from "@/components/marketing/TechSection";
import ProjectsCarousel from "@/components/common/ProjectsCarousel";

const HomePage = () => {
  return (
    <>
      <Navbar />
      <TechSection />
      <ProjectsCarousel />
      {/* <TechCard /> */}
      <WhatWeOffer />
      <Feedback />
      <ProjectCarousel />
      <InterestedLearning />
      <FAQSection />
      {/* <WhyChooseUs /> */}
      <FindUs />
      <GetStarted />
      <Footer />
    </>
  );
};

export default HomePage;
