import React from "react";
interface SolutionCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}
const SolutionCard: React.FC<SolutionCardProps> = ({
  icon,
  title,
  description,
}) => {
  return (
    <div className="group relative">
      <div className="flex flex-col gap-4 xl:gap-[18px] items-start rounded-lg transition-all duration-300">
        {/* Icon Container */}
        <div className="p-2 rounded-lg bg-[linear-gradient(230deg,_rgba(110,255,255,0.16)_-7.97%,_rgba(73,144,244,0.16)_114.24%)] transition-colors duration-300 h-[50px] w-[50px] flex justify-center items-center">
          {icon}
        </div>

        {/* Title */}
        <h4 className="text-xl md:text-2xl max-w-[251px] lg:text-3xl xl:text-[32px] font-quickSand leading-[125%] font-semibold text-white">
          {title}
        </h4>

        {/* Description */}
        <p className="paragraph-text !text-palladium leading-[160%] max-w-[324px] w-full">
          {description}
        </p>
      </div>
    </div>
  );
};

export default SolutionCard;
