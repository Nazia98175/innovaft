import Image from "next/image";
import React from "react";

import manWithLaptop from "../../../public/images/learn-hero-1.png";
import boyWithLaptop from "../../../public/images/learn-hero-2.png";
import girlWithCertificate from "../../../public/images/learn-hero-3.png";
import wavebg from "../../../public/images/learn-hero-4.png";
import verifyicon from "../../../public/images/svg/verify-icon.svg";

const StatsSection = () => {
  return (
    <div className="px-4 pb-8 md:pb-20 font-poppins max-w-[1138px] w-full mx-auto mt-10 z-10">
      {/* MOBILE layout */}
      <div className="flex flex-col gap-2 md:hidden">
        {/* Row with two images */}
        <div className="flex justify-between items-center gap-2">
          {/* Image 1: Man with laptop */}
          <div className="flex flex-col items-center w-1/2">
            <Image
              src={manWithLaptop}
              alt="Expert Mentors"
              className="w-full h-auto object-contain"
            />
            <div className="bg-white w-full mt-3 h-[90px] text-center flex flex-col justify-center items-center rounded-lg shadow-md">
              <p className="text-[22px] font-semibold text-mattBlack">15+</p>
              <p className="text-sm font-medium text-shadeGrey">
                Expert Mentors
              </p>
            </div>
          </div>

          {/* Image 2: Girl with certificate */}
          <div className="flex flex-col items-center w-1/2">
            <Image
              src={girlWithCertificate}
              alt="Student Satisfaction"
              className="w-full h-auto object-contain"
            />
            <div className="bg-white w-full mt-3 h-[90px] text-center flex flex-col justify-center items-center rounded-lg shadow-md">
              <p className="text-[22px] font-semibold text-mattBlack">6+</p>
              <p className="text-sm font-medium text-shadeGrey">
                Courses Offered
              </p>
            </div>
          </div>
        </div>

        {/* Row 2: Stats only */}
        <div className="grid grid-cols-2 gap-2">
          <div className="bg-white h-[90px] text-center flex flex-col justify-center items-center rounded-lg shadow-md">
            <p className="text-[22px] font-semibold text-mattBlack">19+</p>
            <p className="text-sm font-medium text-shadeGrey">
              Students Trained with Projects
            </p>
          </div>
          <div className="bg-white h-[90px] text-center flex flex-col justify-center items-center rounded-lg shadow-md">
            <p className="text-[22px] font-semibold text-mattBlack">100%</p>
            <p className="text-sm font-medium text-shadeGrey">
              Student Satisfaction
            </p>
          </div>
        </div>
      </div>

      {/* DESKTOP layout */}
      <div className="hidden md:grid grid-cols-2 lg:grid-cols-4 gap-3">
        {/* Column 1 */}
        <div className="flex flex-col items-center gap-5 w-full relative">
          <div className="w-full h-[303px] bg-gradient-to-b from-[#3A5AFF14] to-[#23369914] rounded-2xl overflow-hidden shadow-md">
            <Image
              src={verifyicon}
              alt="Verified"
              className="absolute -right-2 -top-3 md:-top-4 w-6 h-6 md:w-8 md:h-8 z-10"
            />
            <Image
              src={manWithLaptop}
              alt="Expert Mentors"
              fill
              className="absolute object-scale-down md:object-contain h-[40%] md:h-full -translate-y-[79px] lg:translate-y-[-30px] translate-x-[-20px] xl:translate-y-[-45px] lg:translate-x-[-20px]"
            />
          </div>
          <div className="bg-white w-full h-[90px] text-center flex flex-col justify-center items-center rounded-2xl shadow-md">
            <p className="text-[32px] font-semibold text-mattBlack">15+</p>
            <p className="text-lg font-medium text-shadeGrey">Expert Mentors</p>
          </div>
        </div>

        {/* Column 2 */}
        <div className="flex flex-col justify-end w-full">
          <div className="w-full h-[357px] bg-gradient-to-b from-[#3A5AFF14] to-[#23369914] rounded-2xl overflow-hidden relative shadow-md">
            <Image
              src={boyWithLaptop}
              alt="Courses"
              fill
              className="object-cover object-bottom"
            />
          </div>
        </div>

        {/* Column 3 */}
        <div className="flex flex-col items-center gap-5 w-full">
          <div className="bg-white w-full h-[90px] text-center flex flex-col justify-center items-center rounded-2xl shadow-md">
            <p className="text-[32px] font-semibold text-mattBlack">6+</p>
            <p className="text-lg font-medium text-shadeGrey">
              Courses Offered
            </p>
          </div>
          <div className="relative w-full h-[294px] bg-gradient-to-b from-[#3A5AFF14] to-[#23369914] rounded-2xl overflow-hidden shadow-md">
            <Image src={wavebg} alt="Students" fill className="object-cover" />
            <div className="absolute inset-0 flex flex-col justify-center items-center z-10 px-4 text-center">
              <p className="text-[32px] font-semibold text-mattBlack">19+</p>
              <p className="text-lg font-medium text-mattBlack">
                Students Trained with Projects
              </p>
            </div>
          </div>
        </div>

        {/* Column 4 */}
        <div className="flex flex-col items-center gap-5 w-full">
          <div className="w-full h-[303px] bg-gradient-to-b from-[#3A5AFF14] to-[#23369914] rounded-2xl overflow-hidden relative shadow-md">
            <Image
              src={girlWithCertificate}
              alt="Student Satisfaction"
              fill
              className="object-contain w-[80%] h-[80%] translate-x-[16px] lg:w-auto lg:h-auto lg:translate-x-2 lg:translate-y-[21px] xl:translate-y-[5px]"
            />
          </div>
          <div className="bg-white w-full h-[90px] text-center flex flex-col justify-center items-center rounded-2xl shadow-md">
            <p className="text-[32px] font-semibold text-mattBlack">100%</p>
            <p className="text-lg font-medium text-shadeGrey">
              Student Satisfaction
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatsSection;
