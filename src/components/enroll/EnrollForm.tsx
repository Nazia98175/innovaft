"use client";
import React, { useState } from "react";
import RatingStats from "./RatingStats";
import CourseSelect from "./CourseSelect";
import { ContactIcon, EnvelopIcon, NameIcon } from "../common/AppIcons";
import PreferredTimeSlot from "./PreferredTimeSlot";
import { toast } from "react-toastify";

const EnrollForm: React.FC = () => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [course, setCourse] = useState<string | null>(null);
  const [date, setDate] = useState<Date | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isLoading, setIsLoading] = useState(false);

  const validate = () => {
    const newErrors: { [key: string]: string } = {};

    if (!name.trim()) newErrors.name = "Name is required.";

    if (!phone.trim()) newErrors.phone = "Phone number is required.";
    else if (!/^\d{10}$/.test(phone))
      newErrors.phone = "Phone number must be 10 digits.";

    if (!email.trim()) {
      newErrors.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      newErrors.email = "Please enter a valid email (e.g., name@example.com).";
    }

    if (!course) newErrors.course = "Please select a course.";
    if (!date) newErrors.date = "Please select a date.";
    if (!time) newErrors.time = "Please select a time.";

    return newErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      setIsLoading(true);

      setTimeout(() => {
        setIsLoading(false);

        console.log("Form Data Submitted:", {
          name,
          phone,
          email,
          course,
          date: date?.toISOString().split("T")[0],
          time,
        });
        toast.success("Successfully enrolled!");
        setName("");
        setPhone("");
        setEmail("");
        setCourse(null);
        setDate(null);
        setTime(null);
        setErrors({});
      }, 3000);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-white max-md:order-1 relative z-10 max-w-full xl:max-w-[660px] w-full rounded-xl shadow-enroll pt-6 pb-4 px-3 xs:px-4 flex flex-col"
    >
      <RatingStats />
      <div className="grid xs:grid-cols-2 gap-3 xs:gap-3.5 mt-6 xs:mt-8 lg:mt-10">
        <div className="max-xs:col-span-1">
          <div className="flex items-center max-w-full w-full gap-2 bg-white rounded-xl px-2 md:px-3.5 py-2 xs:py-2.5 md:py-3 shadow-enroll">
            <NameIcon className="max-xs:min-h-8 max-xs:min-w-8 max-xs:max-w-8 max-xs:max-h-8 xs:w-9 xs:h-9 lg:w-10 lg:h-10 xl:h-11" />
            <input
              className="bg-transparent outline-none border-none font-normal text-sm sm:text-base !leading-[150%] tracking-normal text-mattBlack/40 placeholder:text-mattBlack/40"
              type="text"
              placeholder="Enter your Name"
              value={name}
              onChange={(e) => {
                const value = e.target.value;
                setName(value);
                if (value.trim()) {
                  setErrors((prev) => ({ ...prev, name: "" }));
                } else {
                  setErrors((prev) => ({ ...prev, name: "Name is required." }));
                }
              }}
            />
          </div>
          {errors.name && (
            <p className="text-red-500 text-xs mt-1 ml-2">{errors.name}</p>
          )}
        </div>
        <div className="max-xs:col-span-1">
          <div className="flex items-center max-w-full w-full gap-2 bg-white rounded-xl px-2 md:px-3.5 py-2 xs:py-2.5 md:py-3 shadow-enroll">
            <ContactIcon className="max-xs:min-h-8 max-xs:min-w-8 max-xs:max-w-8 max-xs:max-h-8 xs:w-9 xs:h-9 lg:w-10 lg:h-10 xl:h-11" />
            <input
              className="bg-transparent outline-none border-none font-normal text-sm sm:text-base !leading-[150%] tracking-normal text-mattBlack/40 placeholder:text-mattBlack/40"
              placeholder="Enter your Phone No."
              type="number"
              min={0}
              value={phone}
              onChange={(e) => {
                const value = e.target.value.replace(/\D/g, "").slice(0, 10);
                setPhone(value);
                if (!value) {
                  setErrors((prev) => ({
                    ...prev,
                    phone: "Phone number is required.",
                  }));
                } else if (!/^\d{10}$/.test(value)) {
                  setErrors((prev) => ({
                    ...prev,
                    phone: "Phone number must be 10 digits.",
                  }));
                } else {
                  setErrors((prev) => ({ ...prev, phone: "" }));
                }
              }}
            />
          </div>
          {errors.phone && (
            <p className="text-red-500 text-xs mt-1 ml-2">{errors.phone}</p>
          )}
        </div>
        <div className="max-xs:col-span-1 col-span-2 w-full">
          <div className="flex items-center max-w-full w-full gap-2 bg-white rounded-xl px-2 md:px-3.5 py-2 xs:py-2.5 md:py-3 shadow-enroll">
            <EnvelopIcon className="max-xs:min-h-8 max-xs:min-w-8 max-xs:max-w-8 max-xs:max-h-8 xs:w-9 xs:h-9 lg:w-10 lg:h-10 xl:h-11" />
            <input
              className="bg-transparent outline-none border-none font-normal text-sm sm:text-base !leading-[150%] tracking-normal text-mattBlack/40 placeholder:text-mattBlack/40"
              placeholder="Enter your Email"
              type="email"
              value={email}
              onChange={(e) => {
                const value = e.target.value;
                setEmail(value);
                if (!value.trim()) {
                  setErrors((prev) => ({
                    ...prev,
                    email: "Email is required.",
                  }));
                } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
                  setErrors((prev) => ({
                    ...prev,
                    email:
                      "Please enter a valid email (e.g., name@example.com).",
                  }));
                } else {
                  setErrors((prev) => ({ ...prev, email: "" }));
                }
              }}
            />
          </div>
          {errors.email && (
            <p className="text-red-500 text-xs mt-1 ml-2">{errors.email}</p>
          )}
        </div>
      </div>
      <CourseSelect
        selected={course}
        onSelect={(c) => {
          setCourse(c);
          if (c) setErrors((prev) => ({ ...prev, course: "" }));
          else
            setErrors((prev) => ({
              ...prev,
              course: "Please select a course.",
            }));
        }}
        error={errors.course}
      />
      <PreferredTimeSlot
        date={date}
        setDate={(d) => {
          setDate(d);
          if (d) setErrors((prev) => ({ ...prev, date: "" }));
          else
            setErrors((prev) => ({ ...prev, date: "Please select a date." }));
        }}
        time={time}
        setTime={(t) => {
          setTime(t);
          if (t) setErrors((prev) => ({ ...prev, time: "" }));
          else
            setErrors((prev) => ({ ...prev, time: "Please select a time." }));
        }}
        errorDate={errors.date}
        errorTime={errors.time}
      />
      <button
        type="submit"
        className="bg-gradient-blue-button mt-6 xs:mt-[30px] px-4 py-2.5 xs:py-3 md:py-4 hover:scale-95 flex justify-center items-center "
      >
        {isLoading ? (
          <div className=" w-6 h-6 border-[3.5px] border-t-transparent border-white rounded-full animate-spin"></div>
        ) : (
          "Submit"
        )}
      </button>
    </form>
  );
};

export default EnrollForm;
