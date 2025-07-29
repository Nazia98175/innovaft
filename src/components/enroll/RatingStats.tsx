"use client";
import Link from "next/link";
import { StarIcon } from "../common/AppIcons";
import { demoSocialLinks } from "../common/Helper";
import { SmileIcon } from "../common/Icons";

const RatingStats = () => (
  <div className="flex max-sm:flex-wrap flex-row items-start justify-between gap-3 md:gap-5">
    <div className="flex items-start justify-between gap-6 max-w-[290px] xs:max-w-[255px] w-full">
      <div className="flex flex-col items-start w-fit">
        <span className="text-xl xs:text-2xl lg:text-custom-5xl font-medium !leading-[100%] tracking-normal text-mattBlack">
          4.9
        </span>
        <span className="text-sm !leading-[150%] whitespace-nowrap text-shadeGrey mb-1">
          Overall rating
        </span>
        <div className="flex gap-[5px]">
          {[...Array(5)].map((_, i) => (
            <StarIcon key={i} />
          ))}
        </div>
      </div>

      <div className="flex flex-col items-start w-fit">
        <span className="text-xl xs:text-2xl lg:text-custom-5xl font-medium !leading-[100%] tracking-normal text-mattBlack">
          10+
        </span>
        <span className="text-sm !leading-[150%] whitespace-nowrap text-shadeGrey mb-1">
          Happy People
        </span>
        <SmileIcon />
      </div>
    </div>

    <div className="flex flex-row items-center max-xs:w-full max-xs:justify-between max-xs:max-w-full gap-[2px] md:gap-3">
      {demoSocialLinks.map(({ href, label, icon }, idx) => (
        <Link
          key={idx}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          className="transform transition duration-300 hover:scale-110 hover:animate-float cursor-pointer"
        >
          {icon}
        </Link>
      ))}
    </div>
  </div>
);

export default RatingStats;
