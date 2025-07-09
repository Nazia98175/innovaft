"use client";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import Image from "next/image";
import { useRef, useEffect } from "react";
import leftellipse from "/public/images/left-vector.png";
import rightellipse from "/public/images/right-vector.png";
import { CssIcon, FigmaIcon, HtmlIcon, NextJsIcon } from "../common/MainIcons";
import Link from "next/link";
import CommonButton from "../common/CommonButton";

gsap.registerPlugin(useGSAP);

interface TechSectionProps {
  isLoaderComplete?: boolean;
}

const TechSection = ({ isLoaderComplete = true }: TechSectionProps) => {
  const containerRef = useRef(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const hasAnimatedRef = useRef(false);

  useGSAP(
    () => {
      // Only animate when loader is complete
      if (!isLoaderComplete || hasAnimatedRef.current) return;
      hasAnimatedRef.current = true;

      // Set initial states
      // gsap.set('.navbar', {
      //   y: -50,
      //   opacity: 0,
      // })

      gsap.set(".skills-icons", {
        scale: 0,
        opacity: 0,
      });

      gsap.set(".middle-content > *", {
        y: 20,
        opacity: 0,
      });

      // Set up SVG paths
      if (svgRef.current) {
        const paths = svgRef.current.querySelectorAll("path");
        paths.forEach((path) => {
          const length = (path as SVGPathElement).getTotalLength();
          gsap.set(path, {
            strokeDasharray: length,
            strokeDashoffset: length,
          });
        });
      }

      // Create master timeline with no delay since loader handles timing
      const masterTL = gsap.timeline();

      // 1. Animate Navbar first
      // masterTL.to('.navbar', {
      //   y: 0,
      //   opacity: 1,
      //   duration: 0.7,
      //   ease: 'power3.out',
      // })

      // 2. Animate SVG paths - longer and smoother
      if (svgRef.current) {
        masterTL.to(
          "path",
          {
            strokeDashoffset: 0,
            duration: 1.4,
            ease: "power2.out",
          },
          "-=0.4" // Start before navbar finishes
        );
      }

      // 3. Animate tech icons - slightly longer with more stagger
      masterTL.to(
        ".skills-icons",
        {
          scale: 1,
          opacity: 1,
          duration: 0.7,
          ease: "back.out(1.5)",
          stagger: 0.08,
        },
        "-=1.0" // Start earlier but with longer duration
      );

      // 4. Animate middle content - smoother with more stagger
      masterTL.to(
        ".middle-content > *",
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: "power2.out",
          stagger: 0.08,
        },
        "-=0.9" // Overlap but give more breathing room
      );
    },
    { scope: containerRef, dependencies: [isLoaderComplete] }
  );

  return (
    <div ref={containerRef}>
      <section className="relative overflow-visible px-4 sm:px-6 lg:px-8">
        <div className="relative max-lg:max-w-[640px] mx-auto">
          <div className="absolute z-10 bg-white-fade left-1/2 translate-x-[-50%] top-[-50px] sm:top-[-100px] h-[100px] sm:h-[170px] w-screen"></div>
          <div className="max-w-[866px] relative z-0 translate-y-[-50px] sm:translate-y-[-100px] mx-auto justify-center">
            <svg
              ref={svgRef}
              className="w-full max-w-[350px] sm:max-w-[500px] md:max-w-[700px] lg:max-w-full mx-auto"
              viewBox="0 0 863 204"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M515 2C545.5 57 573 145.5 686 198.5" stroke="black" />
              <path
                d="M492.532 2C484.532 52.3333 482.032 161 529.532 199"
                stroke="black"
              />
              <path d="M461.5 2C461.5 58 441.3 170 402.5 198" stroke="black" />
              <path d="M436 1C373.5 124.5 303.5 173.5 257 198" stroke="black" />
              <path d="M405.5 2C208.5 208 140.5 90 0.5 203.5" stroke="black" />
              <path d="M534 1.5C757 220 749.5 73.5 862 198.5" stroke="black" />
            </svg>

            {/* Mobile-optimized icon positions */}
            <div className="skills-icons absolute rounded-full overflow-hidden shadow-c1 z-30 bottom-[-15px] sm:bottom-[-30px] md:bottom-[-40px] lg:bottom-[-30px] -left-1 sm:-left-2.5 md:-left-5 lg:left-[-20px] w-[35px] h-[35px] sm:w-[52px] sm:h-[52px]">
              <FigmaIcon className="w-full h-full" />
            </div>
            <div className="skills-icons absolute rounded-full overflow-hidden shadow-c1 z-30 bottom-[-15px] sm:bottom-[-30px] md:bottom-[-40px] lg:bottom-[-30px] left-[65px] sm:left-[150px] md:left-[160px] lg:left-[230px] w-[35px] h-[35px] sm:w-[52px] sm:h-[52px]">
              <CssIcon className="w-full h-full" />
            </div>
            <div className="skills-icons absolute rounded-full overflow-hidden shadow-c1 z-30 bottom-[-15px] sm:bottom-[-30px] md:bottom-[-40px] lg:bottom-[-30px] left-[130px] sm:left-[43%] md:left-[370px] w-[35px] h-[35px] sm:w-[52px] sm:h-[52px]">
              <HtmlIcon className="w-full h-full" />
            </div>
            <div className="skills-icons absolute rounded-full overflow-hidden shadow-c1 z-30 bottom-[-15px] sm:bottom-[-30px] md:bottom-[-40px] lg:bottom-[-30px] left-[195px] sm:left-[56%] md:left-[490px] w-[35px] h-[35px] sm:w-[52px] sm:h-[52px]">
              <Image
                height={52}
                width={52}
                src={"/images/svg/js-icon.svg"}
                alt="js-icon"
                unoptimized
                className="w-full h-full"
              />
            </div>
            <div className="skills-icons absolute rounded-full overflow-hidden shadow-c1 z-30 bottom-[-15px] sm:bottom-[-30px] md:bottom-[-40px] lg:bottom-[-30px] right-[65px] sm:left-[600px] lg:left-[660px] w-[35px] h-[35px] sm:w-[52px] sm:h-[52px]">
              <NextJsIcon className="w-full h-full" />
            </div>
            <div className="skills-icons absolute rounded-full overflow-hidden shadow-c1 z-30 bottom-[-15px] sm:bottom-[-30px] md:bottom-[-40px] lg:bottom-[-30px] right-0 sm:left-[74%] md:left-[40%] lg:left-[830px] w-[35px] h-[35px] sm:w-[52px] sm:h-[52px]">
              <Image
                height={52}
                width={52}
                src={"/images/svg/tailwind-css.svg"}
                alt="tailwind-icon"
                unoptimized
                className="w-full h-full"
              />
            </div>
          </div>
        </div>

        <Image
          className="absolute left-0 top-1/4 w-24 sm:w-32 md:w-40 hidden md:block"
          src={leftellipse}
          alt="left ellipse"
        />
        <Image
          className="absolute right-0 top-1/2 w-24 sm:w-32 md:w-40 hidden md:block"
          src={rightellipse}
          alt="right ellipse"
        />

        <div className="middle-content max-w-[751px] pb-12 sm:pb-12 mx-auto text-center z-10 relative pt-4 sm:pt-8 md:pt-12">
          <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold text-[#151515] tracking-tight leading-[1.1] sm:leading-[1]">
            Learn. Build. Launch <br />
            <span className="bg-gradient-to-t from-darkprimary to-[#3A5AFF] bg-clip-text text-transparent">
              with Innovaft
            </span>
          </h1>

          <p className="text-[#4F4F4F] text-sm sm:text-base md:text-lg mt-3 sm:mt-4 md:mt-5 max-w-[90%] sm:max-w-[599px] mx-auto leading-[1.4] sm:leading-[1.3]">
            From creating standout websites to empowering future tech talent —
            Innovaft blends expertise, innovation, and mentorship to deliver
            real results.
          </p>

          <Link href="/request-a-call">
            <CommonButton
              text="Request a Call"
              className="mx-auto mt-4 sm:mt-6 md:mt-8 font-semibold text-[12px] sm:text-[14px] md:text-base lg:text-lg px-4 py-2 sm:px-6 sm:py-3"
            />
          </Link>

          <p className="mt-2 sm:mt-2.5 text-[#4F4F4F] text-xs sm:text-sm md:text-base font-normal">
            No consultation fee. Talk to our experts today.
          </p>
        </div>
      </section>
    </div>
  );
};

export default TechSection;
