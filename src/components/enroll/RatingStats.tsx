"use client";
import Link from "next/link";
import { StarIcon } from "../legal/common/AppIcons";
import { demoSocialLinks } from "../legal/common/Helper";
import { SmileIcon } from "../legal/common/Icons";

const RatingStats = () => (
  <div className="flex flex-col md:flex-row items-start justify-between gap-4 md:gap-0">
    <div className="flex items-start justify-between gap-10 md:gap-6 xl:gap-[57px]">
      <div className="flex flex-col items-start w-full">
        <span className="text-lg md:text-xl lg:text-custom-5xl font-medium !leading-[100%] tracking-normal text-mattBlack">
          4.9
        </span>
        <span className="text-xs md:text-sm !leading-[150%] whitespace-nowrap text-shadeGrey mb-1">
          Overall rating
        </span>
        <div className="flex gap-[5px]">
          {[...Array(5)].map((_, i) => (
            <StarIcon key={i} />
          ))}
        </div>
      </div>

      <div className="flex flex-col items-start max-w-[90px] w-full">
        <span className="text-lg md:text-xl lg:text-custom-5xl font-medium !leading-[100%] tracking-normal text-mattBlack">
          10+
        </span>
        <span className="text-xs md:text-sm !leading-[150%] whitespace-nowrap text-shadeGrey mb-1">
          Happy People
        </span>
        <SmileIcon />
      </div>
    </div>

    <div className="flex flex-row items-center gap-[2px] md:gap-3">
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
