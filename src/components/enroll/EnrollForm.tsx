
import React from "react";
import RatingStats from "./RatingStats";
import CourseSelect from "./CourseSelect";
import { ContactIcon, EnvelopIcon, NameIcon } from "../legal/common/AppIcons";
import PreferredTimeSlot from "./PreferredTimeSlot";

const EnrollForm: React.FC = () => {
  return (
    <form className="bg-white relative z-10 max-w-full xl:max-w-[660px] w-full rounded-xl shadow-enroll pt-6 pb-4 px-4 flex flex-col">
      <RatingStats />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mt-10">
        <div className="flex items-center max-w-full w-full gap-1 md:gap-2 bg-white rounded-xl px-2 md:px-3.5 py-[15px] shadow-enroll">
          <NameIcon />
          <input
            className="bg-transparent outline-none border-none font-normal text-base !leading-[150%] tracking-normal text-mattBlack/40 placeholder:text-mattBlack/40"
            placeholder="Enter your Name."
            type="text"
          />
        </div>
        <div className="flex items-center max-w-full w-full gap-1 md:gap-2 bg-white rounded-xl px-2 md:px-3.5 py-[15px] shadow-enroll">
          <ContactIcon />
          <input
            className="bg-transparent outline-none border-none font-normal text-base !leading-[150%] tracking-normal text-mattBlack/40 placeholder:text-mattBlack/40"
            placeholder="Enter your Phone No."
            type="number"
            min={0}
          />
        </div>
        <div className="flex items-center max-w-full w-full gap-1 md:gap-2 bg-white rounded-xl px-2 md:px-3.5 py-[15px] shadow-enroll col-span-2">
          <EnvelopIcon />
          <input
            className="bg-transparent outline-none border-none font-normal text-base !leading-[150%] tracking-normal text-mattBlack/40 placeholder:text-mattBlack/40"
            placeholder="Enter your Email"
            type="email"
          />
        </div>
      </div>
      <CourseSelect />
      <PreferredTimeSlot />

      <button
        type="submit"
        className="w-full mt-[30px] h-[56px] cursor-pointer bg-gradient-to-t from-[#0923AD] to-primary text-white py-3 rounded-full font-semibold text-lg hover:scale-105 transition"
      >
        Submit
      </button>
    </form>
  );
};

export default EnrollForm;
