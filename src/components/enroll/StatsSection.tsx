import Image from "next/image";
import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import manWithLaptop from "../../../public/images/learn-hero-1.png";
import boyWithLaptop from "../../../public/images/learn-hero-2.png";
import girlWithCertificate from "../../../public/images/learn-hero-3.png";
import wavebg from "../../../public/images/learn-hero-4.png";
import verifyicon from "../../../public/images/svg/verify-icon.svg";
import { fillOffset } from "framer-motion";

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
      className="px-4 pb-20 font-poppins max-w-[1138px] w-full mx-auto mt-10 z-10"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 xl:gap-6 relative">
        {/* Column 1: Image + Text */}
        <div className="flex flex-col justify-between gap-5 relative max-w-[267px] w-full">
          <Image src={verifyicon} alt="" className="absolute -right-2 -top-4" />
          <div className="max-w-[267px] w-full h-[303px] bg-[linear-gradient(180deg,_rgba(58,90,255,0.08)_0%,_rgba(35,54,153,0.08)_100%)] rounded-2xl overflow-hidden shadow-[0px_4px_18.3px_0px_#00000014]">
            <Image
              src={manWithLaptop}
              alt="Team"
              fill
              className="absolute -translate-y-[41px] -translate-x-5 object-contain "
            />
          </div>
          <div className="bg-white max-w-[267px] w-full h-[90px] text-center flex flex-col justify-center items-center rounded-2xl shadow-[0px_4px_18.3px_0px_#00000014]">
            <p className="text-[32px] font-semibold text-black">15+</p>
            <p className="text-lg font-medium text-gray-500">Expert Mentors</p>
          </div>
        </div>

        {/* Column 2: Text + Image */}
        <div className="flex flex-col justify-end gap-5 relative">
          <div className="max-w-[267px] w-full h-[357px] bg-[linear-gradient(180deg,_rgba(58,90,255,0.08)_0%,_rgba(35,54,153,0.08)_100%)] rounded-2xl overflow-hidden relative group shadow-[0px_4px_18.3px_0px_#00000014]">
            <Image
              src={boyWithLaptop}
              alt="Courses"
              fill
              className="object-cover object-bottom group"
            />
          </div>
        </div>

        {/* Column 3: Text (bg image) + Text */}
        <div className="flex flex-col justify-between gap-5 relative">
          <div className="bg-white max-w-[267px] w-full h-[90px] text-center flex flex-col justify-center items-center rounded-2xl shadow-[0px_4px_18.3px_0px_#00000014]">
            <p className="text-[32px] font-semibold text-black">6+</p>
            <p className="text-lg font-medium text-gray-500">Courses Offered</p>
          </div>
          <div className="relative max-w-[267px] w-full h-[294px] bg-[linear-gradient(180deg,_rgba(58,90,255,0.08)_0%,_rgba(35,54,153,0.08)_100%)] rounded-2xl overflow-hidden group shadow-[0px_4px_18.3px_0px_#00000014]">
            <Image
              src={wavebg}
              alt="Students"
              fill
              className="object-cover group"
            />

            <div className="absolute inset-0 flex flex-col justify-center items-center z-10 ">
              <p className="text-[32px] font-semibold text-black">19+</p>
              <p className="text-lg font-medium text-gray-500 text-center">
                Students Trained with Projects
              </p>
            </div>
          </div>
        </div>

        {/* Column 4: Image + Text */}
        <div className="flex flex-col justify-between gap-5 relative">
          <div className="max-w-[267px] w-full h-[303px] bg-[linear-gradient(180deg,_rgba(58,90,255,0.08)_0%,_rgba(35,54,153,0.08)_100%)] rounded-2xl overflow-hidden shadow-[0px_4px_18.3px_0px_#00000014]">
            <Image
              src={girlWithCertificate}
              alt="Joined"
              fill
              className="object-contain lg:translate-y-[-30px] xl:translate-y-[-46px] translate-x-4 xl:translate-x-8 w-[80%] lg:w-auto h-[80%] lg:h-auto"
            />
          </div>
          <div className="bg-white max-w-[267px] w-full h-[90px] text-center flex flex-col justify-center items-center rounded-2xl shadow-[0px_4px_18.3px_0px_#00000014]">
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
