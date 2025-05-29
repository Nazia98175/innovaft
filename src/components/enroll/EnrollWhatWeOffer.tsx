"use client";
import React, { useEffect, useRef } from "react";
import { EnrollWeOffer } from "@/components/Helper/TechCardData";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { CssIcon, HtmlIcon, NextIcon, TsIcon } from "../common/AppIcons";

// Register ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

// Map tool names to icons
const toolIconMap: Record<string, React.ReactNode> = {
  HTML: <HtmlIcon />,
  CSS: <CssIcon />,
  "Next.js": <NextIcon />,
  TypeScript: <TsIcon />,
};

const EnrollWhatWeOffer: React.FC = () => {
  const cardsRef = useRef<Array<HTMLDivElement | null>>([]);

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
  }, []);

  const handleMouseEnter = (index: number) => {
    const card = cardsRef.current[index];
    if (!card) return;
    gsap.to(card, {
      scale: 1.01,
      boxShadow: "0px 4px 20px rgba(255,255,255,0.15)", // Match WhatWeOffer
      duration: 0.3,
    });
  };

  const handleMouseLeave = (index: number) => {
    const card = cardsRef.current[index];
    if (!card) return;
    gsap.to(card, {
      scale: 1,
      boxShadow:
        "0px 1px 2px rgba(255, 255, 255, 0.05), inset 0px 1px 1px rgba(255, 255, 255, 0.1)", // Reset to original
      duration: 0.3,
    });
  };

  return (
    <section
      style={{
        backgroundImage: `url("/images/section bg.png")`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
      className="min-h-screen w-full font-poppins"
    >
      <section className="w-full text-white px-4 py-20 bg-[url('/images/section-bg.png')] bg-cover bg-no-repeat bg-center">
        <div className="w-full text-white px-0 md:px-4">
          <div className="max-w-6xl mx-auto">
            <div className="mx-auto text-center max-w-[342px] mb-10">
              <span className="font-medium text-[18px]">Our Service</span>
              <h2 className="font-semibold text-[36px] md:text-[40px] lg:text-[48px]">
                What we offer
              </h2>
              <p className="text-[#B2B2B2] font-normal text-sm md:text-base">
                Expert IT solutions to elevate your business and digital
                presence.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {EnrollWeOffer.map((offer, idx) => {
                const Icon = offer.icon as React.ElementType;
                return (
                  <div
                    key={idx}
                    ref={(el) => {
                      cardsRef.current[idx] = el;
                    }}
                    onMouseEnter={() => handleMouseEnter(idx)}
                    onMouseLeave={() => handleMouseLeave(idx)}
                    className="p-4 rounded-xl shadow-[inset_1px_1px_2px_rgba(255,255,255,0.2)] cursor-pointer backdrop-blur-md border border-white/10 transition-all duration-75"
                    style={{
                      background:
                        "radial-gradient(circle at top right, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.02))",
                      boxShadow:
                        "0px 1px 2px rgba(255, 255, 255, 0.05), inset 0px 1px 1px rgba(255, 255, 255, 0.1)",
                    }}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="text-white bg-[white] p-2 rounded-full">
                        <Icon />
                      </div>
                      <div
                        style={{
                          background:
                            "radial-gradient(circle at top center, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.02))",
                          boxShadow:
                            "0px 1px 2px rgba(255, 255, 255, 0.05), inset 0px 1px 1px rgba(255, 255, 255, 0.1)",
                        }}
                        className="px-[16px] py-2 rounded-[16px] border-[1.17px] border-[#FFFFFF52] flex items-center gap-[22px] cursor-pointer"
                      >
                        <button className="text-[#B2B2B2] text-sm font-normal leading-[150%]">
                          In 24 Weeks
                        </button>
                      </div>
                    </div>
                    <div className="pt-0">
                      <h3 className="text-white text-base md:text-xl font-semibold mb-1">
                        {offer.title}
                      </h3>
                      <p className="text-[#B2B2B2] text-sm md:text-base mb-4">
                        {offer.description}
                      </p>
                      {/* Tech icons */}
                      <div className="flex flex-row flex-wrap gap-3 mb-6">
                        {offer.tools.map((tool) => (
                          <span
                            key={tool}
                            className="flex gap-2 items-center text-xs md:text-sm font-medium text-white"
                          >
                            <span className="text-xl">
                              {toolIconMap[tool] || (
                                <span className="w-7 h-7 flex items-center justify-center bg-white/10 rounded-full text-white font-bold">
                                  {tool[0]}
                                </span>
                              )}
                            </span>
                            <span>{tool}</span>
                          </span>
                        ))}
                      </div>
                      <button className="w-fit px-6 py-2 cursor-pointer rounded-full border border-white text-white font-semibold text-sm md:text-base hover:bg-white/10 transition">
                        Book Now
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="flex justify-center">
              <button className="mt-6 sm:mt-8 bg-gradient-to-t from-[#0923AD] to-primary cursor-pointer text-white px-8 py-4 rounded-full font-semibold text-sm sm:text-base md:text-lg transition flex items-center mx-auto hover:scale-105 duration-200">
                View More
              </button>
            </div>
          </div>
        </div>
      </section>
    </section>
  );
};

export default EnrollWhatWeOffer;
