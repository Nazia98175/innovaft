"use client";
import Image from "next/image";
import React, { useRef } from "react";
import arrowVector from "../../../public/images/arrow vector.png";
import leftellipse from "../../../public/images/left vector.png";
import rightellipse from "../../../public/images/right vector.png";
import { CssIcon, FigmaIcon, HtmlIcon, NextJsIcon } from "../common/MainIcons";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
gsap.registerPlugin(useGSAP);
const TechSection = () => {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const containerRef = useRef(null);
  useGSAP(
    () => {
      if (!svgRef.current) return;

      // Select all path elements inside the SVG
      const paths = svgRef.current.querySelectorAll("path");

      const tl = gsap.timeline();

      paths.forEach((path) => {
        const length = (path as SVGPathElement).getTotalLength();

        gsap.set(path, {
          strokeDasharray: length,
          strokeDashoffset: length,
        });

        // Add each path animation to timeline (one after another)
        tl.to(
          path,
          {
            strokeDashoffset: 0,
            duration: 3.5,
            delay: 0.2,
            ease: "expo.out",
          },
          "same"
        );
      });
      const d = document.querySelectorAll(".skills-icons");
      console.log(d);
      tl.fromTo(
        ".skills-icons",
        {
          scale: 0,
          opacity: 0,
        },
        {
          scale: 1,
          opacity: 1,
          duration: 2,
          ease: "elastic.out(1,0.4)",
          stagger: 0.07,
        },
        "-=2"
      );
    },
    { scope: containerRef }
  );
  return (
    <section
      ref={containerRef}
      className="relative min-h-screen overflow-visible px-4 sm:px-6 lg:px-8"
    >
      <div className="absolute z-10 bg-white-fade left-0 top-[-100px] h-[170px] w-full"></div>
      <div className="max-w-[866px] relative z-0 translate-y-[-100px] mx-auto hidden lg:flex justify-center">
        <svg
          ref={svgRef}
          className="md:w-[700px] lg:w-full"
          viewBox="0 0 863 204"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            className="path"
            d="M515 2C545.5 57 573 145.5 686 198.5"
            stroke="black"
          />
          <path
            className="path"
            d="M492.532 2C484.532 52.3333 482.032 161 529.532 199"
            stroke="black"
          />
          <path
            className="path"
            d="M461.5 2C461.5 58 441.3 170 402.5 198"
            stroke="black"
          />
          <path
            className="path"
            d="M436 1C373.5 124.5 303.5 173.5 257 198"
            stroke="black"
          />
          <path d="M405.5 2C208.5 208 140.5 90 0.5 203.5" stroke="black" />
          <path
            className="path"
            d="M534 1.5C757 220 749.5 73.5 862 198.5"
            stroke="black"
          />
        </svg>

        <div className="skills-icons absolute rounded-full overflow-hidden shadow-c1 z-30 lg:bottom-[-30px] bottom-[-40px] md:left-[38px] lg:left-[-20px]">
          <FigmaIcon />
        </div>
        <div className="skills-icons absolute rounded-full overflow-hidden shadow-c1 z-30 bottom-[-40px] lg:bottom-[-30px] md:left-[240px] lg:left-[230px]">
          <CssIcon />
        </div>
        <div className="skills-icons absolute rounded-full overflow-hidden shadow-c1 z-30 md:bottom-[-40px] lg:bottom-[-30px] md:left-[370px]">
          <HtmlIcon />
        </div>
        <div className="skills-icons absolute rounded-full overflow-hidden shadow-c1 z-30 md:bottom-[-40px] lg:bottom-[-30px] md:left-[490px]">
          <NextJsIcon />
        </div>
        <div className="skills-icons absolute rounded-full overflow-hidden shadow-c1 z-30 md:bottom-[-40px] lg:bottom-[-30px] left-[600px] lg:left-[660px]">
          <HtmlIcon />
        </div>
        <div className="skills-icons absolute rounded-full overflow-hidden shadow-c1 z-30 md:bottom-[-40px] lg:bottom-[-30px] left-[740px] lg:left-[830px]">
          <CssIcon />
        </div>
      </div>

      {/* Background Ellipses */}
      <Image
        className="absolute left-0 top-1/4 w-24 sm:w-32 md:w-40"
        src={leftellipse}
        alt="left ellipse"
      />
      <Image
        className="absolute right-0 top-1/2 w-24 sm:w-32 md:w-40"
        src={rightellipse}
        alt="right ellipse"
      />

      {/* Text Content */}
      <div className="max-w-[751px] pt-[210px] lg:pt-0 mx-auto text-center z-10 relative">
        <h1 className="text-[36px] tracking-tight leading-[1] sm:text-[48px] md:text-[60px] font-semibold text-[#151515]">
          Learn. Build. Launch <br />
          <span className="bg-gradient-to-t from-[#0923AD] to-[#3A5AFF] bg-clip-text text-transparent">
            with Innovaft
          </span>
        </h1>

        <p className="text-[#4F4F4F] text-base sm:text-lg md:text-[18px] mt-4 sm:mt-5 max-w-[599px] mx-auto leading-[1.3]">
          From creating standout websites to empowering future tech talent —
          Innovaft blends expertise, innovation, and mentorship to deliver real
          results.
        </p>

        <button className="mt-6 sm:mt-8 px-6 py-3 font-semibold text-[14px] md:text-base lg:text-[18px]  button mx-auto">
          Get Started with Innovaft
          <span className="ms-2.5">
            <Image src={arrowVector} alt="arrow" width={14} height={11} />
          </span>
        </button>

        <p className="mt-2.5 text-[#4F4F4F] text-sm sm:text-base font-normal">
          No consultation fee. Talk to experts today.
        </p>
      </div>
    </section>
  );
};

export default TechSection;
