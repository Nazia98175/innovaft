"use client";
import gsap from "gsap";
import Link from "next/link";
import React, { useEffect, useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import { EnrollWeOffer } from "../common/Helper";
import CommonButton from "../common/CommonButton";
import { CssIcon, HtmlIcon, NextIcon, TsIcon } from "../common/AppIcons";

// Map tool names to icons
const toolIconMap: Record<string, React.ReactNode> = {
  HTML: <HtmlIcon />,
  CSS: <CssIcon />,
  "Next.js": <NextIcon />,
  TypeScript: <TsIcon />,
};

const ToolCarousel = ({ tools }: { tools: string[] }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<gsap.core.Tween | null>(null);
  const [itemsWidth, setItemsWidth] = useState(0);

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    const items = gsap.utils.toArray(".tool-item") as HTMLElement[];
    if (items.length === 0) return;

    // Calculate total width only once
    if (itemsWidth === 0) {
      const width = items.reduce((sum, item) => sum + item.offsetWidth + 24, 0);
      setItemsWidth(width);
    }

    // Duplicate items for seamless looping
    items.forEach(item => {
      const clone = item.cloneNode(true) as HTMLElement;
      container.appendChild(clone);
    });

    // Only create animation if we have the width calculated
    if (itemsWidth > 0) {
      animationRef.current = gsap.to(container, {
        x: -itemsWidth,
        duration: 40,
        ease: "none",
        repeat: -1,
      });
    }

    return () => {
      animationRef.current?.kill();
    };
  }, [tools, itemsWidth]); // Add itemsWidth to dependencies

  return (
    <div className="relative overflow-hidden py-2">
      <div ref={containerRef} className="flex items-center gap-6 w-max">
        {tools.map((tool, index) => (
          <div
            key={index}
            className="tool-item flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full"
          >
            <span className="text-xl">
              {toolIconMap[tool] || (
                <span className="w-7 h-7 flex items-center justify-center bg-white/10 rounded-full text-white font-bold">
                  {tool[0]}
                </span>
              )}
            </span>
            <span className="text-white text-xs md:text-sm">{tool}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const EnrollWhatWeOffer: React.FC = () => {
  const cardsRef = useRef<Array<HTMLDivElement | null>>([]);
  const [isMobile, setIsMobile] = useState(false);
  const masterTimeline = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Create a master timeline to sync all animations
  useEffect(() => {
    masterTimeline.current = gsap.timeline({
      repeat: -1,
      defaults: { ease: "none" }
    });

    return () => {
      masterTimeline.current?.kill();
    };
  }, []);

  const handleMouseEnter = (index: number) => {
    const card = cardsRef.current[index];
    if (!card) return;
    gsap.to(card, {
      scale: 1.01,
      boxShadow: "0px 4px 20px rgba(255,255,255,0.15)",
      duration: 0.3,
    });
  };

  const handleMouseLeave = (index: number) => {
    const card = cardsRef.current[index];
    if (!card) return;
    gsap.to(card, {
      scale: 1,
      boxShadow:
        "0px 1px 2px rgba(255, 255, 255, 0.05), inset 0px 1px 1px rgba(255, 255, 255, 0.1)",
      duration: 0.3,
    });
  };

  const renderCard = (offer: any, idx: number) => {
    const Icon = offer.icon as React.ElementType;
    return (
      <div
        key={idx}
        ref={(el) => {
          cardsRef.current[idx] = el;
        }}
        onMouseEnter={() => handleMouseEnter(idx)}
        onMouseLeave={() => handleMouseLeave(idx)}
        className="flex flex-col justify-between h-full min-h-[350px] md:max-h-[480px] p-4 rounded-xl shadow-[inset_1px_1px_2px_rgba(255,255,255,0.2)] cursor-pointer backdrop-blur-md border border-white/10 transition-all duration-75"
        style={{
          background:
            "radial-gradient(circle at top right, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.02))",
          boxShadow:
            "0px 1px 2px rgba(255, 255, 255, 0.05), inset 0px 1px 1px rgba(255, 255, 255, 0.1)",
        }}
      >
        <div>
          <div className="flex items-start justify-between mb-4">
            <div className="bg-white p-2 rounded-full">
              <Icon />
            </div>
            <div
              style={{
                background:
                  "radial-gradient(circle at top center, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.02))",
                boxShadow:
                  "0px 1px 2px rgba(255, 255, 255, 0.05), inset 0px 1px 1px rgba(255, 255, 255, 0.1)",
              }}
              className="px-[16px] py-2 rounded-[16px] border-[1.17px] border-[#FFFFFF52] flex items-center gap-[22px]"
            >
              <span className="text-[#B2B2B2] text-xs md:text-sm font-normal">
                Duration: {offer.duration}
              </span>
            </div>
          </div>
          <h3 className="text-white text-base md:text-xl font-semibold mb-1">
            {offer.title}
          </h3>
          <p className="text-[#B2B2B2] text-sm md:text-base mb-4">
            {offer.description}
          </p>
          <div className="mb-4">
            <ToolCarousel tools={offer.tools} />
          </div>
        </div>
        <div>
          <Link href="/book-a-free-demo">
            <button className="w-fit px-6 py-2 cursor-pointer rounded-full border border-white text-white font-semibold text-sm md:text-base hover:bg-white/10 transition">
              Book Now
            </button>
          </Link>
        </div>
      </div>
    );
  };

  return (
    <section id="services" className="w-full font-poppins">
      <section className="w-full text-white px-4 py-8 md:py-20 bg-[url('/images/section-bg.png')] bg-cover bg-no-repeat bg-center">
        <div className="w-full text-white px-0 md:px-4">
          <div className="max-w-6xl mx-auto">
            <div className="mx-auto text-center max-w-[342px] mb-10">
              <div className="inline-block p-[1px] rounded-[4px] bg-[linear-gradient(91.84deg,_#181819_0.73%,_#FFFFFF_89.5%)] mb-4">
                <span className="block px-3 py-2 text-sm md:text-lg font-medium bg-[#181819] rounded-[4px] ">
                  Our Course
                </span>
              </div>
              <h2 className="heading-title">What we offer</h2>
              <p className="text-[#B2B2B2] font-normal text-sm md:text-base">
                Industry-ready IT training programs to boost your career and
                skills.
              </p>
            </div>

            {isMobile ? (
              <Swiper
                spaceBetween={20}
                centeredSlides={true}
                slidesPerView={1.1}
                loop={true}
                autoplay={{
                  delay: 2500,
                  disableOnInteraction: false,
                }}
                speed={1000}
                className="pb-10"
                modules={[Autoplay]}
              >
                {EnrollWeOffer.map((offer, idx) => (
                  <SwiperSlide key={idx}>{renderCard(offer, idx)}</SwiperSlide>
                ))}
              </Swiper>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8">
                {EnrollWeOffer.map((offer, idx) => renderCard(offer, idx))}
              </div>
            )}

            <div className="flex justify-center">
              <a href="/pdf/brochure.pdf" download className="mt-6 sm:mt-8">
                <CommonButton
                  text="Download Brochure"
                  className="text-white border-white hover:bg-white/10"
                  noShadow
                />
              </a>
            </div>
          </div>
        </div>
      </section>
    </section>
  );
};

export default EnrollWhatWeOffer;