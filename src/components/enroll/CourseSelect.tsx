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
      <label className="block font-semibold mb-2">
        Preferred Course<span className="text-[#D92323]">*</span>
      </label>
      <div className="grid grid-cols-2 gap-3">
        {allCourses.map((course) => {
          const isSelected = selected === course;
          return (
            <button
              key={course}
              type="button"
              onClick={() => setSelected(course)}
              className={`flex items-center gap-2 border cursor-pointer ${
                isSelected
                  ? "border-2 border-[#3A5AFF] bg-[#EDF0FF]"
                  : "border-[#EAEAEA] bg-white "
              } text-[#3A5AFF] font-semibold rounded-xl py-3 px-4 transition h-[60px]`}
            >
              <CourseIcon />
              <span className="text-base">{course}</span>
            </button>
          );
        })}
        {!showAll && (
          <button
            type="button"
            className="flex items-center justify-center border border-[#E0E7FF] bg-white text-[#3A5AFF] font-semibold rounded-xl py-3 px-4 transition hover:border-[#3A5AFF] h-[60px]"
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
