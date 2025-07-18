import React from "react";
import { SpecializedIcon } from "../common/MainIcons";

const ChooseBox = ({
  className,
  title,
  desc,
  icon,
}: {
  icon: string;
  title: string;
  desc: string;
  className?: string;
}) => {
  return (
    <div
      className={`relative max-xs:min-h-[310px] max-xs:max-w-[500px] w-full lg:max-w-[400px] mx-auto sm:mx-0 rounded-xl group py-4 overflow-hidden cursor-pointer ${className}`}
    >
      <img
        src="/images/png/choose_box_bg.png"
        className="absolute top-0 left-0 w-full h-full z-10"
        alt="Choose Box Background"
      />
      <div className="absolute transition-all duration-300 ease-in-out group-hover:scale-100 scale-0 group-hover:translate-y-[-50%] translate-y-[-130%] top-0 z-[11] left-0 w-full h-full rounded-full bg-[#3552E7] blur-[100px] opacity-60"></div>
      <div className="py-4 xs:py-8 px-3 relative z-20">
        <div className="flex relative justify-center items-center flex-col gap-6">
          {icon}
          {/* <SpecializedIcon /> */}
          <h2 className="text-xl leading-[1.2] text-center font-medium font-poppins text-white">
            {title}
          </h2>
          <p className="text-[#B2B2B2] text-sm md:text-base text-center font-poppins font-raleway">
            {desc}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ChooseBox;
