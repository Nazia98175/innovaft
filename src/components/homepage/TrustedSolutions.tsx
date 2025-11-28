import React from "react";
import { trustedsolutionsData } from "./Helper";
import CommonButton from "../common/CommonButton";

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
        <h4 className="text-2xl max-w-[251px] md:text-3xl xl:text-[32px] font-quickSand leading-[125%] font-semibold text-white">
          {title}
        </h4>

        {/* Description */}
        <p className="paragraph-text !text-[#B2B2B2] leading-[160%] max-w-[324px] w-full">
          {description}
        </p>
      </div>
    </div>
  );
};

const TrustedSolutions: React.FC = () => {
  return (
    <section className="relative w-full bg-gradient-to-b from-slate-900 to-slate-950 py-16 md:py-24 lg:py-32 px-4">
      <div className="max-w-[1140px] mx-auto w-full">
        {/* Header Section */}
        <div className="text-center mb-12 md:mb-16 lg:mb-20">
          <h2 className="section-heading text-white mb-4 md:mb-6">
            Trusted Solutions
          </h2>
          <p className="paragraph-text max-w-[566px] mx-auto !text-[#B2B2B2]">
            Expert IT solutions to elevate your business and digital presence.
            We measure our success by your growth, delivering innovative
            solutions that support your goals, vision, and long-term digital
            impact.
          </p>
        </div>

        {/* Solutions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-16 gap-x-6 mb-12 md:mb-16">
          {trustedsolutionsData.map((solution, index) => (
            <SolutionCard
              key={index}
              icon={solution.icon}
              title={solution.title}
              description={solution.description}
            />
          ))}
        </div>

        {/* CTA Button */}
        <div className="flex justify-center">
          <CommonButton
            text="Let’s Get Started"
            className="mx-auto my-3 md:my-4 font-semibold text-[12px] sm:text-[14px] md:text-base lg:text-lg px-4 py-2 sm:px-6 sm:py-3"
          />
        </div>
      </div>
    </section>
  );
};

export default TrustedSolutions;
