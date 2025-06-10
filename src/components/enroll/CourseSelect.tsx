import React, { useState } from 'react'
import { CourseIcon } from "../legal/common/AppIcons";

const mainCourses = [
  "FRONTEND DEVELOPMENT",
  "BACKEND DEVELOPMENT",
  "UI/UX DESIGN",
  "FULL STACK DEVELOPMENT",
  "MOBILE APP DEVELOPMENT",
];

const moreCourses = [
 
  'CMS & WORDPRESS',
]

const CourseSelect = () => {
  const [showAll, setShowAll] = useState(false)
  const [selected, setSelected] = useState<string | null>(null)

  const allCourses = [...mainCourses, ...(showAll ? moreCourses : [])]

  return (
    <div className='mt-5'>
      <label className="block text-base md:text-xl font-medium mb-2.5">
        Preferred Course<span className="text-darkRed">*</span>
      </label>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {allCourses.map((course) => {
          const isSelected = selected === course
          return (
            <button
              key={course}
              type="button"
              onClick={() => setSelected(course)}
              className={`flex items-center gap-3 border rounded-xl cursor-pointer transition px-2.5 py-[13.2px] max-w-full w-full text-base !leading-[150%] font-normal tracking-normal uppercase
                ${
                  isSelected
                    ? 'bg-lightPurple border-richPurple text-primary'
                    : 'bg-white border-richGrey text-mattBlack'
                }
              `}
            >
              <span
                className={`w-8 h-8 flex items-center justify-center rounded-full transition
                ${isSelected ? 'bg-white ' : 'bg-[#EDF0FF] '}
              `}
              >
                <CourseIcon />
              </span>
              <span className="text-sm md:text-base font-normal">{course}</span>
            </button>
          )
        })}
        {!showAll && (
          <button
            type="button"
            className="flex items-center justify-center max-w-full cursor-pointer border border-richGrey bg-white text-primary font-bold !leading-[100%] text-center rounded-xl py-[17.2px] px-4 transition"
            onClick={() => setShowAll(true)}
          >
            <span className="text-base font-bold">See All</span>
          </button>
        )}
      </div>
    </div>
  )
}

export default CourseSelect
