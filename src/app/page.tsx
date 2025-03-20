"use client";
import {
  InnovaftIcon,
  SquareIcon,
  SquareIcon2,
  SquareIcon3,
  SquareIcon4,
  SquareIcon5,
} from "@/components/Common/Icons";
import Logo from "@/components/Common/Logo";
import PrimaryButton from "@/components/Common/PrimaryButton";
import SecondaryButton from "@/components/Common/SecondaryButton";
import Link from "next/link";
import React, { useEffect, useState } from "react";

const ComminSoonPage = () => {
  const [visible, setVisible] = useState({
    logo: false,
    title: false,
    description: false,
    buttons: false,
    shapes: false,
  });

  // Handle button clicks
  const handleClick = () => {
    alert("Button clicked!");
  };

  useEffect(() => {
    // Staggered animation sequence
    const timers = [
      setTimeout(() => setVisible((prev) => ({ ...prev, shapes: true })), 300),
      setTimeout(() => setVisible((prev) => ({ ...prev, logo: true })), 500),
      setTimeout(() => setVisible((prev) => ({ ...prev, title: true })), 900),
      setTimeout(
        () => setVisible((prev) => ({ ...prev, description: true })),
        1200
      ),
      setTimeout(
        () => setVisible((prev) => ({ ...prev, buttons: true })),
        1400
      ),
    ];

    // Clean up timers on unmount
    return () => timers.forEach((timer) => clearTimeout(timer));
  }, []);

  return (
    <section className="h-dvh text-center w-full overflow-hidden relative">
      {/* Animated background shapes */}
      <div
        className={`absolute top-0 left-0 transform xl:max-w-[289px] lg:max-w-[255px] md:max-w-[200px] max-w-[120px] w-full -translate-x-1/4 -translate-y-1/4 transition-all duration-700 !-z-10 pointer-events-none ${
          visible.shapes
            ? "opacity-100 translate-x-0 translate-y-0"
            : "opacity-0"
        }`}
      >
        <SquareIcon />
      </div>
      <div
        className={`absolute top-0 xl:max-w-[284px] lg:max-w-[250px] md:max-w-[200px] sm:max-w-[150px] max-w-[124px] w-full lg:right-[41.5%] right-[3%] transform -translate-x-1/2 -translate-y-1/4 transition-all duration-700 -z-10 pointer-events-none ${
          visible.shapes
            ? "opacity-100 translate-x-0 translate-y-0"
            : "opacity-0"
        }`}
      >
        <SquareIcon2 />
      </div>
      <div
        className={`absolute xl:max-w-[158px] max-w-[140px] w-full top-0 right-[15.5%] transform transition-all duration-700 -z-10 pointer-events-none lg:block hidden ${
          visible.shapes ? "opacity-100 scale-100" : "opacity-0 scale-0"
        }`}
      >
        <SquareIcon3 />
      </div>
      <div
        className={`absolute -bottom-full xl:max-w-[303px] -z-10 pointer-events-none lg:max-w-[250px] md:max-w-[200px] max-w-[190px] w-full right-1/2 transform -translate-y-1/4 transition-all duration-700 ${
          visible.shapes
            ? "opacity-100 sm:translate-x-0 translate-x-1/2 translate-y-0 bottom-0"
            : "opacity-0"
        }`}
      >
        <SquareIcon4 />
      </div>
      <div
        className={`absolute -z-10 pointer-events-none lg:max-w-[121px] md:max-w-[110px] max-w-[74px] w-full right-0 -bottom-full transform translate-x-0 -translate-y-1/4 transition-all duration-700 ${
          visible.shapes
            ? "opacity-100 -translate-x-1/4 translate-y-0 -right-1/2 bottom-0"
            : "opacity-0"
        }`}
      >
        <SquareIcon5 />
      </div>
      <div className="grid h-full w-full max-w-[1035px] mx-auto place-content-center px-4 relative z-20">
        <div className="grid text-center w-full grow no-scrollbar overflow-auto place-items-center">
          {/* Logo with animation */}
          <div
            className={`transition-all duration-700 transform  ${
              visible.logo
                ? "opacity-100 translate-y-0"
                : "opacity-0 -translate-y-4"
            }`}
          >
            <Logo />
          </div>
          {/* Heading with animation */}
          <h1
            className={`sm:mb-5 mb-2.5 sm:mt-[26px] mt-3 page-heading transition-all duration-700 transform relative ${
              visible.title
                ? "opacity-100 translate-y-0"
                : "opacity-0 -translate-y-12"
            }`}
          >
            We are launching {""}
            <div className="w-fit mx-auto relative">
              soon in Hisar!
              <span
                className={`absolute md:bottom-1 pointer-events-none transition-all duration-1000 transform bg-primary h-2 rounded-full w-full -z-10 left-0 md:h-2.5 ${
                  visible.title
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 -translate-y-48"
                }`}
              ></span>
            </div>
            <InnovaftIcon
              className={`absolute md:top-7 top-0 pointer-events-none transition-all duration-700 transform  ${
                visible.title
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 -translate-y-48"
              }`}
            />
          </h1>
          {/* Subheading with animation */}
          <h2
            className={`page-subheading transition-all duration-700 transform ${
              visible.description
                ? "opacity-100 translate-y-0"
                : "opacity-0 -translate-y-4"
            }`}
          >
            Innovaft is an innovative IT company driving digital transformation
            with cutting-edge solutions and seamless user experiences. As we
            launch in Hisar, we aim to empower businesses with technology-driven
            growth. We are also committed to shaping future tech professionals
            through hands-on training in Full Stack Development, UI/UX Design,
            and modern web technologies. If you're passionate about learning and
            want to be part of our training programs, fill out the form below to
            express your interest!
          </h2>
          <div
            className={`grid max-w-[481px] sm:grid-cols-2 gap-5 items-center md:mt-10 mt-5 transition-all w-full duration-700 transform ${
              visible.buttons
                ? "opacity-100 translate-y-0"
                : "opacity-0 -translate-y-4"
            }`}
          >
            <SecondaryButton className="w-full" onClick={handleClick}>
              Join Our Team
            </SecondaryButton>
            <PrimaryButton className="w-full" onClick={handleClick}>
              Get Early Access
            </PrimaryButton>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ComminSoonPage;
