"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { NextChevron, PrevChevron } from "../common/Icons";
import testimonialbg from "../../../public/images/svg/testimonial-bg.svg";
import { QuoteIcon, StarIcon } from "../common/AppIcons";
import VideoCarousel from "./VideoCarousel";
import { Swiper, SwiperSlide } from "swiper/react";
import SwiperCore from "swiper";
import "swiper/css";

const testimonials = [
  {
    name: "Nazia",
    role: "Student",
    quote:
      "Innovaft transformed my career mindset. I entered with doubts, and now I feel confident handling complex tasks and explaining my work professionally.",
    image: "/images/svg/profile-nazia.svg",
  },
  {
    name: "Anshul",
    role: "Student",
    quote:
      "The hands-on projects and constant guidance at Innovaft helped me become job-ready. I built real applications and improved my problem-solving skills. Truly grateful!",
    image: "/images/svg/profile-anshul.svg",
  },
  // {
  //   name: "Aakansha",
  //   role: "Student",
  //   quote:
  //     "Innovaft gave me clarity, structure, and direction. I got to work on real client projects, which boosted my portfolio and confidence. A must for any aspiring designer!",
  //   image: "/images/svg/testimonial-innovaft.svg",
  // },
  {
    name: "Rakesh Olla",
    role: "Student",
    quote:
      "From React basics to advanced deployment, Innovaft covered it all. The mentorship is incredible, and they truly care about your growth. 10/10!",
    image: "/images/svg/profile-rakesh.svg",
  },
  // {
  //   name: "Gourav Bishnoi",
  //   role: "Student",
  //   quote:
  //     "From Innovaft, I received expert mentorship, real-world project experience, and strong technical training that helped me grow into a confident and capable developer.",
  //   image: "/images/svg/testimonial-innovaft.svg",
  // },
  {
    name: "Preeti Yadav",
    role: "Student",
    quote:
      "Great mentorship and environment! The team made sure I understood every concept. I never felt lost, even with zero background in tech.",
    image: "/images/svg/profile-preeti.svg",
  },
  {
    name: "Sunil Choudhry",
    role: "Student",
    quote:
      "I got more than I expected—supportive mentors, industry-standard tools, and a career roadmap that actually works. Thank you, Innovaft!",
    image: "/images/svg/profile-sunil.svg",
  },
  {
    name: "Tanu Choudhry",
    role: "Student",
    quote:
      "Learning design at Innovaft was a game changer. The sessions were clear, engaging, and project-focused. I now freelance with confidence!",
    image: "/images/svg/profile-tanu.svg",
  },
  {
    name: "Rohit Choudhry",
    role: "Student",
    quote:
      "Joining Innovaft was the turning point in my journey. The personalized feedback and real-world exposure helped me improve faster than I thought possible.",
    image: "/images/svg/profile-rohit.svg",
  },
];

