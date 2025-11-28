import FAQs from "@/components/homepage/FAQs";
import Hero from "@/components/homepage/Hero";
import HowWeHelp from "@/components/homepage/HowWeHelp";
import RecentWorkSlider from "@/components/homepage/RecentWorkSlider";
import WantToBuild from "@/components/homepage/WantToBuild";
import GetStarted from "@/components/marketing/GetStarted";
import FindUsSection from "@/components/marketing/FindUs";
import React from "react";

const page = () => {
  return (
    <main>
      <Hero />
      <RecentWorkSlider />
      <HowWeHelp />
      <WantToBuild />
      <FAQs />
      <FindUsSection />
      <GetStarted />
    </main>
  );
};

export default page;
