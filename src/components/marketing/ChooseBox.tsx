import React from "react";
import { SpecializedIcon } from "../common/MainIcons";

const ChooseBox = () => {
  return (
    <div className="relative max-sm:max-w-[400px] w-full lg:max-w-[400px] mx-auto sm:mx-0 rounded-[15px] group py-4 overflow-hidden cursor-pointer">
      <img
        src="/images/png/choose_box_bg.png"
        className="absolute top-0 left-0 w-full h-full z-10"
        alt=""
      />
      <div className="absolute transition-all duration-300 ease-in-out group-hover:scale-100 scale-0 group-hover:translate-y-[-50%] translate-y-[-130%] top-0 z-[11] left-0 w-full h-full rounded-full bg-[#3552E7] blur-[100px] opacity-60"></div>
      <div className="py-8 px-2 relative z-20">
        <div className="flex relative justify-center items-center flex-col gap-4">
          <SpecializedIcon />
          <h2 className="text-[20px] leading-[1.2] text-center font-medium font-poppins text-white">
            Specialized Expertise
          </h2>
          <p className="text-[#B2B2B2] text-[14px] text-center font-poppins font-raleway">
            Our team is highly skilled in advanced programming languages, modern
            frameworks, and robust database systems.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ChooseBox;