const TestimonialsSection: React.FC = () => {
  const swiperRef = useRef<SwiperCore | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const goPrev = () => {
    if (swiperRef.current) swiperRef.current.slidePrev();
  };

  const goNext = () => {
    if (swiperRef.current) swiperRef.current.slideNext();
  };

  const onSlideChange = (swiper: SwiperCore) => {
    setActiveIndex(swiper.activeIndex);
  };

  return (
    <section
      id="portfolio"
      className="w-full flex justify-center py-8 md:py-16 bg-white overflow-hidden font-poppins"
    >
      <div className="max-w-[1140px] w-full px-4 xl:px-0 overflow-hidden">
        {/* Header */}
        <div className="text-center mb-8">
          <p className="text-sm md:text-base lg:text-lg text-primary font-semibold mb-2">
            Testimonials
          </p>
          <h2 className="text-[36px] md:text-[40px] lg:text-[48px] leading-[120%] font-semibold mb-4 text-mattBlack">
            What Our <span className="text-primary">Students Say</span>
          </h2>
        </div>

        {/* Video Carousel */}
        {/* <div className="mb-6">
          <VideoCarousel />
        </div> */}

        {/* Bottom testimonial box */}
        <div className="bg-white rounded-[20px] md:rounded-[40px] p-5 md:p-6 lg:p-8 h-auto lg:h-[380px] border border-primary/40 shadow flex flex-col md:flex-row items-center justify-between gap-4 lg:gap-0 relative overflow-hidden">
          <Image
            src={testimonialbg}
            alt=""
            className="absolute right-0 bottom-0"
          />

          {/* Left Column */}
          <div className="flex flex-col max-w-[450px] w-full">
            <h3 className="text-xl md:text-2xl lg:text-[36px] font-medium mb-2 leading-[100%] text-mattBlack">
              What Our Students Say
            </h3>
            <p className="text-[#4F4F4F] mb-4 text-xs md:text-sm">
              Real stories. Real results. Hear from students who transformed
              their careers with Innovaft.
            </p>
            <div className="flex flex-row items-start py-2 gap-14 md:gap-6 lg:gap-10">
              {/* Rating */}
              <div className="flex flex-col items-start max-w-[90px] w-full">
                <span className="text-lg md:text-xl lg:text-[26px] font-medium leading-tight text-mattBlack">
                  4.99
                </span>
                <span className="text-xs md:text-sm whitespace-nowrap text-[#4F4F4F] mb-1">
                  Overall rating
                </span>
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <StarIcon key={i} />
                  ))}
                </div>
              </div>

              {/* Happy People */}
              <div className="flex flex-col items-start max-w-[90px] w-full ml-0 md:ml-6">
                <span className="text-lg md:text-xl lg:text-[26px] font-medium leading-tight text-mattBlack">
                  10+
                </span>
                <span className="text-xs md:text-sm whitespace-nowrap text-[#4F4F4F] mb-1">
                  Happy Students
                </span>
                <div>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 64 64"
                    width="22"
                    height="22"
                    fill="none"
                  >
                    <circle cx="32" cy="32" r="30" fill="#FDB022" />
                    <circle cx="22" cy="24" r="4" fill="#000000" />
                    <circle cx="42" cy="24" r="4" fill="#000000" />
                    <path
                      d="M26 40c2.5 4 9.5 4 12 0"
                      stroke="#000000"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* Swiper Right Column */}
          <div className="max-w-[338px] lg:max-w-[448px] w-full">
            <Swiper
              onSwiper={(swiper) => {
                swiperRef.current = swiper;
              }}
              onSlideChange={onSlideChange}
              spaceBetween={24}
              slidesPerView={1}
              className="w-full"
            >
              {testimonials.map((item, index) => (
                <SwiperSlide key={index}>
                  <div className="transition-opacity duration-500 ease-in-out opacity-100">
                    <div className="flex justify-between items-center mb-2">
                      <div className="flex items-center">
                        <div className="relative w-12 h-12 rounded-full overflow-hidden mr-3">
                          <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            className="object-cover rounded-full"
                          />
                        </div>
                        <div>
                          <p className="font-medium text-primary text-base md:text-lg lg:text-[22px]">
                            {item.name}
                          </p>
                          <p className="text-xs md:text-sm text-[#4F4F4F]">
                            {item.role}
                          </p>
                        </div>
                      </div>
                      <div className="-mt-6">
                        <QuoteIcon />
                      </div>
                    </div>
                    <p className="text-[#4F4F4F] text-xs md:text-sm">
                      {item.quote}
                    </p>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>

            {/* Custom Navigation Buttons */}
            <div className="relative flex gap-[25px] w-full mt-8">
              <button
                onClick={goPrev}
                className={`px-6 py-3 max-w-[60px] w-full rounded-full transition cursor-pointer hover:scale-105 border
                  ${
                    activeIndex === 0
                      ? "bg-white border-primary text-primary"
                      : "bg-[#3A5AFF] text-white border-transparent"
                  }
                `}
              >
                <PrevChevron isWhite={activeIndex !== 0} />
              </button>
              <button
                onClick={goNext}
                className={`px-6 py-3 max-w-[60px] w-full rounded-full transition cursor-pointer hover:scale-105 border
                  ${
                    activeIndex === testimonials.length - 1
                      ? "bg-white border-primary text-primary"
                      : "bg-[#3A5AFF] text-white border-transparent"
                  }
                `}
              >
                <NextChevron
                  isWhite={activeIndex !== testimonials.length - 1}
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
