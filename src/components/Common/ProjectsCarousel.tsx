"use client";
import React, { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import { projects } from "@/components/Helper/TechCardData";
import Image from "next/image";

// Define types for refs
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
      className="slider cursor-grab active:scale-[0.97] scale-100 transition-all duration-200 ease-linear max-w-full mx-[25px] overflow-x-hidden pb-10"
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
        className="slides flex will-change-transform"
      >
        {projects.map((obj, idx) => (
          <div
            key={idx}
            className="w-[450px] active:scale-[0.96] group transition-all duration-200 ease-linear h-[450px] mr-[15px] aspect-video relative"
          >
            <Image
              src={obj.image}
              alt={obj.title}
              fill
              className="object-cover pointer-events-none"
            />
          </div>
        ))}
      </motion.div>
    </div>
  );
};

export default ProjectsCarousel;
