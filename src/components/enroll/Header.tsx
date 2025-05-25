import Link from "next/link";
import React from "react";
import { BackArrow } from "../Common/App";
// import { FiArrowLeft } from "react-icons/fi";

const Header: React.FC = () => (
  <header className="w-full py-8 flex flex-col items-center relative">
    {/* Back Arrow */}
    <Link
      href="/hero"
      className="absolute left-6 top-1 w-10 h-10 rounded-full border flex items-center justify-center hover:bg-gray-100 transition"
      aria-label="Go back"
    >
      <BackArrow />
    </Link>

    {/* Title */}
    <h1 className="text-[36px] md:text-[40px] lg:text-[48px] font-semibold text-center">
      Enroll <span className="text-[#3A5AFF]">Now</span>
    </h1>
    <p className="mt-2 text-gray-500 text-center text-base max-w-xl">
      Learn UI/UX Design, Coding, and Soft Skills from Industry Experts.
    </p>
  </header>
);

export default Header;
