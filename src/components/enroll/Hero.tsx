import Image from "next/image";
import React from "react";
import arrowVector from "../../../public/images/arrow vector.png";
import leftellipse from "../../../public/images/hero-left-ellipse.png";
import rightellipse from "../../../public/images/hero-right-ellipse.png";
import { HeadingIcon } from "../Common/App";
import Link from "next/link";

const Hero = () => {
  return (
    <section className="relative overflow-visible px-4 sm:px-6 lg:px-8 mt-20">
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
      <div className="max-w-[800px] mx-auto text-center z-10 relative">
        <p className="text-[#4F4F4F] text-base sm:text-lg font-medium mb-2">
          Learn. Design. Develop.
        </p>

        {/* Animated Highlight Lines */}
        <div className="inline-block relative">
          <h1 className="text-[36px] sm:text-[56px] md:text-[70px] lg:text-[84px] font-semibold leading-[100%] text-[#151515] relative">
            Build{" "}
            <span className="bg-gradient-to-t from-[#0923AD] to-[#3A5AFF] bg-clip-text text-transparent">
              Your
            </span>
            <br />
            <span className="bg-gradient-to-t from-[#0923AD] to-[#3A5AFF] bg-clip-text text-transparent">
              Future
            </span>{" "}
            <span className="text-[#151515]">in Tech</span>
            <span className="absolute left-[22px] sm:left-10 md:left-12 lg:left-16 -top-[24px] sm:-top-[20px] md:-top-[22px] lg:-top-[20px]  text-[#3A5AFF] text-2xl">
              <HeadingIcon />
            </span>
          </h1>
        </div>

        {/* CTA Button */}
        <Link href="/enroll-now">
          <button className="mt-6 sm:mt-8 bg-gradient-to-t from-[#0923AD] to-[#3A5AFF] cursor-pointer text-white px-8 py-3 rounded-full font-semibold text-sm sm:text-base md:text-lg transition flex items-center mx-auto hover:scale-105 duration-200">
            Book Free Demo
          </button>
        </Link>
      </div>
    </section>
  );
};

export default Hero;
