import Image from "next/image";
import React from "react";
import arrowVector from "../../../public/images/arrow vector.png";
import leftellipse from "../../../public/images/hero-left-ellipse.png";
import rightellipse from "../../../public/images/hero-right-ellipse.png";
import Link from "next/link";
import { HeadingIcon } from "../common/AppIcons";
import CommonButton from "../common/CommonButton";
import herocss from "../../../public/images/svg/hero-css.svg";
import herofigma from "../../../public/images/svg/hero-figma.svg";
import herojs from "../../../public/images/svg/hero-js.svg";

const Hero = () => {
  return (
    <section className="relative overflow-visible px-4 sm:px-6 lg:px-8 mt-20">
      {/* Background Ellipses */}
      <div className="max-w-[1138px] w-full mx-auto relative">
        <Image
          className="absolute -left-[0%] -top-18 md:left-[0%] md:top-20 sm:left-[5%] sm:top-16 w-[67px] md:w-[85.35px] h-[67px] md:h-[85.35px]"
          src={herocss}
          alt="CSS Icon"
          width={85.35}
          height={85.35}
        />

        <Image
          className="absolute z-11 -right-[0%] -top-18 md:right-[5%] md:top-40 sm:right-[5%] sm:top-[20%] w-[60px] md:w-[78px] h-[60px] md:h-[78px]"
          src={herofigma}
          alt="Figma Icon"
          width={78}
          height={78}
        />

        <Image
          className="hidden md:block absolute right-[28%] -top-20 md:right-[20%] md:-top-16 sm:right-[10%] sm:-top-12 w-[60px] md:w-[78px] h-[60px] md:h-[78px]"
          src={herojs}
          alt="JS Icon"
          width={78}
          height={78}
        />
      </div>

      <Image
        className="absolute left-0 top-1/4 w-24 sm:w-32 md:w-40 blur-md"
        src={leftellipse}
        alt="Left Ellipse"
      />
      <Image
        className="absolute right-0 top-1/2 w-24 sm:w-32 md:w-40 blur-md"
        src={rightellipse}
        alt="Right Ellipse"
      />
      {/* Text Content */}
      <div className="max-w-[800px] mx-auto text-center z-10 relative">
        <p className="text-mattBlack text-sm md:text-lg font-medium mb-2">
          Learn. Design. Develop.
        </p>

        {/* Animated Highlight Lines */}
        <div className="inline-block relative">
          <h1 className="text-[36px] sm:text-[56px] md:text-[70px] lg:text-[84px] font-semibold leading-[100%] text-mattBlack relative">
            Build{" "}
            <span className="bg-gradient-to-t from-[#0923AD] to-primary bg-clip-text text-transparent">
              Your
            </span>
            <br />
            <span className="bg-gradient-to-t from-[#0923AD] to-primary bg-clip-text text-transparent">
              Future
            </span>{" "}
            <span className="text-[#151515]">in Tech</span>
            <span className="absolute left-[22px] sm:left-10 md:left-12 lg:left-16 -top-[24px] sm:-top-[20px] md:-top-[22px] lg:-top-[20px] text-primary text-2xl">
              <HeadingIcon />
            </span>
          </h1>
        </div>

        {/* CTA Button */}
        <Link href="/book-free-demo-now">
          <CommonButton
            text="Book Free Demo"
            className="mx-auto mt-4 md:mt-6"
          />
        </Link>
      </div>
    </section>
  );
};

export default Hero;
