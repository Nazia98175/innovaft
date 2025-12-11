import "./globals.css";
import Script from "next/script";
import { Poppins } from "next/font/google";
import NextTopLoader from "nextjs-toploader";
import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";
import { ToastContainer } from "react-toastify";
import { Metadata } from "next";
import BackToTop from "@/components/common/BackToTop";
import WhatsAppWidget from "@/components/common/WhatsAppWidget";
import "swiper/css";
import "swiper/css/navigation";
import "react-toastify/dist/ReactToastify.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://innovaft.com"),
  title:
    "Innovaft - Learn. Build. Launch with Innovaft! | Top IT Company in Hisar | Web Development, Full Stack & UI/UX Training",
  description:
    "From creating standout websites to empowering future tech talent — Innovaft blends expertise, innovation, and mentorship to deliver real results.",
  keywords:
    "IT company in Hisar, Full Stack Development Hisar, UI UX Design Hisar, Web development Hisar, software development Hisar, IT training Hisar, best IT company in Hisar, coding courses Hisar, computer institute Hisar, digital skills training Hisar, Innovaft launch, innovaft, innovaft.com ,innovaft hisar, innovaft training, innovaft web development, innovaft full stack development, innovaft ui ux design, best it company in hisar, top it company in hisar, innovaft courses, innovaft training institute,  best coding institute in hisar, innovaft software development, innovaft it solutions, innovaft tech solutions, innovaft web design, innovaft digital marketing, innovaft seo services",
  icons: {
    icon: "/images/favicon.ico",
  },
  openGraph: {
    title:
      "Innovaft - Learn. Build. Launch with Innovaft! | Top IT Company in Hisar | Web Development, Full Stack & UI/UX Training",
    description:
      "Join Innovaft, a fast-growing IT company in Hisar. Learn Full Stack Development, UI/UX Design, and Web Development while working on real-world projects.",
    url: "https://innovaft.com",
    siteName: "Innovaft",
    images: [
      {
        url: "/images/open-graph-innovaft.png",
        width: 1200,
        height: 630,
        alt: "Innovaft Coming Soon",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Innovaft - Best IT Company in Hisar | Learn Full Stack & UI/UX",
    description:
      "Innovaft provides web development, tech solutions, and training in Full Stack and UI/UX Design in Hisar. Join our upcoming launch!",
    images: ["/images/open-graph-innovaft.png"],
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

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "600", "700", "900"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`bg-white  ${poppins.className}`}>
        <NextTopLoader
          height={5}
          template='<div class="bar gradient-loader" role="bar"></div>'
          easing="ease"
          speed={200}
        />

        <Navbar />
        {children}
        <Footer />
        {/* <BackToTop /> */}

        <WhatsAppWidget
          phoneNumber="919114244000"
          message="Hi! I'm interested in learning more about your courses and training programs."
          position="right"
          title="Innovaft Student Support"
          subtitle="We're here to help! 🚀"
          greetingMessage="👋 Hey! Want to kickstart your career in tech? Ask us about our Full Stack, UI/UX, or Web Development courses!"
        />

        <ToastContainer />

        {/* Google Analytics */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-PW1KN7V3JE"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-PW1KN7V3JE');
          `}
        </Script>

        {/* Meta Pixel Code */}
        <Script id="meta-pixel" strategy="afterInteractive">
          {`
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '24336566882609940');
            fbq('track', 'PageView');
          `}
        </Script>
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src="https://www.facebook.com/tr?id=24336566882609940&ev=PageView&noscript=1"
            alt="Meta Pixel"
          />
        </noscript>
      </body>
    </html>
  );
}
