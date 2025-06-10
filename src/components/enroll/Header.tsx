import Link from "next/link";
import React from "react";
import { BackArrow } from "../legal/common/AppIcons";
// import { FiArrowLeft } from "react-icons/fi";

const Header: React.FC = () => (
  <header className="w-full py-8 flex flex-col items-center relative">
    {/* Back Arrow */}
    <Link
      href="/learn"
      className="absolute left-2 md:left-1/20 top-10 w-5 md:w-10 h-5 md:h-10 rounded-full border flex items-center justify-center hover:bg-gray-100 transition"
      aria-label="Go back"
    >
      <BackArrow />
    </Link>

    {/* Title */}
    <h1 className="text-[36px] md:text-[40px] lg:text-[48px] font-semibold text-center text-mattBlack">
      Book a Free <span className="text-primary">Demo</span>
    </h1>
    <p className="mt-2 text-[#4F4F4F] text-center text-sm md:text-base max-w-xl">
      Learn UI/UX Design, Coding, and Soft Skills from Industry Experts.
    </p>
  </header>
);

export default Header;
