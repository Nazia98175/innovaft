import Link from "next/link";
import React from "react";
import { BackArrow } from "../common/AppIcons";

const Header: React.FC = () => (
  <header className="px-4 sm:px-6 lg:px-8">
    <div className="max-w-[1239px] w-full mx-auto">
      <div className="w-full pt-16 xs:pt-20 pb-10 xs:pb-14 flex flex-col items-center relative">
        <Link
          href="/"
          className="absolute left-0 top-4 xs:top-6 w-7 md:w-[45px] h-7 md:h-[45px] rounded-full border flex items-center justify-center hover:bg-gray-100 transition"
          aria-label="Go back"
        >
          <BackArrow />
        </Link>
        <h1 className="text-3xl xs:text-4xl md:text-5xl font-semibold tracking-normal !leading-[120%] text-mattBlack relative text-center">
          Book a Free <span className="text-primary">Demo</span>
        </h1>
        <p className="mt-2 max-xs:max-w-[300px] text-shadeGrey !leading-[150%] font-normal text-center text-sm md:text-base">
          Learn UI/UX Design, Coding, and Soft Skills from Industry Experts.
        </p>
      </div>
    </div>
  </header>
);

export default Header;
