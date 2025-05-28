import Image from "next/image";
import React from "react";
import businessimg from "../../../public/images/svg/business-icon.svg";

const BusinessHours = () => (
  <div className="max-w-full bg-[#EDF0FF] h-[161px] p-2 md:p-4 flex justify-end">
    <div className="max-w-full xl:max-w-[473px] w-full flex justify-between gap-0 md:gap-[52px] items-center">
      <div className=" flex flex-col items-start">
        <h4 className="font-medium leading-[120%] text-mattBlack text-lg md:text-[22px] mb-4">
          Business Hours
        </h4>
        <ul className="text-sm md:text-base text-shadeGrey font-medium leading-[100%] space-y-3 md:space-y-2">
          <li>Monday - Friday: 10:00 AM to 7:00 PM</li>
          <li>Saturday: 10:00 AM to 2:00 PM</li>
          <li>Sunday: Closed</li>
        </ul>
      </div>
      <Image src={businessimg} alt="" />
    </div>
  </div>
);

export default BusinessHours;
