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
    name: "Morish Dhawan",
    role: "Business Owner",
    quote:
      "Lorem ipsum dolor sit amet consectetur. Id ullamcorper amet eu tellus eu non. Eleifend congue ut varius quis donec id semper nisl vitae. Duis duis elit venenatis amet parturient in egestas sagittis augue. Augue quam amet facilisi penatibus in sit arcu.",
    image: "/images/svg/testimonial-innovaft.svg",
  },
  {
    name: "Sara Ahmed",
    role: "Marketing Lead",
    quote:
      "Lorem ipsum dolor sit amet consectetur. Id ullamcorper amet eu tellus eu non. Eleifend congue ut varius quis donec id semper nisl vitae. Duis duis elit venenatis amet parturient in egestas sagittis augue. Augue quam amet facilisi penatibus in sit arcu.",
    image: "/images/svg/testimonial-innovaft.svg",
  },
  {
    name: "John Smith",
    role: "Developer",
    quote:
      "Lorem ipsum dolor sit amet consectetur. Id ullamcorper amet eu tellus eu non. Eleifend congue ut varius quis donec id semper nisl vitae. Duis duis elit venenatis amet parturient in egestas sagittis augue. Augue quam amet facilisi penatibus in sit arcu.",
    image: "/images/svg/testimonial-innovaft.svg",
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
    <section className="w-full flex justify-center py-16 bg-white overflow-hidden">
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
        <div className="mb-6">
          <VideoCarousel />
        </div>

        {/* Bottom testimonial box */}
        <div className="bg-white rounded-[40px] p-5 md:p-6 lg:p-8 h-auto lg:h-[380px] border border-primary/40 shadow flex flex-col md:flex-row items-center justify-between gap-4 lg:gap-0 relative overflow-hidden">
          <Image
            src={testimonialbg}
            alt=""
            className="absolute right-0 bottom-0"
          />

          {/* Left Column */}
          <div className="flex flex-col max-w-[450px] w-full">
            <h3 className="text-xl md:text-2xl lg:text-[36px] font-medium mb-2 leading-[100%] text-mattBlack">
              What our students say about us?
            </h3>
            <p className="text-[#4F4F4F] mb-4 text-xs md:text-sm">
              Lorem ipsum dolor sit amet consectetur. Pharetra sed non senectus
              sed. Nisi ultrices ac mattis lacus. Imperdiet sit.
            </p>
            <div className="flex flex-col md:flex-row items-start py-2 gap-4 lg:gap-10">
              {/* Rating */}
              <div className="flex flex-col items-start max-w-[90px] w-full">
                <span className="text-lg md:text-xl lg:text-[26px] font-medium leading-tight text-mattBlack">
                  4.88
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
                <span className="text-lg md:text-xl lg:text-[24px] font-medium leading-tight text-mattBlack">
                  10K+
                </span>
                <span className="text-xs md:text-sm whitespace-nowrap text-[#4F4F4F]">
                  Happy People
                </span>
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
