import React from "react";
import arrowVector from "/public/images/arrow-vector.png";
import Image from "next/image";

interface ButtonProps {
  text: string;
  onClick?: () => void;
  className?: string;
  noShadow?: boolean; // new prop to disable shadow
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
      className={`bg-gradient-to-t from-[#0923AD] to-primary cursor-pointer text-white px-8 py-4 rounded-full font-bold text-sm md:text-base transition flex items-center hover:scale-105 duration-300 ${
        noShadow ? "" : "customShadow"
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
