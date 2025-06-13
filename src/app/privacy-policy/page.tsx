import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";
import PrivacyPolicy from "@/components/legal/PrivacyPolicy";
import { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://innovaft.com"),
  title: "Innovaft - Privacy Policy | Innovaft – Your Data, Our Responsibility",
  description:
    "Read Innovaft’s Privacy Policy to understand how we collect, use, and protect your personal information. We value your trust and ensure transparency in our data handling practices.",
  keywords:
    "Innovaft privacy policy, data protection, personal data Hisar, student data safety, Innovaft terms, privacy and security, data handling policy, user privacy Innovaft, website privacy Innovaft",
  icons: {
    icon: "/images/favicon.ico",
  },
  openGraph: {
    title: "Privacy Policy | Innovaft – Data Protection & Transparency",
    description:
      "Review how Innovaft manages and secures your personal data. We are committed to privacy, transparency, and responsible data usage.",
    url: "https://innovaft.com/privacy-policy",
    siteName: "Innovaft",
    images: [
      {
        url: "/images/innovaft-privacy-banner.webp", // You can replace with actual image
        width: 1200,
        height: 630,
        alt: "Innovaft Privacy Policy",
      },
    ],
    locale: "en_US",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy Policy | Innovaft – Your Data, Our Priority",
    description:
      "Learn about Innovaft's privacy practices. Your personal information is handled with care and transparency.",
    images: ["/images/innovaft-privacy-banner.webp"], // Same image or update accordingly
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
    canonical: "https://innovaft.com/privacy-policy",
  },
  authors: [{ name: "Innovaft Team" }],
  category: "Information Technology",
  other: {
    "geo.region": "IN-HR",
    "geo.placename": "Hisar",
  },
};

const page = () => {
  return (
    <>
      <Navbar />
      <PrivacyPolicy />
      <Footer />
    </>
  );
};

export default page;
