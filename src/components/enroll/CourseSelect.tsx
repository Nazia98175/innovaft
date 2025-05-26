import React, { useState } from "react";
import { CourseIcon } from "../Common/App";

const mainCourses = [
  "FRONTEND DEVELOPMENT",
  "BACKEND DEVELOPMENT",
  "UI/UX DESIGN",
  "DATA SCIENCE",
];

const moreCourses = [
  "MOBILE DEVELOPMENT",
  "DEVOPS",
  "CLOUD COMPUTING",
  "CYBERSECURITY",
];

const CourseSelect = () => {
  const [showAll, setShowAll] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);

  const allCourses = [...mainCourses, ...(showAll ? moreCourses : [])];

  return (
    <div>
      <label className="block text-base md:text-xl font-semibold mb-2">
        Preferred Course<span className="text-[#D92323]">*</span>
      </label>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {allCourses.map((course) => {
          const isSelected = selected === course;
          return (
            <button
              key={course}
              type="button"
              onClick={() => setSelected(course)}
              className={`flex items-center gap-2 border rounded-[12px] cursor-pointer px-4 md:px-6 py-4 transition max-w-full xl:max-w-[294px] h-[60px] w-full
                ${
                  isSelected
                    ? "bg-[#EDF0FF] border-[#EAEAEA] text-primary"
                    : "bg-white border-[#EAEAEA] text-mattBlack"
                }
              `}
            >
              <span
                className={`w-10 h-10 flex items-center justify-center rounded-full transition
                ${isSelected ? "bg-white " : "bg-[#EDF0FF] "}
              `}
              >
                <CourseIcon />
              </span>
              <span className="text-sm md:text-base font-normal">{course}</span>
            </button>
          );
        })}
        {!showAll && (
          <button
            type="button"
            className="flex items-center justify-center max-w-full xl:max-w-[294px] cursor-pointer border border-[#E0E7FF] bg-white text-primary font-semibold rounded-xl py-3 px-4 transition h-[60px]"
            onClick={() => setShowAll(true)}
          >
            <span className="text-base font-bold">See All</span>
          </button>
        )}
      </div>
    </div>
  );
};

export default CourseSelect;
