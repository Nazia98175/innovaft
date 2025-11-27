import React from "react";
import arrowVector from "/public/images/arrow-vector.png";
import Image from "next/image";

interface ButtonProps {
  text: string;
  onClick?: () => void;
  className?: string;
  noShadow?: boolean;
}

const CommonButton: React.FC<ButtonProps> = ({
  text,
  onClick,
  className,
  noShadow = false,
}) => {
  return (
    <button
      onClick={onClick}
      className={`bg-gradient-to-t from-darkprimary to-primary cursor-pointer text-white px-8 py-4 rounded-full font-semibold text-sm md:text-base transition flex items-center hover:scale-105 duration-300 border border-[#92A3FF] ${
        noShadow
          ? ""
          : "customShadogw shadow-[0_4px_16px_0_rgba(35,54,153,0.60)]"
      } ${className ?? ""}`}
    >
      {text}
      <span className="ms-2.5">
        <Image src={arrowVector} alt="arrow" width={14} height={11} />
      </span>
    </button>
  );
};

export default CommonButton;
