"use client";
import { WeOffer } from "@/components/Helper/TechCardData";
import gsap from "gsap";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { toast } from "react-toastify";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import {
  HandIcon,
  PlusWhiteIcon,
  RightArrowLineIcon,
  SaveIcon,
} from "../common/Icons";

const WhatWeOffer = () => {
  const handleDownloadPDF = () => {
    const link = document.createElement("a");
    link.href = "/pdf/brochure.pdf";
    link.download = "brochure.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    toast.success("PDF downloaded", {
      position: "top-center",
      autoClose: 4000,
    });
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
      <div className="w-full text-white xs:px-4 py-12 md:py-20 bg-[url('/images/section-bg.png')] bg-cover bg-no-repeat bg-center">
        <div className="max-w-6xl mx-auto ">
          <div className="mx-auto text-center max-w-[342px] max-xs:px-4">
            <span className="font-medium text-lg ">Our Service</span>
            <h2 className="heading-title mb-3 mt-2">What we offer</h2>
            <p className="text-light-slate font-normal text-base">
              Expert IT solutions to elevate your business and digital presence.
            </p>
          </div>

          <div className="hidden xs:grid grid-cols-1 md:grid-cols-2 gap-6 mt-6 md:mt-12">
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
                      className="px-[16px] py-2 rounded-[16px] border-[1.17px] border-rich-slate flex items-center gap-[22px] cursor-pointer"
                      onClick={handleDownloadPDF}
                    >
                      <button
                        title="download brochure"
                        className="text-light-slate text-sm font-normal leading-[150%] cursor-pointer"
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
                  <div className="flex gap-2 items-center mt-4">
                    <span>
                      <HandIcon />
                    </span>
                    <p className="text-medium-slate text-sm font-semibold">
                      {offer.tools.join(", ")}
                    </p>
                  </div>

                  <a
                    href="#"
                    className="text-sm font-bold text-white mt-6 flex gap-3 items-center"
                  >
                    Know More
                    <span>
                      <PlusWhiteIcon />
                    </span>
                  </a>
                </div>
              );
            })}
          </div>
          <div className="xs:hidden mt-6">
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
              className="pb-10"
              modules={[Autoplay]}
            >
              {WeOffer.map((offer, idx) => {
                const Icon = offer.icon;

                return (
                  <SwiperSlide key={idx}>
                    <div
                      className="p-4 rounded-xl flex flex-col justify-between max-xs:h-full max-xs:min-h-[320px] shadow-[inset_1px_1px_2px_rgba(255,255,255,0.2)] backdrop-blur-md border border-white/10"
                      style={{
                        background:
                          "radial-gradient(circle at top right, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.02))",
                        boxShadow:
                          "0px 1px 2px rgba(255, 255, 255, 0.05), inset 0px 1px 1px rgba(255, 255, 255, 0.1)",
                      }}
                    >
                        <div className="flex flex-col">
                          <div className="flex items-start justify-between mb-4">
                            <div className="bg-white p-2 rounded-full">
                              <Icon />
                            </div>
                            <div
                              className="px-[16px] py-2 rounded-[16px] border-[1.17px] border-rich-slate flex items-center gap-[22px] cursor-pointer"
                              onClick={handleDownloadPDF}
                            >
                              <button
                                title="download brochure"
                                className="text-light-slate text-sm font-normal leading-[150%] cursor-pointer"
                              >
                                Save
                              </button>
                              <span>
                                <SaveIcon />
                              </span>
                            </div>
                          </div>
                          <h3 className="text-xl font-semibold mb-2">
                            {offer.title}
                          </h3>
                          <p className="text-light-slate text-sm font-normal">
                            {offer.description}
                          </p>
                          <div className="flex gap-2 items-center mt-4">
                            <HandIcon />
                            <p className="text-medium-slate text-sm font-semibold">
                              {offer.tools.join(", ")}
                            </p>
                          </div>
                        </div>
                          <a
                            href="#"
                            className="text-sm font-bold text-white flex gap-3 items-center"
                          >
                            Know More
                            <span>
                              <PlusWhiteIcon />
                            </span>
                          </a>
                    </div>
                  </SwiperSlide>
                );
              })}
            </Swiper>
          </div>

          <div className="flex justify-center ">
            <Link
              href="/book-a-free-demo"
              className="mt-6 md:mt-12 px-6 py-3 lg:py-3.5 font-bold text-sm gap-3 button cursor-pointer"
            >
              Join Now
              <span>
                <RightArrowLineIcon />
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhatWeOffer;
