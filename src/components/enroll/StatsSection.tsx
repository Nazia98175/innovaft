import Image from "next/image";
import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
// import firstframe from "../../../public/images/first-frame.png";
// import secondframe from "../../../public/images/second-frame.png";
// import thirdframe from "../../../public/images/third-frame.png";
import learnbg from "../../../public/images/svg/learn-hero-bg.svg";

gsap.registerPlugin(ScrollTrigger);

const StatsSection = () => {
  const bgRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(bgRef.current, {
        y: 50,
        opacity: 0,
        duration: 2,
        delay: 0.5, // 👈 add this line for a 0.5 second delay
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
    <div className="bg-transparent pb-5 md:pb-10 px-4 font-poppins relative overflow-visible z-10 max-w-[1138px] mx-auto mt-5 lg:mt-0">
      <div ref={bgRef}>
        <Image src={learnbg} alt="" />
      </div>
      {/* <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="flex flex-col sm:flex-row md:flex-col justify-between gap-5">
          <div className="max-w-full lg:max-w-[267px] w-full h-[303px] md:h-[196px] lg:h-[303px] bg-get-started rounded-2xl relative">
            <Image
              className="absolute -top-[18px] h-auto lg:h-[321px] z-10 object-cover"
              src={firstframe}
              alt=""
            />
          </div>
          <div className="max-w-full lg:max-w-[267px] text-center text-shadeGrey w-full h-[303px] md:h-[196px] lg:h-[90px] bg-white rounded-2xl p-0 md:p-[21px] flex flex-col items-center justify-center">
            <span className="text-[32px] font-semibold">11+</span>
            <p className="text-lg font-medium">Team Members</p>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row md:flex-col justify-between gap-5">
          <div className="max-w-full lg:max-w-[267px] text-shadeGrey text-center w-full h-[295px] md:h-[196px] lg:h-[98px] bg-white rounded-2xl p-0 md:p-[21px] flex flex-col items-center justify-center">
            <span className="text-[32px] font-semibold">8+</span>
            <p className="text-lg font-medium">Courses Provided</p>
          </div>
          <div className="max-w-full lg:max-w-[267px] w-full h-[295px] md:h-[196px] lg:h-[295px] bg-get-started rounded-2xl relative">
            <Image
              className="absolute h-auto lg:h-[323px] -left-1 -top-7 md:-top-9 lg:-top-7 z-10 object-fit"
              src={secondframe}
              alt=""
            />
          </div>
        </div>
        <div className="flex flex-col sm:flex-row md:flex-col justify-between gap-5">
          <div className="max-w-full lg:max-w-[267px] text-shadeGrey text-center w-full h-[196px] lg:h-[168px] bg-white rounded-2xl p-0 md:p-[21px] flex flex-col items-center justify-center">
            <span className="text-[32px] font-semibold">19+</span>
            <p className="text-lg font-medium">Students trained by us</p>
          </div>
          <div className="max-w-full lg:max-w-[267px] w-full h-[196px] lg:h-[225px] text-center bg-gradient-to-t from-[#0923AD] to-primary text-white rounded-2xl p-0 md:p-[21px] flex flex-col items-center justify-center">
            <span className="text-[32px] font-semibold">100%</span>
            <p className="text-lg font-medium">satisfied Students</p>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row md:flex-col justify-between gap-5">
          <div className="max-w-full lg:max-w-[267px] w-full h-[244px] md:h-[196px] lg:h-[244px] bg-get-started rounded-2xl relative overflow-visible">
            <Image
              className="absolute left-0 -top-[6px] md:-top-[55px] lg:-top-23 h-[250px] lg:h-[337px] z-10 object-cover "
              src={thirdframe}
              alt=""
            />
          </div>

          <div className="max-w-full lg:max-w-[267px] w-full h-[244px] md:h-[196px] lg:h-[149px] text-center text-shadeGrey bg-white rounded-2xl p-0 md:p-[21px] flex flex-col items-center justify-center">
            <span className="text-[32px] font-semibold">49+</span>
            <p className="text-lg font-medium">People Joined Us</p>
          </div>
        </div>
      </div> */}
    </div>
  );
};

export default StatsSection;
