"use client";
import React, { useState } from "react";
import { CalendarIcon, ClockIcon } from "../legal/common/AppIcons";

const daysInMonth = (year: number, month: number) =>
  new Date(year, month + 1, 0).getDate();

const PreferredTimeSlot = () => {
  const [selectedOption, setSelectedOption] = useState("today");
  const [showCalendar, setShowCalendar] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [date, setDate] = useState(new Date());
  const [time, setTime] = useState("10:00 AM");

  const handleDateClick = (day: number) => {
    const newDate = new Date(date);
    newDate.setDate(day);
    setDate(newDate);
    setShowCalendar(false);
  };

  const handleTimeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTime(e.target.value);
  };

  return (
    <div className="w-full mt-5">
      <label className="block text-base md:text-xl font-medium mb-2.5">
        Preferred Time Slot<span className="text-darkRed">*</span>
      </label>

      {/* Radio Buttons */}
      <div className="flex flex-col md:flex-row gap-3 md:gap-6 text-sm md:text-base font-medium mb-4">
        {["today", "tomorrow", "custom"].map((option) => (
          <label
            key={option}
            className="flex items-center gap-2 cursor-pointer"
          >
            <input
              type="radio"
              name="slot"
              value={option}
              checked={selectedOption === option}
              onChange={() => {
                setSelectedOption(option);
                if (option === "custom") {
                  setShowCalendar(true);
                  setShowTimePicker(true);
                } else {
                  const newDate = new Date();
                  if (option === "tomorrow") {
                    newDate.setDate(newDate.getDate() + 1);
                  }
                  setDate(newDate);
                  setShowCalendar(false);
                  setShowTimePicker(false);
                }
              }}
              className="accent-blue-600"
            />
            <span className="text-mattBlack capitalize">{option}</span>
          </label>
        ))}
      </div>

      {/* Date and Time Picker */}
      <div className="flex gap-4 flex-wrap">
        {/* Calendar */}
        <div
          onClick={() =>
            selectedOption === "custom" && setShowCalendar(!showCalendar)
          }
          className="relative flex items-center gap-3 text-[#B2B2B2] cursor-pointer rounded-[16px] border border-[#EAEAEA] px-4 py-4 w-[230px]"
        >
          <div className="bg-[#EAEAFF] p-2 rounded-full text-primary flex justify-center items-center">
            <CalendarIcon />
          </div>
          <span className="text-[16px]">
            {date.toLocaleDateString("en-GB", {
              day: "2-digit",
              month: "short",
              year: "numeric",
            })}
          </span>

          {showCalendar && (
            <div className="absolute top-[105%] left-0 bg-white shadow-lg rounded-xl p-4 z-50 w-full">
              <div className="grid grid-cols-7 gap-2 text-sm text-center">
                {[
                  ...Array(daysInMonth(date.getFullYear(), date.getMonth())),
                ].map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    className={`py-1 rounded ${
                      date.getDate() === i + 1
                        ? "bg-blue-500 text-white"
                        : "hover:bg-blue-100"
                    }`}
                    onClick={() => handleDateClick(i + 1)}
                  >
                    {i + 1}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Time Picker */}
        <div
          onClick={(e) => {
            if (selectedOption === "custom") {
              e.stopPropagation();
              setShowTimePicker(true);
            }
          }}
          className="relative flex items-center gap-3 text-[#B2B2B2] cursor-pointer rounded-[16px] border border-[#EAEAEA] px-4 py-4 w-[230px]"
        >
          <div className="bg-[#EAEAFF] p-2 rounded-full text-primary">
            <ClockIcon />
          </div>
          <span className="text-[16px]">{time}</span>

          {showTimePicker && (
            <div
              className="absolute top-[105%] left-0 bg-white shadow-lg rounded-xl p-4 z-50"
              onClick={(e) => e.stopPropagation()}
            >
              <input
                type="time"
                value={time}
                onChange={handleTimeChange}
                className="text-mattBlack outline-none border p-2 rounded w-full"
              />
              <button
                type="button"
                className="mt-2 w-full bg-blue-600 text-white py-1 rounded hover:bg-blue-700"
                onClick={() => setShowTimePicker(false)}
              >
                Set Time
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PreferredTimeSlot;
