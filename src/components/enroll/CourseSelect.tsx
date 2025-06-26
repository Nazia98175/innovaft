import { useState, useRef, useEffect } from "react";
import { CourseIcon } from "../common/AppIcons";
import { DropdownIcon } from "../common/Icons";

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
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="mt-3 md:mt-5">
      <label className="block text-base xs:text-lg md:text-xl font-medium mb-2.5">
        Preferred Course<span className="text-darkRed">*</span>
      </label>

      {/* Custom Dropdown for small screens */}
      <div className="block md:hidden" ref={dropdownRef}>
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          className="w-full appearance-none border border-richGrey rounded-[50px] px-4 py-2 pr-4 text-base text-grey-neutral flex justify-between items-center"
        >
          <span>{selected || "Select Course"}</span>
          <span
            className={`transition-transform duration-300 ${isOpen ? "rotate-180" : ""
              }`}
          >
            <DropdownIcon />
          </span>
        </button>

        {isOpen && (
          <ul className="absolute z-10 w-full mt-2 bg-white border border-richGrey rounded-lg shadow-md max-h-60 overflow-y-auto">
            {mainCourses.map((course) => (
              <li
                key={course}
                onClick={() => {
                  onSelect(course);
                  setIsOpen(false);
                }}
                className="px-4 py-2 hover:bg-titanWhite cursor-pointer text-grey-neutral"
              >
                {course}
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Button Grid for md and above */}
      <div className="hidden md:grid grid-cols-1 md:grid-cols-2 gap-3 xs:gap-3.5">
        {mainCourses.map((course) => {
          const isSelected = selected === course;
          return (
            <button
              key={course}
              type="button"
              onClick={() => onSelect(course)}
              className={`flex items-center gap-3 border rounded-[50px] cursor-pointer transition px-4 py-4 xs:py-2 sm:py-2.5 md:py-3 lg:py-[13.2px] max-w-full w-full text-base !leading-[150%] font-normal tracking-normal uppercase justify-between
                ${isSelected
                  ? "bg-titanWhite border-richPurple text-primary"
                  : "bg-white border-richGrey text-grey-neutral"
                }
              `}
            >
              <span className="text-sm md:text-base font-normal">{course}</span>
              <span
                className={`w-8 h-8 flex items-center justify-center rounded-full transition ${isSelected ? "bg-white" : "bg-titanWhite"
                  }`}
              >
                <CourseIcon />
              </span>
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
