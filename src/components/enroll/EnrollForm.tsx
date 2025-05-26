import React from "react";
import RatingStats from "./RatingStats";
import CourseSelect from "./CourseSelect";
import {
  AddressIcon,
  ContactIcon,
  EnvelopIcon,
  LocationIcon,
  NameIcon,
} from "../Common/App";

const EnrollForm = () => (
  <form className="bg-white max-w-full xl:max-w-[634px] w-full rounded-[12px] shadow-[0px_5.33px_26.67px_0px_#0000001A] p-4 md:p-8 xl:p-4 flex flex-col gap-8">
    <RatingStats />
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {/* Name */}
      <div className="flex items-center max-w-full xl:max-w-[294px] w-full gap-1 md:gap-2 bg-white rounded-[12px] px-2 md:px-4 py-3 shadow-[0px_5.33px_26.67px_0px_#0000001A] h-[85px]">
        <NameIcon />
        <input
          className="bg-transparent outline-none flex-1 text-mattBlack placeholder-[#B2B2B2]"
          placeholder="Enter your Name."
          required
          type="text"
        />
      </div>
      {/* Email */}
      <div className="flex items-center bg-white max-w-full xl:max-w-[294px] w-full gap-1 md:gap-2 rounded-[12px] px-2 md:px-4 py-3 shadow-[0px_5.33px_26.67px_0px_#0000001A] h-[85px]">
        <EnvelopIcon />
        <input
          className="bg-transparent outline-none flex-1 text-mattBlack placeholder-[#B2B2B2]"
          placeholder="Enter your Email"
          required
          type="email"
        />
      </div>
      {/* Phone */}
      <div className="flex items-center bg-white max-w-full xl:max-w-[294px] w-full gap-1 md:gap-2 rounded-[12px] px-2 md:px-4 py-3 shadow-[0px_5.33px_26.67px_0px_#0000001A] h-[85px]">
        <ContactIcon />
        <input
          className="bg-transparent outline-none flex-1 text-mattBlack placeholder-[#B2B2B2]"
          placeholder="Enter your Phone No."
          required
          type="tel"
        />
      </div>
      <div className="flex items-center bg-white max-w-full xl:max-w-[294px] w-full gap-1 md:gap-2 rounded-[12px] px-2 md:px-4 py-3 shadow-[0px_5.33px_26.67px_0px_#0000001A] h-[85px]">
        <AddressIcon />
        <input
          className="bg-transparent outline-none flex-1 text-mattBlack placeholder-[#B2B2B2]"
          placeholder="Enter your Phone No."
          required
          type="tel"
        />
      </div>
    </div>
    <CourseSelect />
    {/* <label className="flex items-center gap-2 text-xs mt-2">
      <input type="checkbox" className="accent-blue-600" />I want to protect my
      data by signing an NDA
    </label> */}
    <button
      type="submit"
      className="w-full mt-2 h-[56px] cursor-pointer bg-gradient-to-t from-[#0923AD] to-[#3A5AFF] text-white py-3 rounded-full font-semibold text-lg hover:scale-105 transition"
    >
      Submit
    </button>
  </form>
);

export default EnrollForm;
