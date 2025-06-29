"use client";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import Image from "next/image";
import { useRef } from "react";
import leftellipse from "/public/images/left-vector.png";
import rightellipse from "/public/images/right-vector.png";
import { CssIcon, FigmaIcon, HtmlIcon, NextJsIcon } from "../common/MainIcons";
import Link from "next/link";
import CommonButton from "../common/CommonButton";

gsap.registerPlugin(useGSAP);

const TechSection = () => {
  const containerRef = useRef(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const hasAnimatedRef = useRef(false);

  useGSAP(() => {
    if (hasAnimatedRef.current) return;
    hasAnimatedRef.current = true;

    // Create master timeline
    const masterTL = gsap.timeline();

    // 1. Animate Navbar first
    masterTL.from(".navbar", {
      y: -50,
      opacity: 0,
      duration: 0.8,
      ease: "power3.out"
    });

    // 2. Animate SVG paths
    if (svgRef.current) {
      const paths = svgRef.current.querySelectorAll("path");
      paths.forEach((path) => {
        const length = (path as SVGPathElement).getTotalLength();
        gsap.set(path, {
          strokeDasharray: length,
          strokeDashoffset: length,
        });
      });

      masterTL.add("svg-start", "+=0.2");
      masterTL.to(
        "path",
        {
          strokeDashoffset: 0,
          duration: 1.5,
          ease: "expo.out",
        },
        "svg-start"
      );
    }

    // 3. Animate tech icons
    masterTL.add("icons-start", "+=0.3");
    masterTL.fromTo(
      ".skills-icons",
      { scale: 0, opacity: 0 },
      {
        scale: 1,
        opacity: 1,
        duration: 0.8,
        ease: "elastic.out(1.2, 0.5)",
        stagger: 0.1,
      },
      "icons-start"
    );

    // 4. Animate middle content
    masterTL.add("content-start", "+=0.2");
    masterTL.fromTo(
      ".middle-content > *",
      { y: 20, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: "power2.out",
        stagger: 0.1,
      },
      "content-start"
    );

  }, { scope: containerRef });

  return (
    <div ref={containerRef}>


      <section className="relative overflow-visible px-4 sm:px-6 lg:px-8">
        <div className="relative max-lg:max-w-[640px] mx-auto">
          <div className="absolute z-10 bg-white-fade left-1/2 translate-x-[-50%] top-[-100px] h-[170px] w-screen"></div>
          <div className="max-w-[866px] relative z-0 translate-y-[-100px] mx-auto hidden sm:flex justify-center">
            <svg
              ref={svgRef}
              className="md:w-[700px] lg:w-full"
              viewBox="0 0 863 204"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M515 2C545.5 57 573 145.5 686 198.5" stroke="black" />
              <path d="M492.532 2C484.532 52.3333 482.032 161 529.532 199" stroke="black" />
              <path d="M461.5 2C461.5 58 441.3 170 402.5 198" stroke="black" />
              <path d="M436 1C373.5 124.5 303.5 173.5 257 198" stroke="black" />
              <path d="M405.5 2C208.5 208 140.5 90 0.5 203.5" stroke="black" />
              <path d="M534 1.5C757 220 749.5 73.5 862 198.5" stroke="black" />
            </svg>

            <div className="skills-icons absolute rounded-full overflow-hidden shadow-c1 z-30 lg:bottom-[-30px] bottom-[-30px] md:bottom-[-40px] -left-2.5 md:-left-5 lg:left-[-20px]">
              <FigmaIcon />
            </div>
            <div className="skills-icons absolute rounded-full overflow-hidden shadow-c1 z-30 bottom-[-30px] md:bottom-[-40px] lg:bottom-[-30px] left-[150px] md:left-[160px] lg:left-[230px]">
              <CssIcon />
            </div>
            <div className="skills-icons absolute rounded-full overflow-hidden shadow-c1 z-30 bottom-[-30px] md:bottom-[-40px] lg:bottom-[-30px] left-[43%] md:left-[370px]">
              <HtmlIcon />
            </div>
            <div className="skills-icons absolute rounded-full overflow-hidden shadow-c1 z-30 bottom-[-30px] md:bottom-[-40px] lg:bottom-[-30px] left-[56%] md:left-[490px]">
              {/* <NextJsIcon /> */}
              <Image
                height={52}
                width={52}
                src={"/images/svg/js-icon.svg"}
                alt="js-icon"
                unoptimized
              />
            </div>
            <div className="skills-icons absolute rounded-full overflow-hidden shadow-c1 z-30 bottom-[-30px] md:bottom-[-40px] lg:bottom-[-30px] left-[600px] lg:left-[660px]">
              <NextJsIcon />
            </div>
            <div className="skills-icons absolute rounded-full overflow-hidden shadow-c1 z-30 bottom-[-30px] md:bottom-[-40px] lg:bottom-[-30px] left-[74%] md:left-[40%] lg:left-[830px] size-[52px]">
              <Image
                height={52}
                width={52}
                src={"/images/svg/tailwind-css.svg"}
                alt="js-icon"
                unoptimized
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

        <div className="middle-content max-w-[751px] pb-16 md:pb-[100px] mx-auto text-center z-10 relative max-sm:py-12">
          <h1 className="text-4xl tracking-tight leading-[1] sm:text-5xl md:text-6xl font-semibold text-[#151515]">
            Learn. Build. Launch <br />
            <span className="bg-gradient-to-t from-[#0923AD] to-[#3A5AFF] bg-clip-text text-transparent">
              with Innovaft
            </span>
          </h1>

          <p className="text-[#4F4F4F] text-base sm:text-lg md:text-lg mt-4 sm:mt-5 max-w-[599px] mx-auto leading-[1.3]">
            From creating standout websites to empowering future tech talent —
            Innovaft blends expertise, innovation, and mentorship to deliver real
            results.
          </p>

          <Link href="/request-a-call">
            <CommonButton
              text="Request a Call"
              className="mx-auto mt-6 sm:mt-8 font-semibold text-[14px] md:text-base lg:text-lg"
            />
          </Link>

          <p className="mt-2.5 text-[#4F4F4F] text-sm sm:text-base font-normal">
            No consultation fee. Talk to experts today.
          </p>
        </div>
      </section>
    </div>
  );
};

export default TechSection;