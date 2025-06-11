
import React from "react";
import RatingStats from "./RatingStats";
import CourseSelect from "./CourseSelect";
import { ContactIcon, EnvelopIcon, NameIcon } from "../common/AppIcons";
import PreferredTimeSlot from "./PreferredTimeSlot";

const EnrollForm: React.FC = () => {
  return (
    <form className="bg-white max-md:order-1 relative z-10 max-w-full xl:max-w-[660px] w-full rounded-xl shadow-enroll pt-6 pb-4 px-3 xs:px-4 flex flex-col">
      <RatingStats />
      <div className="grid xs:grid-cols-2 gap-3 xs:gap-3.5 mt-6 xs:mt-8 lg:mt-10">
        <div className="flex max-xs:col-span-1 items-center max-w-full w-full gap-2 bg-white rounded-xl px-2 md:px-3.5 py-2 xs:py-2.5 md:py-3 lg:py-[15px] shadow-enroll">
          <NameIcon className="max-xs:min-h-8 max-xs:min-w-8 max-xs:max-w-8 max-xs:max-h-8 xs:w-9 xs:h-9 lg:w-10 lg:h-10 xl:w-[53px] xl:h-[53px]" />
          <input
            className="bg-transparent outline-none border-none font-normal text-sm sm:text-base !leading-[150%] tracking-normal text-mattBlack/40 placeholder:text-mattBlack/40"
            placeholder="Enter your Name."
            type="text"
          />
        </div>
        <div className="flex max-xs:col-span-1 items-center max-w-full w-full gap-2 bg-white rounded-xl px-2 md:px-3.5 py-2 xs:py-2.5 md:py-3 lg:py-[15px] shadow-enroll">
          <ContactIcon className="max-xs:min-h-8 max-xs:min-w-8 max-xs:max-w-8 max-xs:max-h-8 xs:w-9 xs:h-9 lg:w-10 lg:h-10 xl:w-[53px] xl:h-[53px]" />
          <input
            className="bg-transparent outline-none border-none font-normal text-sm sm:text-base !leading-[150%] tracking-normal text-mattBlack/40 placeholder:text-mattBlack/40"
            placeholder="Enter your Phone No."
            type="number"
            min={0}
          />
        </div>
        <div className="flex max-xs:col-span-1 items-center max-w-full w-full gap-2 bg-white rounded-xl px-2 md:px-3.5 py-2 xs:py-2.5 md:py-3 lg:py-[15px] shadow-enroll col-span-2">
          <EnvelopIcon className="max-xs:min-h-8 max-xs:min-w-8 max-xs:max-w-8 max-xs:max-h-8 xs:w-9 xs:h-9 lg:w-10 lg:h-10 xl:w-[53px] xl:h-[53px]" />
          <input
            className="bg-transparent outline-none border-none font-normal text-sm sm:text-base !leading-[150%] tracking-normal text-mattBlack/40 placeholder:text-mattBlack/40"
            placeholder="Enter your Email"
            type="email"
          />
        </div>
      </div>
      <CourseSelect />
      <PreferredTimeSlot />
      <button
        type="submit"
        className="bg-gradient-blue-button mt-6 xs:mt-[30px] px-4 py-2.5 xs:py-3 md:py-4 hover:scale-95 "
      >
        Submit
      </button>
    </form>
  );
};

export default EnrollForm;
