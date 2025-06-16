import { useState } from "react";
import { CourseIcon } from "../common/AppIcons";

const mainCourses = [
  "FRONTEND DEVELOPMENT",
  "BACKEND DEVELOPMENT",
  "UI/UX DESIGN",
  "FULL STACK DEVELOPMENT",
  "MOBILE APP DEVELOPMENT",
  "CMS & WORDPRESS",
];
interface CourseSelectProps {
  selected: string | null;
  onSelect: (course: string) => void;
  error?: string;
}

const CourseSelect: React.FC<CourseSelectProps> = ({
  selected,
  onSelect,
  error,
}) => {
  return (
    <div className="mt-3 md:mt-5">
      <label className="block text-base xs:text-lg md:text-xl font-medium mb-2.5">
        Preferred Course<span className="text-darkRed">*</span>
      </label>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 xs:gap-3.5">
        {mainCourses.map((course) => {
          const isSelected = selected === course;
          return (
            <button
              key={course}
              type="button"
              onClick={() => onSelect(course)}
              className={`flex items-center gap-3 border rounded-xl cursor-pointer transition px-2.5 py-1.5 xs:py-2 sm:py-2.5 md:py-3 lg:py-[13.2px] max-w-full w-full text-base !leading-[150%] font-normal tracking-normal uppercase
                ${
                  isSelected
                    ? "bg-titanWhite border-richPurple text-primary"
                    : "bg-white border-richGrey text-mattBlack"
                }
              `}
            >
              <span
                className={`w-8 h-8 flex items-center justify-center rounded-full transition
                ${isSelected ? "bg-white " : "bg-titanWhite "}
              `}
              >
                <CourseIcon />
              </span>
              <span className="text-sm md:text-base font-normal">{course}</span>
            </button>
          );
        })}
      </div>
      {error && (
        <span className="text-red-500 text-xs mt-1 block">{error}</span>
      )}
    </div>
  );
};

export default CourseSelect;
