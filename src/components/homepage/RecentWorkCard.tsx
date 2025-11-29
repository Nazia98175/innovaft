import Image from "next/image";
import React from "react";
import { ArrowRightIcon } from "../common/Icons";

// 1️⃣ Create a Type for the slide object
interface RecentWorkSlide {
  img: string;
  title: string;
  subtitle: string;
  desc: string;
}

// 2️⃣ Add typing to the component props
interface RecentWorkCardProps {
  slide: RecentWorkSlide;
}

const RecentWorkCard: React.FC<RecentWorkCardProps> = ({ slide }) => {
  return (
    <div className="recent-work-card p-4 rounded-[20px] max-w-[400px]">
      <div className="relative w-full rounded-xl h-auto overflow-hidden shadow-[0_4px_16px_0_rgba(0,0,0,0.32)]">
        <Image
          src={slide.img}
          alt={slide.title}
          width={432}
          height={230}
          className="object-cover rounded-xl"
        />

        <div className="absolute py-3 px-4 bg-[linear-gradient(180deg,_rgba(255,255,255,0.00)_14.52%,_rgba(255,255,255,0.24)_100%)] backdrop-blur-md bottom-0 left-0 w-full h-fit">
          <div className="flex text-white justify-between items-center">
            <div>
              <h4 className="text-xs font-poppins">{slide.title}</h4>
              <h5 className="text-[8px] mt-0.5 text-white/70 font-poppins font-medium capitalize tracking-wide">
                {slide.subtitle}
              </h5>
            </div>

            <button className="px-10 py-2 bg-white/25 rounded-full backdrop-blur-xs text-[10px] font-poppins font-semibold">
              Explore More
            </button>
          </div>
        </div>
      </div>

      <h3 className="mt-4 text-2xl font-quickSand font-bold text-mattBlack">
        {slide.title}
      </h3>

      <p className="text-mattBlack/70 font-poppins mt-2">{slide.desc}</p>

      <button className="flex items-center gap-2 hover:text-primary duration-300 text-mattBlack font-semibold font-poppins mt-4 cursor-pointer">
        Visit Now
        <ArrowRightIcon />
      </button>
    </div>
  );
};

export default RecentWorkCard;
