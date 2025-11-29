import React from "react";
import { trustedsolutionsData } from "./Helper";
import CommonButton from "../common/CommonButton";
import SolutionCard from "./SolutionCard";

const TrustedSolutions: React.FC = () => {
  return (
    <section className="relative w-full solution-bg pb-16 md:pb-24 lg:pb-32 px-4">
      <img
        className="object-cover"
        src="/images/new-home/solution-heading.webp"
        alt=""
      />
      <div className="max-w-[1140px] mx-auto w-full">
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
