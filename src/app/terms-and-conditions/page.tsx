import Navbar from "@/components/common/Navbar";
import TermConditions from "@/components/legal/TermConditions";
import Footer from "@/components/common/Footer";
import { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://innovaft.com"),
  title:
    "Innovaft - Terms and Conditions | Innovaft – Policies for Accessing Our Tech Training",
  description:
    "Review the terms and conditions for accessing courses and services at Innovaft. Understand your rights, responsibilities, and our policies for a safe and transparent learning experience.",
  keywords:
    "Innovaft terms and conditions, Innovaft policies, student agreement Hisar, training terms Hisar, Innovaft rules, course access terms, IT training agreement, Innovaft usage policy, Innovaft legal terms",
  icons: {
    icon: "/images/favicon.ico",
  },
  openGraph: {
    title:
      "Terms and Conditions | Innovaft – Learn About Your Rights & Responsibilities",
    description:
      "Explore Innovaft's terms and conditions before enrolling. We ensure clear communication of our training policies and service commitments.",
    url: "https://innovaft.com/terms-and-conditions",
    siteName: "Innovaft",
    images: [
      {
        url: "/images/innovaft-terms-banner.webp",
        width: 1200,
        height: 630,
        alt: "Innovaft Terms and Conditions",
      },
    ],
    locale: "en_US",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "Terms and Conditions | Innovaft – Understand Our Service Agreement",
    description:
      "Before you enroll, read Innovaft's terms and conditions to understand how we operate, what you can expect, and your responsibilities as a student.",
    images: ["/images/innovaft-terms-banner.webp"],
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
    canonical: "https://innovaft.com/terms-and-conditions",
  },
  authors: [{ name: "Innovaft Team" }],
  category: "Information Technology",
  other: {
    "geo.region": "IN-HR",
    "geo.placename": "Hisar",
  },
};

const TermsAndConditions = () => {
  return (
    <>
      <Navbar />
      <TermConditions />
      <Footer />
    </>
  );
};

export default TermsAndConditions;
