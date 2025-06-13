import Footer from "@/components/common/Footer";
import NavbarPage from "@/components/common/Navbar";
import EnrollWhatWeOffer from "@/components/enroll/EnrollWhatWeOffer";
import Hero from "@/components/enroll/Hero";
import StatsSection from "@/components/enroll/StatsSection";
import TestimonialsSection from "@/components/enroll/TestimonialsSection";
import WhyInnovaft from "@/components/enroll/WhyInnovaft";
import GetStarted from "@/components/marketing/GetStarted";
import FindUsSection from "@/components/marketing/FindUs";
import FAQSection from "@/components/marketing/FAQSection";
import SkillsSection from "@/components/enroll/SkillsSection";
import { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://innovaft.com"),
  title:
    "Innovaft – Build Your Future in Tech | Web Development, UI/UX & Full Stack Training in Hisar",
  description:
    "Innovaft helps you build a strong tech career through hands-on training in Web Development, UI/UX Design, and Full Stack Development. Visit our Hisar center, join our demo, and experience real-world learning with expert mentorship.",
  keywords:
    "Build your future in tech, IT training Hisar, Web development Hisar, UI UX Design Hisar, Full Stack Development Hisar, coding classes Hisar, Hisar software company, Innovaft Hisar, Innovaft training, best IT institute Hisar, frontend development course Hisar, backend development course Hisar",
  icons: {
    icon: "/images/favicon.ico",
  },
  openGraph: {
    title:
      "Innovaft – Build Your Future in Tech | Hisar's Leading IT Training Institute",
    description:
      "Explore industry-ready programs in Full Stack, UI/UX, and Web Development at Innovaft. Book your demo and kickstart your tech journey today.",
    url: "https://innovaft.com",
    siteName: "Innovaft",
    images: [
      {
        url: "/images/innovaft-twitter-image.webp",
        width: 1200,
        height: 630,
        alt: "Innovaft – Build Your Future in Tech",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Innovaft – Build Your Future in Tech | Web, UI/UX & Full Stack Courses",
    description:
      "Join Innovaft's offline programs in Hisar and master Web Development, UI/UX Design, and Full Stack with expert mentors and real projects.",
    images: ["/images/innovaft-twitter-image.webp"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://innovaft.com",
  },
  authors: [{ name: "Innovaft Team" }],
  category: "Information Technology",
  other: {
    "geo.region": "IN-HR",
    "geo.placename": "Hisar",
  },
};

const LearnPage = () => {
  return (
    <>
      <div className="bg-[#F2F4FF]">
        <NavbarPage />
        <Hero />
        <StatsSection />
      </div>
      <EnrollWhatWeOffer />
      <WhyInnovaft />
      <TestimonialsSection />
      <SkillsSection />
      <FAQSection />
      <FindUsSection />
      <GetStarted />
      <Footer />
    </>
  );
};

export default LearnPage;
