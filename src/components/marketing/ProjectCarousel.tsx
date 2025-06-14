"use client";
import { useRef, useState } from "react";
import Image from "next/image";
import {
  ExploreArrow,
  FigmaIcon,
  CSSIcon,
  HTMLIcon,
  PrevChevron,
  NextChevron,
} from "../common/Icons";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import Link from "next/link";

const projects = [
  {
    id: 1,
    title: "Zeel AI A Business Growth",
    image: "/images/project-carousel-1.png",
    tech: [FigmaIcon, CSSIcon, HTMLIcon],
    delivery: "Three Days Delivered Time",
  },
  {
    id: 2,
    title: "NextUp CRM Dashboard",
    image: "/images/project-carousel-2.png",
    tech: [FigmaIcon, CSSIcon, HTMLIcon],
    delivery: "Five Days Delivered Time",
  },
  {
    id: 3,
    title: "Creative Campaign",
    image: "/images/project-carousel-2.png",
    tech: [FigmaIcon, CSSIcon, HTMLIcon],
    delivery: "Two Days Delivered Time",
  },
  {
    id: 4,
    title: "Prepare Future",
    image: "/images/project-carousel-1.png",
    tech: [FigmaIcon, CSSIcon, HTMLIcon],
    delivery: "Four Days Delivered Time",
  },
];

const TechIcon = ({ Icon }: { Icon: React.ElementType }) => (
  <div
    className="w-[32px] md:w-[48px] h-[32px] md:h-[48px] rounded-full flex items-center justify-center shadow-[0_6px_12px_rgba(0,0,0,0.06)] relative"
    style={{
      background:
        "linear-gradient(315deg, #FEFEFE 13.29%, #FBFBFB 45.11%, #F2F2F2 69.15%, #E7E7E7 84%)",
    }}
  >
    <div className="absolute inset-0 rounded-full border-[6px] border-white z-0" />
    <div className="relative z-10 flex items-center justify-center">
      <Icon />
    </div>
  </div>
);

const ProjectCarousel = () => {
  const swiperRef = useRef<any>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  return (
    <div id="portfolio" className="relative overflow-visible">
      <Image
        src="/images/carousel-vector.png"
        alt="vector"
        width={307}
        height={356}
        className="absolute z-0 -top-20 right-0 pointer-events-none"
      />

      <section className="py-12 md:py-16 px-4  max-w-[1184px] mx-auto  z-10 font-poppins relative overflow-visible">
        {/* Header */}
        <div className="flex justify-between items-center md:mb-8 flex-wrap gap-4">
          <div>
            <h2 className="flex flex-col font-semibold text-mattBlack leading-[120%] heading-title">
              Recent Work
              <span className="bg-gradient-to-t from-[#0923AD] to-[#3A5AFF] bg-clip-text text-transparent">
                We’re Proud Of
              </span>
            </h2>
            <p className="text-shadeGrey max-w-[550px] mt-2 text-sm md:text-base">
              Real products. Real clients. Real impact. We build custom
              websites, dashboards, e-commerce stores, SaaS platforms, and more.
            </p>
          </div>
          <Link href="/book-a-free-demo">
            <button
              className=" gap-2 max-xs:w-fit xs:max-w-[212px] w-full text-white px-6 py-3 max-xs:text-sm font-bold button"
              style={{
                boxShadow:
                  "0px 2px 1px 0px #FFFFFF40 inset, 0px -4px 2px 0px #00000040 inset, 0px 0px 1px 4px #FFFFFF1A",
              }}
            >
              Explore More <ExploreArrow />
            </button>
          </Link>
        </div>

        {/* Carousel with Navigation Buttons */}
        <div className="relative w-full max-w-[1148px] overflow-visible">
          {/* Prev Button */}
          <button
            onClick={() => swiperRef.current?.slidePrev()}
            disabled={currentIndex === 0}
            className={`absolute -left-2 top-1/2 -translate-y-1/2 z-10 p-3 rounded-full transition cursor-pointer hover:scale-105 border
              ${
                currentIndex === 0
                  ? "bg-white border-primary text-primary"
                  : "bg-[radial-gradient(circle_at_center,_#0923AD,_#3A5AFF)] text-white border-transparent"
              }
            `}
          >
            <PrevChevron isWhite={currentIndex !== 0} />
          </button>

          {/* Next Button */}
          <button
            onClick={() => swiperRef.current?.slideNext()}
            disabled={currentIndex >= projects.length - 2}
            className={`absolute -right-2 top-1/2 -translate-y-1/2 z-10 p-3 rounded-full transition cursor-pointer hover:scale-105 border
              ${
                currentIndex >= projects.length - 2
                  ? "bg-white border-primary text-primary"
                  : "bg-[radial-gradient(circle_at_center,_#0923AD,_#3A5AFF)] text-white border-transparent"
              }
            `}
          >
            <NextChevron isWhite={currentIndex < projects.length - 2} />
          </button>

          {/* Swiper Carousel */}
          <Swiper
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
            }}
            onSlideChange={(swiper) => setCurrentIndex(swiper.activeIndex)}
            modules={[Navigation]}
            spaceBetween={24}
            loop={false}
            breakpoints={{
              0: { slidesPerView: 1 },
              640: { slidesPerView: 1 },
              768: { slidesPerView: 1 },
              1024: { slidesPerView: 2 },
            }}
            className=" w-full"
          >
            {projects.map((project) => (
              <SwiperSlide
                key={project.id}
                className="w-full !overflow-visible"
              >
                <div className="bg-white rounded-2xl w-full h-auto md:h-[511px] shadow-[0_6px_20px_rgba(0,0,0,0.06)] px-4 py-4 transition cursor-pointer transform hover:scale-102 mt-5 mb-5">
                  <Image
                    src={project.image}
                    alt={project.title}
                    width={800}
                    height={600}
                    className="rounded-[8px] object-cover w-full sm:h-[361px]"
                  />
                  <div className="flex justify-between mt-4 items-center">
                    <h3 className="font-semibold text-base md:text-lg lg:text-[22px] leading-[120%] text-mattBlack">
                      {project.title}
                    </h3>
                    <div className="flex gap-2 md:gap-4">
                      {project.tech.map((IconComponent, i) => (
                        <TechIcon key={i} Icon={IconComponent} />
                      ))}
                    </div>
                  </div>
                  <div className="mt-3 inline-flex items-center gap-2 bg-[#F4F4F4] pl-1 pr-3 py-1 rounded-full text-xs md:text-sm lg:text-base text-shadeGrey">
                    <span className="bg-[#EAEAEA] rounded-full w-6 h-6 text-center text-xs font-bold leading-6 text-mattBlack">
                      3
                    </span>
                    {project.delivery}
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>
    </div>
  );
};

export default ProjectCarousel;
