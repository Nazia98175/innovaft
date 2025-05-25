import React from "react";
import {
  FacebookIcon,
  InstaIcon,
  LinkedinIcon,
  StarIcon,
  TwitterIcon,
  WhatsappIcon,
  YoutubeIcon,
} from "../Common/App";

const RatingStats = () => (
  <div className="flex flex-col md:flex-row items-start justify-between py-2 gap-4 md:gap-0">
    {/* Rating */}
    <div className="flex flex-col items-start max-w-[90px] w-full">
      <span className="text-[28px] font-bold leading-tight text-[#151515]">
        4.88
      </span>
      <span className="text-xs text-gray-500 mb-1">Overall rating</span>
      <div className="flex gap-1">
        {[...Array(5)].map((_, i) => (
          <StarIcon key={i} />
        ))}
      </div>
    </div>

    {/* Happy People */}
    <div className="flex flex-col items-start max-w-[90px] w-full ml-0 md:ml-6">
      <span className="text-[24px] font-bold leading-tight text-[#151515]">
        10K+
      </span>
      <span className="text-xs text-gray-500">Happy People</span>
    </div>

    {/* Social Icons */}
    <div className="flex flex-row items-center gap-1 md:gap-3 ml-0 md:ml-8">
      <InstaIcon />
      <YoutubeIcon />
      <LinkedinIcon />
      <WhatsappIcon />
      <FacebookIcon />
      <TwitterIcon />
    </div>
  </div>
);

export default RatingStats;
