import React, { useRef, useEffect, useState } from "react";
import { CalendarIcon, ClockIcon } from "../common/AppIcons";

const daysInMonth = (year: number, month: number) =>
  new Date(year, month + 1, 0).getDate();

const generateTimeSlots = () => {
  const slots = [];
  for (let hour = 9; hour <= 18; hour++) {
    const time12 = hour > 12 ? hour - 12 : hour;
    const ampm = hour >= 12 ? "PM" : "AM";
    const displayHour = hour === 12 ? 12 : time12;
    slots.push({
      value: `${hour.toString().padStart(2, "0")}:00`,
      display: `${displayHour}:00 ${ampm}`,
    });
    if (hour < 18) {
      slots.push({
        value: `${hour.toString().padStart(2, "0")}:30`,
        display: `${displayHour}:30 ${ampm}`,
      });
    }
  }
  return slots;
};

interface PreferredTimeSlotProps {
  date: Date | null;
  setDate: (date: Date | null) => void;
  time: string | null;
  setTime: (time: string | null) => void;
  errorDate?: string;
  errorTime?: string;
}

const PreferredTimeSlot: React.FC<PreferredTimeSlotProps> = ({
  date,
  setDate,
  time,
  setTime,
  errorDate,
  errorTime,
}) => {
  const [selectedOption, setSelectedOption] = useState("today");
  const [showCalendar, setShowCalendar] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);

  const calendarRef = useRef<HTMLDivElement>(null);
  const timePickerRef = useRef<HTMLDivElement>(null);
  const calendarButtonRef = useRef<HTMLDivElement>(null);
  const timeButtonRef = useRef<HTMLDivElement>(null);

  const timeSlots = generateTimeSlots();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (
        showCalendar &&
        calendarRef.current &&
        !calendarRef.current.contains(target) &&
        calendarButtonRef.current &&
        !calendarButtonRef.current.contains(target)
      ) {
        setShowCalendar(false);
      }
      if (
        showTimePicker &&
        timePickerRef.current &&
        !timePickerRef.current.contains(target) &&
        timeButtonRef.current &&
        !timeButtonRef.current.contains(target)
      ) {
        setShowTimePicker(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showCalendar, showTimePicker]);

  // Set initial date/time on mount or option change
  useEffect(() => {
    if (selectedOption === "today") {
      const today = new Date();
      setDate(today);
    } else if (selectedOption === "tomorrow") {
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      setDate(tomorrow);
    } else if (selectedOption === "custom" && !date) {
      setDate(new Date());
    }
    // For custom, keep current date
  }, [selectedOption]);

  const handleDateClick = (day: number) => {
    if (!date) return;
    const newDate = new Date(date);
    newDate.setDate(day);
    setDate(newDate);
    setShowCalendar(false);
  };

  const handleTimeSelect = (timeSlot: { value: string; display: string }) => {
    setTime(timeSlot.display);
    setShowTimePicker(false);
  };

  const handleOptionChange = (option: string) => {
    setSelectedOption(option);
    setShowCalendar(false);
    setShowTimePicker(false);
    if (option === "today") {
      const today = new Date();
      setDate(today);
    } else if (option === "tomorrow") {
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      setDate(tomorrow);
    } else {
      setDate(new Date());
    }
  };

  const handleCalendarToggle = () => {
    if (showTimePicker) setShowTimePicker(false);
    setShowCalendar(!showCalendar);
  };

  const handleTimePickerToggle = () => {
    if (showCalendar) setShowCalendar(false);
    setShowTimePicker(!showTimePicker);
  };

  return (
    <div className="w-full mt-5">
      <label className="block text-base xs:text-lg md:text-xl font-medium mb-2.5">
        Preferred Time Slot<span className="text-darkRed">*</span>
      </label>

      <div className="flex flex-wrap flex-row gap-3 md:gap-6 text-sm md:text-base font-normal mb-3">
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
              onChange={() => handleOptionChange(option)}
              className="accent-primary"
            />
            <span className="text-mattBlack capitalize">{option}</span>
          </label>
        ))}
      </div>

      <div className="max-xs:grid max-xs:grid-cols-2 xs:flex gap-2 xs:gap-3.5 xs:flex-wrap">
        {selectedOption === "custom" && (
          <div
            ref={calendarButtonRef}
            onClick={handleCalendarToggle}
            className="relative max-xs:!w-full flex items-center gap-2 xs:gap-3 text-shadeGrey cursor-pointer rounded-[16px] border border-richGrey px-2.5 py-1.5 xs:py-2 sm:py-2.5 md:py-3 lg:py-[13.2px] w-[230px]"
          >
            <div className="bg-titanWhite max-xs:w-7 xs:w-8 max-xs:h-7 xs:h-8 rounded-full text-primary flex justify-center items-center">
              <CalendarIcon />
            </div>
            <span className="text-sm xs:text-base !leading-[150%] font-normal tracking-normal text-shadeGrey">
              {date
                ? date.toLocaleDateString("en-GB", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                  })
                : "Select Date"}
            </span>

            {showCalendar && date && (
              <div
                ref={calendarRef}
                className="absolute top-[105%] left-0 bg-white shadow-lg rounded-xl p-2 xs:p-4 z-50 w-full"
              >
                <div className="grid grid-cols-5 xs:grid-cols-7 gap-1.5 xs:gap-2 text-sm text-center">
                  {[
                    ...Array(daysInMonth(date.getFullYear(), date.getMonth())),
                  ].map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      className={`py-1 rounded ${
                        date.getDate() === i + 1
                          ? "bg-gradient-blue text-white"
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
        )}

        <div
          ref={timeButtonRef}
          onClick={handleTimePickerToggle}
          className="relative max-xs:!w-full flex items-center gap-2 xs:gap-3 text-[#B2B2B2] cursor-pointer rounded-[16px] border border-richGrey px-2.5 py-1.5 xs:py-2 sm:py-2.5 md:py-3 lg:py-[13.2px] w-[230px]"
        >
          <div className="bg-titanWhite max-xs:w-7 xs:w-8 max-xs:h-7 xs:h-8 flex justify-center items-center rounded-full text-primary">
            <ClockIcon />
          </div>
          <span className="text-sm xs:text-base !leading-[150%] font-normal tracking-normal text-shadeGrey">
            {time || "Select Time"}
          </span>

          {showTimePicker && (
            <div
              ref={timePickerRef}
              className="absolute top-[105%] left-0 bg-white shadow-lg rounded-xl px-2.5 py-4 z-50 w-full h-[200px] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="max-xs:max-w-[98px] max-xs:w-full max-xs:text-center max-xs:mx-auto text-sm font-normal xs:font-medium mb-3 text-mattBlack">
                Select Time (9 AM - 6 PM)
              </div>
              <div className="grid grid-cols-1 xs:grid-cols-2 gap-2">
                {timeSlots.map((slot) => (
                  <button
                    key={slot.value}
                    type="button"
                    className={`py-2 px-3 rounded text-sm border transition-colors ${
                      time === slot.display
                        ? "bg-gradient-blue text-white border-primary"
                        : "bg-white text-mattBlack border-gray-200 hover:bg-primary/10 hover:border-primary/50"
                    }`}
                    onClick={() => handleTimeSelect(slot)}
                  >
                    {slot.display}
                  </button>
                ))}
              </div>
              <button
                type="button"
                className="mt-3 w-full bg-gray-200 text-mattBlack py-2 rounded hover:bg-gray-300 transition-colors"
                onClick={() => setShowTimePicker(false)}
              >
                Close
              </button>
            </div>
          )}
        </div>
      </div>
      <div className="mt-4 p-3 bg-gray-50 rounded-lg text-sm xs:text-base font-normal">
        <span className="text-sm xs:text-lg font-semibold xs:font-medium">
          Selected:{" "}
        </span>
        {selectedOption === "today"
          ? "Today"
          : selectedOption === "tomorrow"
            ? "Tomorrow"
            : "Custom Date"}{" "}
        - {date ? date.toLocaleDateString("en-GB") : "No date"} at{" "}
        {time || "No time"}
      </div>
      {(errorDate || errorTime) && (
        <div className="text-red-500 text-xs mt-1">
          {errorDate && <div>{errorDate}</div>}
          {errorTime && <div>{errorTime}</div>}
        </div>
      )}
    </div>
  );
};

export default PreferredTimeSlot;
