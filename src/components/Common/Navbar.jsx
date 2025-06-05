"use client";
import Link from "next/link";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import logo from "../../../public/images/svg/logo.svg";
import CommonButton from "./CommonButton";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  // Prevent body scroll when menu is open
  useEffect(() => {
    document.body.classList.toggle("overflow-hidden", isOpen);
    return () => {
      document.body.classList.remove("overflow-hidden");
    };
  }, [isOpen]);

  const navData = [
    {
      title: "Home",
      link: "/",
    },
    {
      title: "About",
      link: "#about",
    },
    {
      title: "Services",
      link: "#services",
    },
    {
      title: "Portfolio",
      link: "#portfolio",
    },
    {
      title: "Blog",
      link: "/",
    },
  ];
  return (
    <>
      {/* Top Navbar */}
      <div className="flex items-center justify-between py-4 px-4 md:px-6 xl:px-[150px] relative z-50 bg-transparent max-w-[1440px] w-full mx-auto">
        {/* Logo */}
        <div className="cursor-pointer">
          <Image
            className="h-auto w-[150px] md:w-[209px]"
            src={logo}
            alt="Company logo"
          />
        </div>

        {/* Desktop Navigation */}
        <div className="gap-7 items-center hidden lg:flex">
          {navData.map((obj, idx) => (
            <Link
              key={idx}
              className="font-normal text-[16px] text-[#4F4F4F] hover:text-primary transition duration-200"
              href={obj.link}
            >
              {obj.title}
            </Link>
          ))}
        </div>

        {/* Join Now Button (Desktop Only) */}
        <Link href="/book-free-demo-now">
          <CommonButton
            text="Join Now"
            className="lg:flex hidden text-center"
          />
        </Link>

        {/* Hamburger Button */}
        <div
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden z-50 cursor-pointer flex items-center justify-center h-12 w-12"
          role="button"
          tabIndex={0}
        >
          <div className="relative w-6 h-6">
            {/* Top Line */}
            <span
              className={`absolute left-0 w-full h-[2px] bg-black transition-all duration-300 ease-in-out ${
                isOpen ? "rotate-45 top-1/2" : "top-[6px]"
              }`}
            />
            {/* Middle Line */}
            <span
              className={`absolute left-0 w-full h-[2px] bg-black transition-all duration-300 ease-in-out ${
                isOpen ? "opacity-0 top-1/2" : "top-[12px] opacity-100"
              }`}
            />
            {/* Bottom Line */}
            <span
              className={`absolute left-0 w-full h-[2px] bg-black transition-all duration-300 ease-in-out ${
                isOpen ? "-rotate-45 top-1/2" : "top-[18px]"
              }`}
            />
          </div>
        </div>
      </div>

      {/* Full-Screen Slide-in Menu */}
      <div
        className={`fixed inset-0 z-40 bg-white transform transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col items-start justify-start pt-24 px-6 gap-0 text-left min-h-screen">
          {["Home", "About", "Services", "Portfolio", "Blogs"].map((text) => (
            <Link
              key={text}
              href="#"
              onClick={() => setIsOpen(false)}
              className="w-full py-4 text-lg font-medium text-[#333] hover:text-primary transition duration-200 border-b border-[#B2B2B2]/40"
            >
              {text}
            </Link>
          ))}

          {/* <div className="w-full flex justify-end mt-6">
            <Link href="/book-free-demo-now" onClick={() => setIsOpen(false)}>
              <CommonButton text="Join Now" />
            </Link>
          </div> */}
        </div>
      </div>
    </>
  );
};

export default Navbar;
