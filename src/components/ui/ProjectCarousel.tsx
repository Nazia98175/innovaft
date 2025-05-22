"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import {
  ExploreArrow,
  NextChevron,
  PrevChevron,
  FigmaIcon,
  CSSIcon,
  HTMLIcon,
} from "../common/Icons";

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
  {
    id: 5,
    title: "Effortless System",
    image: "/images/project-carousel-1.png",
    tech: [FigmaIcon, CSSIcon, HTMLIcon],
    delivery: "Two Days Delivered Time",
  },
  {
    id: 6,
    title: "Scalable Infra",
    image: "/images/project-carousel-2.png",
    tech: [FigmaIcon, CSSIcon, HTMLIcon],
    delivery: "One Day Delivered Time",
  },
];

const ProjectCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(2);

  useEffect(() => {
    const updateVisibleCount = () => {
      if (window.innerWidth < 768) setVisibleCount(1);
      else if (window.innerWidth < 1024) setVisibleCount(1);
      else setVisibleCount(2);
    };

    updateVisibleCount();
    window.addEventListener("resize", updateVisibleCount);
    return () => window.removeEventListener("resize", updateVisibleCount);
  }, []);

  const totalSlides = Math.ceil(projects.length / visibleCount);

  const prev = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  const next = () => {
    if (currentIndex < totalSlides - 1) {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  const displayedProjects = projects.slice(
    currentIndex * visibleCount,
    currentIndex * visibleCount + visibleCount
  );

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

  return (
    <div className="relative">
      <Image
        src="/images/carousel-vector.png"
        alt="vector"
        width={307}
        height={356}
        className="absolute z-0 -top-20 right-0"
      />
      <section className="py-16 px-4 max-w-[1184px] mx-auto bg-transparent overflow-visible relative z-10 font-poppins">
        {/* Header */}
        <div className="flex justify-between items-center mb-8 flex-wrap gap-4">
          <div>
            <h2 className="text-[36px] md:text-[40px] lg:text-[48px] font-semibold text-mattBlack leading-[120%]">
              See What{" "}
              <span className="bg-gradient-to-t from-[#0923AD] to-[#3A5AFF] bg-clip-text text-transparent">
                We’ve Built
              </span>
            </h2>
            <p className="text-shadeGrey mt-2 text-sm md:text-base">
              A quick look at our impactful and beautifully designed solutions.
            </p>
          </div>
          <button
            className="bg-gradient-to-t from-[#0923AD] to-[#3A5AFF] flex items-center justify-center cursor-pointer gap-2 max-w-[212px] w-full h-[55px] text-white px-6 py-3 rounded-full font-bold transition duration-200 ease-in-out hover:scale-105 transform-gpu will-change-transform"
            style={{
              boxShadow: `0px 2px 1px 0px #FFFFFF40 inset, 0px -4px 2px 0px #00000040 inset, 0px 0px 1px 4px #FFFFFF1A`,
            }}
          >
            Explore More <ExploreArrow />
          </button>
        </div>

        {/* Carousel */}
        <div className="relative flex items-center">
          {/* Left Arrow */}
          <button
            onClick={prev}
            disabled={currentIndex === 0}
            className={`absolute -left-4 top-1/2 -translate-y-1/2 z-10 p-3 rounded-full transition cursor-pointer hover:scale-105 border
    ${
      currentIndex === 0
        ? "bg-white border-blue-600 text-blue-600"
        : "bg-[radial-gradient(circle_at_center,_#0923AD,_#3A5AFF)] text-white border-transparent"
    }
  `}
          >
            <PrevChevron isWhite={currentIndex !== 0} />
          </button>

          {/* Cards */}
          <div
            className={`grid gap-6 w-full ${
              visibleCount === 1 ? "grid-cols-1" : "lg:grid-cols-2"
            }`}
          >
            {displayedProjects.map((project) => (
              <div
                key={project.id}
                className="bg-white rounded-2xl max-w-full xl:max-w-[559px] w-full h-auto md:h-[511px] shadow-[0px_2px_75.9px_0px_#0000001A] px-2 py-3 md:px-4 md:py-4 transition cursor-pointer transform hover:scale-105"
              >
                <Image
                  src={project.image}
                  alt={project.title}
                  width={800}
                  height={600}
                  className="rounded-[8px] object-cover w-full h-[361px]"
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

                <div className="mt-3 inline-flex items-center gap-2  bg-[#F4F4F4] pl-1 pr-3 py-1 rounded-full text-xs md:text-sm lg:text-base  text-shadeGrey">
                  <span className="bg-[#EAEAEA] rounded-full w-6 h-6 text-center text-xs font-bold leading-6 text-mattBlack">
                    3
                  </span>
                  {project.delivery}
                </div>
              </div>
            ))}
          </div>

          {/* Right Arrow */}
          <button
            onClick={next}
            disabled={currentIndex === totalSlides - 1}
            className={`absolute -right-3 top-1/2 -translate-y-1/2 z-10 p-3 rounded-full transition cursor-pointer hover:scale-105 border
    ${
      currentIndex === totalSlides - 1
        ? "bg-white border-blue-600 text-blue-600"
        : "bg-[radial-gradient(circle_at_center,_#0923AD,_#3A5AFF)] text-white border-transparent"
    }
  `}
          >
            <NextChevron isWhite={currentIndex !== totalSlides - 1} />
          </button>
        </div>
      </section>
    </div>
  );
};

export default ProjectCarousel;
