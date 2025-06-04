import Image from "next/image";
import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import manWithLaptop from "../../../public/images/learn-hero-1.png";
import boyWithLaptop from "../../../public/images/learn-hero-2.png";
import girlWithCertificate from "../../../public/images/learn-hero-3.png";
import wavebg from "../../../public/images/learn-hero-4.png";
import verifyicon from "../../../public/images/svg/verify-icon.svg";

gsap.registerPlugin(ScrollTrigger);

const StatsSection = () => {
  const bgRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(bgRef.current, {
        y: 50,
        opacity: 0,
        duration: 2,
        delay: 0.5,
        ease: "power3.out",
        scrollTrigger: {
          trigger: bgRef.current,
          start: "top 80%",
          toggleActions: "play none none none",
        },
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={bgRef}
      className="px-4 pb-8 md:pb-20 font-poppins max-w-[1138px] w-full mx-auto mt-10 z-10"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
        {/* Column 1 */}
        <div className="flex flex-col items-center gap-5 w-full relative">
          <div className=" w-full h-[303px] bg-gradient-to-b from-[#3A5AFF14] to-[#23369914] rounded-2xl overflow-hidden shadow-md">
            <Image
              src={verifyicon}
              alt="Verified"
              className="absolute -right-1 md:right-10 lg:-right-2 -top-3 md:-top-4 w-6 h-6 md:w-8 md:h-8 z-10"
            />
            <Image
              src={manWithLaptop}
              alt="Expert Mentors"
              fill
              className="absolute object-scale-down md:object-contain h-[40%] md:h-full -translate-y-[79px] lg:translate-y-[-30px] translate-x-[-20px] xl:translate-y-[-45px] lg:translate-x-[-20px]"
            />
          </div>
          <div className="bg-white w-full h-[90px] text-center flex flex-col justify-center items-center rounded-2xl shadow-md">
            <p className="text-[32px] font-semibold text-black">15+</p>
            <p className="text-lg font-medium text-gray-500">Expert Mentors</p>
          </div>
        </div>

        {/* Column 2 */}
        <div className="flex flex-col justify-end w-full">
          <div className="w-full h-[357px] bg-gradient-to-b from-[#3A5AFF14] to-[#23369914] rounded-2xl overflow-hidden relative shadow-md">
            <Image
              src={boyWithLaptop}
              alt="Courses"
              fill
              className="object-cover object-bottom"
            />
          </div>
        </div>

        {/* Column 3 */}
        <div className="flex flex-col items-center gap-5 w-full">
          <div className="bg-white w-full h-[90px] text-center flex flex-col justify-center items-center rounded-2xl shadow-md">
            <p className="text-[32px] font-semibold text-black">6+</p>
            <p className="text-lg font-medium text-gray-500">Courses Offered</p>
          </div>
          <div className="relative w-full h-[294px] bg-gradient-to-b from-[#3A5AFF14] to-[#23369914] rounded-2xl overflow-hidden shadow-md">
            <Image src={wavebg} alt="Students" fill className="object-cover" />
            <div className="absolute inset-0 flex flex-col justify-center items-center z-10 px-4 text-center">
              <p className="text-[32px] font-semibold text-black">19+</p>
              <p className="text-lg font-medium text-gray-500">
                Students Trained with Projects
              </p>
            </div>
          </div>
        </div>

        {/* Column 4 */}
        <div className="flex flex-col items-center gap-5 w-full">
          <div className="w-full h-[303px] bg-gradient-to-b from-[#3A5AFF14] to-[#23369914] rounded-2xl overflow-hidden relative shadow-md">
            <Image
              src={girlWithCertificate}
              alt="Student Satisfaction"
              fill
              className="object-contain w-[80%] h-[80%] translate-x-[16px] lg:w-auto lg:h-auto lg:translate-x-2 lg:translate-y-[21px] xl:translate-y-[5px]"
            />
          </div>
          <div className="bg-white w-full h-[90px] text-center flex flex-col justify-center items-center rounded-2xl shadow-md">
            <p className="text-[32px] font-semibold text-black">100%</p>
            <p className="text-lg font-medium text-gray-500">
              Student Satisfaction
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatsSection;
