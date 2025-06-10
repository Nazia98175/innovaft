"use client";
import { projects } from "@/components/Helper/TechCardData";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useRef, useState } from "react";

type SliderRef = HTMLDivElement | null;
type SlidesRef = HTMLDivElement | null;

const ProjectsCarousel: React.FC = () => {
  const sliderRef = useRef<SliderRef>(null);
  const slidesRef = useRef<SlidesRef>(null);

  const [sliderWidth, setSliderWidth] = useState<number>(0);
  const [slidesWidth, setSlidesWidth] = useState<number>(0);

  const slideMarginRight = 15;
  const totalSlidesMarginRight = slideMarginRight * projects.length;

  useEffect(() => {
    const measureSliderWidth = () => {
      if (sliderRef.current) {
        setSliderWidth(sliderRef.current.clientWidth);
      }
    };

    const measureSlidesWidth = () => {
      if (slidesRef.current) {
        const slidesNode = slidesRef.current.childNodes;
        const slidesArr = Array.from(slidesNode) as HTMLDivElement[];
        const slidesSumWidth = slidesArr.reduce(
          (acc, node) => acc + (node as HTMLDivElement).clientWidth,
          0
        );
        setSlidesWidth(slidesSumWidth);
      }
    };

    measureSliderWidth();
    measureSlidesWidth();

    window.addEventListener("resize", measureSliderWidth);
    window.addEventListener("resize", measureSlidesWidth);

    return () => {
      window.removeEventListener("resize", measureSliderWidth);
      window.removeEventListener("resize", measureSlidesWidth);
    };
  }, [projects.length]);

  return (
    <div
      ref={sliderRef}
      className="slider cursor-grab active:scale-[0.97] scale-100 transition-all duration-200 ease-linear max-w-full overflow-x-hidden ps-4"
    >
      <motion.div
        drag="x"
        dragConstraints={{
          left: -(slidesWidth - sliderWidth + totalSlidesMarginRight),
          right: 0,
        }}
        draggable
        dragElastic={0.2}
        dragTransition={{ bounceDamping: 18 }}
        ref={slidesRef}
        className="slides flex will-change-transform flex gap-4 sm:gap-6 pt-5 pb-10"
      >
        {projects.map((project) => (
          <div
            key={project.id}
            className={`flex-shrink-0 max-sm:w-[85vw] sm:w-[450px] md:w-[500px] rounded-[16px] bg-white shadow-light-grey`}
          >
            <div className="w-full aspect-video relative">
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover pointer-events-none"
              />
            </div>
            <div className="pt-6 px-4 pb-4">
              <div className="flex items-center gap-2 mb-3 flex-wrap">
                <span
                  className={`text-[10px] font-semibold px-2 py-1 rounded-full flex items-center gap-[5px] ${
                    project.status === "FINAL"
                      ? "bg-limeGreen text-mattBlack"
                      : "bg-darkYellow text-mattBlack"
                  }`}
                >
                  <svg width="6" height="6" viewBox="0 0 6 6" fill="none">
                    <circle
                      cx="3.0879"
                      cy="3.01783"
                      r="2.52198"
                      fill="#151515"
                    />
                  </svg>
                  {project.status}
                </span>
                <Link href="#" className="text-[10px] cursor-pointer font-semibold text-shadeGrey bg-lightGrey px-2 py-1 rounded-[25px]">
                  WEBSITE
                </Link>
                <span className="text-[10px] font-semibold text-shadeGrey bg-lightGrey px-2 py-1 rounded-[25px]">
                  {project.date}
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-semibold text-mattBlack mt-2">
                {project.title}
              </h3>
              <p className="text-base font-normal text-shadeGrey mt-2">
                {project.description}
              </p>
            </div>
          </div>
        ))}
      </motion.div>
    </div>
  );
};

export default ProjectsCarousel;
