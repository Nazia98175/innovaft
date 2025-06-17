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
      className={`relative max-xxs:min-h-[202px] max-xs:min-h-[160px] max-xs:max-w-[500px] w-full lg:max-w-[400px] mx-auto sm:mx-0 rounded-[15px] group py-1 xs:py-4 cursor-pointer duration-300 hover:shadow-choose-box backdrop-blur-md border border-white/10 ${className}`}
      style={{
        background:
          "radial-gradient(circle at top right, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.02))",
        boxShadow:
          "0px 1px 2px rgba(255, 255, 255, 0.05), inset 0px 1px 1px rgba(255, 255, 255, 0.1)",
      }}
    >
      <div className="py-4 xs:py-8 px-3 relative z-20">
        <div className="flex relative justify-center items-center flex-col gap-3 xs:gap-4">
          {icon}
          <h2 className="text-[20px] leading-[1.2] text-center font-medium font-poppins text-white">
            {title}
          </h2>
          <p className="text-[#B2B2B2] text-[14px] text-center font-poppins font-raleway">
            {desc}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ChooseBox;
