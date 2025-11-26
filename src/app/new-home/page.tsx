import FAQs from "@/components/homepage/FAQs";
import Hero from "@/components/homepage/Hero";
import RecentWorkSlider from "@/components/homepage/RecentWorkSlider";
import React from "react";

const page = () => {
  return (
    <div>
      <Hero />
      <RecentWorkSlider />
      <FAQs />
    </div>
  );
};

export default page;
