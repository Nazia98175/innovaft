import React from "react";
import {
  FacebookIcon,
  InstaIcon,
  LinkedinIcon,
  StarIcon,
  TwitterIcon,
  WhatsappIcon,
  YoutubeIcon,
} from "../common/AppIcons";

const RatingStats = () => (
  <div className="flex flex-col md:flex-row items-start justify-between py-2 gap-4 md:gap-0">
    {/* Rating */}
    <div className="flex items-start justify-between gap-10 md:gap-6">
      <div className="flex flex-col items-start max-w-[90px] w-full">
        <span className="text-lg md:text-xl lg:text-[26px] font-medium leading-tight text-mattBlack">
          4.88
        </span>
        <span className="text-xs md:text-sm whitespace-nowrap text-[#4F4F4F] mb-1">
          Overall rating
        </span>
        <div className="flex gap-1">
          {[...Array(5)].map((_, i) => (
            <StarIcon key={i} />
          ))}
        </div>
      </div>

      {/* Happy People */}
      <div className="flex flex-col items-start max-w-[90px] w-full ml-0 md:ml-6">
        <span className="text-lg md:text-xl lg:text-[24px] font-medium leading-tight text-mattBlack">
          10K+
        </span>
        <span className="text-xs md:text-sm whitespace-nowrap text-[#4F4F4F] mb-1">
          Happy People
        </span>
        <div>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 64 64"
            width="22"
            height="22"
            fill="none"
          >
            <circle cx="32" cy="32" r="30" fill="#FDB022" />
            <circle cx="22" cy="24" r="4" fill="#000000" />
            <circle cx="42" cy="24" r="4" fill="#000000" />
            <path
              d="M26 40c2.5 4 9.5 4 12 0"
              stroke="#000000"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    </div>

    {/* Social Icons */}
    <div className="flex flex-row items-center gap-[2px] md:gap-3 ml-0 md:ml-8">
      <a
        href="https://www.instagram.com/innovaft.co/"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Follow us on Instagram"
        className="transform transition duration-300 hover:scale-110 hover:animate-float cursor-pointer"
      >
        <InstaIcon />
      </a>

      <a
        href="https://youtube.com/@innovaft?si=1xZ7PIJpeCXPVmX8"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Subscribe to our YouTube channel"
        className="transform transition duration-300 hover:scale-110 hover:animate-float cursor-pointer"
      >
        <YoutubeIcon />
      </a>

      <a
        href="https://www.linkedin.com/company/innovaft"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Connect with us on LinkedIn"
        className="transform transition duration-300 hover:scale-110 hover:animate-float cursor-pointer"
      >
        <LinkedinIcon />
      </a>

      <a
        href="https://wa.me/919114244000"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="transform transition duration-300 hover:scale-110 hover:animate-float cursor-pointer"
      >
        <WhatsappIcon />
      </a>

      <a
        href="https://www.facebook.com/profile.php?id=61572956934556"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Visit us on Facebook"
        className="transform transition duration-300 hover:scale-110 hover:animate-float cursor-pointer"
      >
        <FacebookIcon />
      </a>

      <a
        href="https://x.com/InnovaftCo"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Follow us on Twitter"
        className="transform transition duration-300 hover:scale-110 hover:animate-float cursor-pointer"
      >
        <TwitterIcon />
      </a>
    </div>
  </div>
);

export default RatingStats;
