"use client";
import gsap from "gsap";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import { HandIcon, PlusWhiteIcon, SaveIcon } from "../common/Icons";
import CommonButton from "../common/CommonButton";
import { WeOffer } from "../common/Helper";
import {
  HtmlIcon,
  CssIcon,
  JsIcon,
  NextIcon,
  TsIcon,
  TailwindIcon,
  NodeIcon,
  MongoDbIcon,
  UiFigmaIcon,
  AdobeIcon,
  AdobePsIcon,
  ReactNativeIcon,
  FirebaseIcon,
  GithubIconWeOffer,
  WeOfferVercelIcon,
  WeOfferRailwayIcon,
  WeOfferAwsIcon,
  WeOfferCloudIcon,
  WeOfferNetlifyIcon,
  WeOfferDockerIcon,
} from "../common/AppIcons";

const toolIconMap = {
  HTML: <HtmlIcon />,
  CSS: <CssIcon />,
  JavaScript: <JsIcon />,
  "Next.js": <NextIcon />,
  TypeScript: <TsIcon />,
  "Tailwind CSS": <TailwindIcon />,
  "Express.Js": <JsIcon />,
  "Node.js": <NodeIcon />,
  MongoDB: <MongoDbIcon />,
  Figma: <UiFigmaIcon />,
  "Adobe XD": <AdobeIcon />,
  Photoshop: <AdobePsIcon />,
  Firebase: <FirebaseIcon />,
  "React.Js": <ReactNativeIcon />,
  GitHub: <GithubIconWeOffer />,
  Vercel: <WeOfferVercelIcon />,
  Docker: <WeOfferDockerIcon />,
  Railway: <WeOfferRailwayIcon />,
  AWS: <WeOfferAwsIcon />,
  Cloudflare: <WeOfferCloudIcon />,
  Netlify: <WeOfferNetlifyIcon />,

};

const WhatWeOffer = () => {
  const [isMobile, setIsMobile] = useState(false);

  // Detect mobile vs desktop based on window width
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Ref array for animation on each card
  const cardsRef = useRef([]);

  useEffect(() => {
    cardsRef.current.forEach((card, i) => {
      if (!card) return;
      gsap.from(card, {
        scrollTrigger: {
          trigger: card,
          start: "top 80%",
          toggleActions: "play none none none",
        },
        opacity: 0,
        y: 30,
        duration: 0.6,
        delay: i * 0.2,
        ease: "power3.out",
      });
    });
  }, [isMobile]);

  const handleMouseEnter = (index) => {
    if (!cardsRef.current[index]) return;
    gsap.to(cardsRef.current[index], {
      scale: 1.01,
      boxShadow: "0px 4px 20px rgba(255,255,255,0.15)",
      duration: 0.3,
    });
  };

  const handleMouseLeave = (index) => {
    if (!cardsRef.current[index]) return;
    gsap.to(cardsRef.current[index], {
      scale: 1,
      boxShadow: "none",
      duration: 0.3,
    });
  };

  const handleDownloadPDF = () => {
    const link = document.createElement("a");
    link.href = "/pdf/brochure.pdf";
    link.download = "brochure.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const renderCard = (offer, idx) => {
    const Icon = offer.icon;
    const isLastOddItem = WeOffer.length % 2 === 1 && idx === WeOffer.length - 1;

    return (
      <div
        key={idx}
        ref={(el) => (cardsRef.current[idx] = el)}
        onMouseEnter={() => handleMouseEnter(idx)}
        onMouseLeave={() => handleMouseLeave(idx)}
        className={`p-4 cursor-pointer rounded-xl shadow-[inset_1px_1px_2px_rgba(255,255,255,0.2)] backdrop-blur-md border border-white/10 ${isLastOddItem ? "md:col-span-2 lg:max-w-[564px] md:mx-auto" : ""
          }`}
        style={{
          background:
            "radial-gradient(circle at top right, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.02))",
          boxShadow:
            "0px 1px 2px rgba(255, 255, 255, 0.05), inset 0px 1px 1px rgba(255, 255, 255, 0.1)",
        }}
      >
        <div className="flex items-start justify-between mb-4">
          <div className="text-white bg-white p-2 rounded-full">
            <Icon />
          </div>
          <div
            className="group px-[16px] py-2 rounded-[16px] border-[1.17px] border-rich-slate text-light-slate fill-[#B2B2B2] flex items-center gap-[22px] cursor-pointer transition-all duration-200 hover:border-white/70 hover:text-white hover:fill-white"
            onClick={handleDownloadPDF}
          >
            <button
              title="download brochure"
              className="text-sm font-normal leading-[150%] cursor-pointer group-hover:text-white transition-all duration-200"
            >
              Save
            </button>
            <span>
              <SaveIcon />
            </span>
          </div>
        </div>

        <h3 className="text-xl font-semibold mb-2">{offer.title}</h3>
        <p className="text-light-slate text-sm font-normal">
          {offer.description}
        </p>
        <div className="flex flex-wrap items-center gap-2 mt-4">
          <span>
            <HandIcon />
          </span>
          {offer.tools.map((tool, index) => (
            <div key={index} className="flex items-center gap-1">
              <span className="text-xl">
                {toolIconMap[tool] || (
                  <span className="w-5 h-5 flex items-center justify-center bg-white/10 rounded-full text-white text-xs font-bold">
                    {tool[0]}
                  </span>
                )}
              </span>
              <span className="text-white text-xs">{tool}</span>
            </div>
          ))}
        </div>

        <a
          href="/request-a-call"
          className="text-sm font-bold text-white mt-6 flex gap-3 items-center"
        >
          Know More
          <span>
            <PlusWhiteIcon />
          </span>
        </a>
      </div>
    );
  };

  return (
    <section id="services" className="h-full w-full">
      <div className="w-full text-white xs:px-4 py-12 md:py-20 bg-[url('/images/section-bg.png')] bg-cover bg-no-repeat bg-center">
        <div className="max-w-6xl mx-auto">
          <div className="mx-auto text-center max-w-[342px] max-xs:px-4">
            <div className="inline-block p-[1px] rounded-[4px] bg-gradient-to-r from-[#181819] to-white/90 mb-4">
              <span className="block px-3 py-2 text-sm md:text-base font-medium bg-[#181819] rounded-[4px]">
                Our Services
              </span>
            </div>
            <h2 className="heading-title mb-3 mt-2">What we offer</h2>
            <p className="text-light-slate font-normal text-base">
              Expert IT solutions to elevate your business and digital presence.
            </p>
          </div>

          {isMobile ? (
            <Swiper
              spaceBetween={20}
              centeredSlides={true}
              slidesPerView={1.2}
              loop={true}
              autoplay={{
                delay: 2500,
                disableOnInteraction: false,
              }}
              speed={1500}
              className="pb-10 mt-6 md:mt-12"
              modules={[Autoplay]}
            >
              {WeOffer.map((offer, idx) => (
                <SwiperSlide key={idx}>{renderCard(offer, idx)}</SwiperSlide>
              ))}
            </Swiper>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6 md:mt-12">
              {WeOffer.map((offer, idx) => renderCard(offer, idx))}
            </div>
          )}

          <div className="flex justify-center">
            <Link href="/request-a-call">
              <CommonButton
                text="Join Now"
                className="text-white border-white hover:bg-white/10 mt-6 md:mt-12 text-sm"
                noShadow
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhatWeOffer;