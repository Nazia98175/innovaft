"use client";
import React, { useEffect, useRef } from "react";
import { WeOffer } from "@/components/Helper/TechCardData";
import { HandIcon, SaveIcon, UIIcon } from "../legal/common/Icons";
import gsap from "gsap";
import Link from "next/link";

const WhatWeOffer = () => {
  const handleDownloadPDF = () => {
    // Create a temporary link element
    const link = document.createElement("a");
    link.href = "/pdf/brochure.pdf";
    link.download = "brochure.pdf"; // This will be the downloaded file name
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
  const cardsRef = useRef([]);

  useEffect(() => {
    cardsRef.current.forEach((card, i) => {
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

  const handleMouseEnter = (index) => {
    gsap.to(cardsRef.current[index], {
      scale: 1.01,
      boxShadow: "0px 4px 20px rgba(255,255,255,0.15)",
      duration: 0.3,
    });
  };

  const handleMouseLeave = (index) => {
    gsap.to(cardsRef.current[index], {
      scale: 1,
      boxShadow: "none",
      duration: 0.3,
    });
  };
  return (
    <section
      style={{
        backgroundImage: `url("/images/section-bg.png")`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
      className="h-full w-full"
    >
      <div className="w-full text-white px-4 py-12 md:py-20 bg-[url('/images/section-bg.png')] bg-cover bg-no-repeat bg-center">
        <div className="max-w-6xl mx-auto ">
          <div className="mx-auto text-center max-w-[342px]">
            <span className="font-medium text-[18px] ">Our Service</span>
            <h2 className="heading-title mb-3 mt-2">What we offer</h2>
            <p className="text-[#B2B2B2] font-normal text-base">
              Expert IT solutions to elevate your business and digital presence.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6 md:mt-12">
            {WeOffer.map((offer, idx) => {
              const Icon = offer.icon;
              const isLastOddItem =
                WeOffer.length % 2 === 1 && idx === WeOffer.length - 1;

              return (
                <div
                  key={idx}
                  ref={(el) => (cardsRef.current[idx] = el)}
                  onMouseEnter={() => handleMouseEnter(idx)}
                  onMouseLeave={() => handleMouseLeave(idx)}
                  className={`p-4 rounded-xl shadow-[inset_1px_1px_2px_rgba(255,255,255,0.2)] backdrop-blur-md border border-white/10 ${
                    isLastOddItem
                      ? "md:col-span-2 lg:max-w-[564px] md:mx-auto"
                      : ""
                  }`}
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
                      onClick={handleDownloadPDF}
                    >
                      <button className="text-[#B2B2B2] text-sm font-normal leading-[150%] cursor-pointer">
                        Save
                      </button>
                      <span>
                        <SaveIcon />
                      </span>
                    </div>
                  </div>

                  <h3 className="text-xl font-semibold mb-2">{offer.title}</h3>
                  <p className="text-[#B2B2B2] text-sm font-normal">
                    {offer.description}
                  </p>
                  <div className="flex gap-2 items-center mt-4">
                    <span>
                      <HandIcon />
                    </span>
                    <p className="text-[#D9D9D9] text-sm font-semibold">
                      {offer.tools.join(", ")}
                    </p>
                  </div>

                  <a
                    href="#"
                    className="text-sm font-bold text-[#FFFFFF] mt-6 flex gap-3 items-center"
                  >
                    Know More
                    <span>
                      <svg
                        width="8"
                        height="8"
                        viewBox="0 0 8 8"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M7.056 3.16005V4.84005H4.368V7.52805H2.688V4.84005H0V3.16005H2.688V0.472046H4.368V3.16005H7.056Z"
                          fill="white"
                        />
                      </svg>
                    </span>
                  </a>
                </div>
              );
            })}
          </div>

          <div className="flex justify-center ">
            <Link
              href="/book-a-free-demo"
              className="mt-6 md:mt-12 px-6 py-3 font-medium text-sm gap-3 button cursor-pointer"
            >
              Join Now
              <span>
                <svg
                  width="14"
                  height="11"
                  viewBox="0 0 14 11"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M7.55328 4.72221L3.71822 1.1L4.88285 0L10.7061 5.50003L4.88285 11L3.71822 9.90001L7.5532 6.27785L1.64929e-05 6.27793L0 4.72229L7.55328 4.72221ZM12.3529 10.9447V0.0552331H14V10.9447H12.3529Z"
                    fill="white"
                  />
                </svg>
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhatWeOffer;
