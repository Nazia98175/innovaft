"use client";
import Navbar from "@/components/common/Navbar";
import FindUs from "@/components/marketing/FindUs";
import GetStarted from "@/components/marketing/GetStarted";
import InterestedLearning from "@/components/marketing/InterestedLearning";
import WhatWeOffer from "@/components/marketing/WhatWeOffer";
import WhyChooseUs from "@/components/marketing/WhyChooseUs";
import FAQSection from "@/components/marketing/FAQSection";
import Feedback from "@/components/marketing/Feedback";
import ProjectCarousel from "@/components/marketing/ProjectCarousel";
import Footer from "@/components/common/Footer";
import TechSection from "@/components/marketing/TechSection";
import ProjectsCarousel from "@/components/common/ProjectsCarousel";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const HomePage = () => {
  const domain = process.env.NEXT_PUBLIC_WEBSITE_URL || "https://innovaft.com";
  const logoUrl = `${domain}/images/logo.png`;
  return (
    <>
      <Navbar />
      <TechSection />
      <ProjectsCarousel />
      <WhatWeOffer />
      <Feedback />
      <ProjectCarousel />
      <InterestedLearning />
      <FAQSection />
      <WhyChooseUs />
      <FindUs />
      <GetStarted />
      <Footer />
      <ToastContainer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "Innovaft",
            url: "https://innovaft.com",
            logo: logoUrl,
            description:
              "Innovaft is a leading IT company in Hisar offering powerful tech solutions and hands-on training in Full Stack Development, UI/UX Design, Web Development, and more. Join our upcoming launch and start your tech journey!",
            address: {
              "@type": "PostalAddress",
              addressLocality: "Hisar",
              addressRegion: "Haryana",
              addressCountry: "India",
            },
            sameAs: [
              "https://x.com/InnovaftCo",
              "https://www.facebook.com/profile.php?id=61572956934556",
              "https://www.linkedin.com/company/innovaft",
            ],
          }),
        }}
      />
    </>
  );
};

export default HomePage;
