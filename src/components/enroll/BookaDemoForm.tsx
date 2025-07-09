"use client";

import React, { FC } from "react";
import RatingStats from "./RatingStats";
import CourseSelect from "./CourseSelect";
import PreferredTimeSlot from "./PreferredTimeSlot";
import {
  ContactIcon,
  EnvelopIcon,
  NameIcon,
} from "@/components/common/AppIcons";
import DemoSuccessPage from "@/components/common/DemoSuccesspage";
import useSubmitDemoForm from "@/hooks/useSubmitDemoForm";

const BookaDemoForm: FC = () => {
  const {
    // Form state
    formData,
    errors,
    showSuccess,
    submittedData,

    // Form actions
    updateField,
    handleSubmit,
    handleCloseSuccess,

    // API state
    loading: isLoading,
  } = useSubmitDemoForm();

  return (
    <>
      <form
        onSubmit={handleSubmit}
        noValidate
        className="bg-white max-md:order-1 relative z-10 max-w-full xl:max-w-[660px] w-full rounded-xl shadow-enroll pt-6 pb-4 px-3 xs:px-4 flex flex-col"
      >
        <RatingStats />

        <div className="grid xs:grid-cols-2 gap-3 xs:gap-3.5 mt-4 xs:mt-8 lg:mt-10">
          {/* Name */}
          <div className="max-xs:col-span-1">
            <div className="flex items-center max-w-full w-full gap-2 bg-white rounded-[50px] px-4 md:px-5 py-2 xs:py-2.5 md:py-3 shadow-enroll justify-between h-11 md:h-14">
              <input
                className="bg-transparent outline-none border-none font-normal text-sm sm:text-base !leading-[150%] tracking-normal text-mattBlack/40 placeholder:text-mattBlack/40"
                type="text"
                placeholder="Enter your Name"
                value={formData.name}
                onChange={(e) => updateField("name", e.target.value)}
              />
              <NameIcon className="max-xs:min-h-8 max-xs:min-w-8 max-xs:max-w-8 max-xs:max-h-8 xs:w-9 xs:h-9 lg:w-10 lg:h-10 xl:h-11" />
            </div>
            {errors.name && (
              <p className="text-red-500 text-xs mt-1 ml-2">{errors.name}</p>
            )}
          </div>

          {/* Phone */}
          <div className="max-xs:col-span-1">
            <div className="flex items-center max-w-full w-full gap-2 bg-white rounded-[50px] px-4 md:px-5 py-2 xs:py-2.5 md:py-3 shadow-enroll justify-between h-11 md:h-14">
              <input
                className="bg-transparent outline-none border-none appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none font-normal text-sm sm:text-base !leading-[150%] tracking-normal text-mattBlack/40 placeholder:text-mattBlack/40"
                placeholder="Enter your Phone No."
                type="number"
                min={0}
                value={formData.phone}
                onChange={(e) => {
                  const value = e.target.value.replace(/\D/g, "").slice(0, 10);
                  updateField("phone", value);
                }}
              />
              <ContactIcon className="max-xs:min-h-8 max-xs:min-w-8 max-xs:max-w-8 max-xs:max-h-8 xs:w-9 xs:h-9 lg:w-10 lg:h-10 xl:h-11" />
            </div>
            {errors.phone && (
              <p className="text-red-500 text-xs mt-1 ml-2">{errors.phone}</p>
            )}
          </div>

          {/* Email */}
          <div className="max-xs:col-span-1 col-span-2 w-full">
            <div className="flex items-center max-w-full w-full gap-2 bg-white rounded-[50px] px-4 md:px-5 py-2 xs:py-2.5 md:py-3 shadow-enroll justify-between h-11 md:h-14">
              <input
                className="bg-transparent outline-none border-none font-normal text-sm sm:text-base !leading-[150%] w-full tracking-normal text-mattBlack/40 placeholder:text-mattBlack/40"
                placeholder="Enter your Email"
                type="email"
                value={formData.email}
                onChange={(e) => updateField("email", e.target.value)}
              />
              <EnvelopIcon className="max-xs:min-h-8 max-xs:min-w-8 max-xs:max-w-8 max-xs:max-h-8 xs:w-9 xs:h-9 lg:w-10 lg:h-10 xl:h-11" />
            </div>
            {errors.email && (
              <p className="text-red-500 text-xs mt-1 ml-2">{errors.email}</p>
            )}
          </div>
        </div>

        {/* Course Select */}
        <CourseSelect
          selected={formData.course}
          onSelect={(c) => updateField("course", c)}
          error={errors.course}
        />

        {/* Preferred Time Slot */}
        <PreferredTimeSlot
          date={formData.date}
          setDate={(d) => updateField("date", d)}
          time={formData.time}
          setTime={(t) => updateField("time", t)}
          errorDate={errors.date}
          errorTime={errors.time}
        />

        <button
          type="submit"
          className="disabled:pointer-events-none disabled:opacity-70 bg-gradient-blue-button mt-4 xs:mt-[30px] px-4 py-2.5 xs:py-3 md:py-4 hover:scale-95 flex justify-center items-center"
          disabled={isLoading}
        >
          {isLoading ? (
            <div className="w-6 h-6 border-[3.5px] border-t-transparent border-white rounded-full animate-spin"></div>
          ) : (
            "Submit"
          )}
        </button>
      </form>

      {/* Success Popup */}
      {showSuccess && submittedData && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm px-4 animate-fade-in">
          <DemoSuccessPage
            onClose={handleCloseSuccess}
            selectedCourse={submittedData.course}
            selectedDateTime={submittedData.datetime}
          />
        </div>
      )}
    </>
  );
};

export default BookaDemoForm;
