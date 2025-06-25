"use client";
import Image from "next/image";
import React, { useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { EmailIcn, PhoneIcn } from "./Icons";

function ContactUsForm() {
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    email: "",
    message: "",
  });

  const [errors, setErrors] = useState({
    name: "",
    mobile: "",
    email: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });

    // Clear error when user starts typing in a field
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: "",
      });
    }
  };

  const validateForm = () => {
    let valid = true;
    const newErrors = { ...errors };

    // Name validation
    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
      valid = false;
    }

    // Mobile validation
    if (!formData.mobile.trim()) {
      newErrors.mobile = "Mobile number is required";
      valid = false;
    } else if (!/^\d{10}$/.test(formData.mobile.trim())) {
      newErrors.mobile = "Please enter a valid 10-digit mobile number";
      valid = false;
    }

    // Email validation
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
      valid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = "Please enter a valid email address";
      valid = false;
    }

    setErrors(newErrors);
    return valid;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validateForm()) {
      setIsSubmitting(true);

      // Simulate API call
      setTimeout(() => {
        console.log("Form submitted:", formData);

        // Show success message
        toast.success("Form submitted successfully!");

        // Reset form
        setFormData({
          name: "",
          mobile: "",
          email: "",
          message: "",
        });

        setIsSubmitting(false);
      }, 1500);
    }
  };

  return (
    <div className="bg-white">
      {/* Background images */}
      <Image
        className="absolute right-0"
        src={"/images/right ellipse.png"}
        alt="right ellipse"
        height={417}
        width={360}
      />
      <Image
        className="absolute left-0 top-40 hidden md:block"
        src={"/images/left ellipse.png"}
        alt="left ellipse"
        height={417}
        width={360}
      />

      {/* Contact Form Section */}
      <div className="max-w-[1140px] w-full mx-auto flex flex-col md:flex-row justify-between items-center py-6 px-4 lg:my-[120px] gap-10">
        {/* Left side - Contact info */}
        <div className="w-full md:w-7/12">
          <h2 className="font-semibold text-[40px] text-black">
            Contact <span className="gradient-text">Us</span>
          </h2>
          <p className="text-[#01030A] font-normal text-base mt-4 opacity-[70%] leading-[150%] max-w-[558px]">
            We'd love to hear from you! Whether you have questions about our
            services, need assistance with a project, or simply want to say
            hello, feel free to reach out to us using the contact information
            below.
          </p>
        </div>

        {/* Right side - Form */}
        <form
          onSubmit={handleSubmit}
          className="w-full z-10 relative md:w-5/12 bg-[#F3F5FA] shadow-md rounded-[16px] px-4 py-6 space-y-4 h-full"
        >
          {/* Name and Mobile */}
          <div className="flex flex-col md:flex-row gap-4">
            <div className="w-full">
              <label className="block text-sm font-medium text-black mb-1">
                Name <span className="text-red-500">*</span>
              </label>
              <input
                name="name"
                value={formData.name}
                onChange={handleChange}
                type="text"
                placeholder="Name"
                className={`w-full px-4 py-4 rounded-full bg-white outline-none text-base font-normal ${
                  errors.name ? "border border-red-500" : ""
                }`}
              />
              {errors.name && (
                <p className="text-red-500 text-xs mt-1">{errors.name}</p>
              )}
            </div>

            <div className="w-full">
              <label className="block text-sm font-medium text-black mb-1">
                Mobile no. <span className="text-red-500">*</span>
              </label>
              <input
                name="mobile"
                value={formData.mobile}
                onChange={handleChange}
                type="text"
                placeholder="Mobile no."
                className={`w-full px-4 py-4 rounded-full bg-white outline-none text-base font-normal text-[#01030A] ${
                  errors.mobile ? "border border-red-500" : ""
                }`}
              />
              {errors.mobile && (
                <p className="text-red-500 text-xs mt-1">{errors.mobile}</p>
              )}
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-black mb-1">
              Email <span className="text-red-500">*</span>
            </label>
            <input
              name="email"
              value={formData.email}
              onChange={handleChange}
              type="email"
              placeholder="Email"
              className={`w-full px-4 py-4 rounded-full bg-white outline-none text-base font-normal text-[#01030A] ${
                errors.email ? "border border-red-500" : ""
              }`}
            />
            {errors.email && (
              <p className="text-red-500 text-xs mt-1">{errors.email}</p>
            )}
          </div>

          {/* Message */}
          <div>
            <label className="block text-sm font-medium text-black mb-1">
              Message
            </label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              // rows="4"
              placeholder="Write your message..."
              className={`w-full px-4 py-4 rounded-xl bg-white outline-none text-base font-normal text-[#01030A] resize-none  min-h-[72px] md:min-h-[96px] ${
                errors.message ? "border border-red-500" : ""
              }`}
            ></textarea>
            {errors.message && (
              <p className="text-red-500 text-xs mt-1">{errors.message}</p>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className={`w-full py-3 md:py-4 font-bold text-base rounded-[500px] text-white button transition duration-200 ${
              isSubmitting ? "opacity-70 cursor-not-allowed" : ""
            }`}
          >
            {isSubmitting ? "Submitting..." : "Submit"}
          </button>
        </form>
      </div>

      {/* Contact Information Section */}
      <div className="max-w-[1140px] w-full mx-auto px-4 md:pb-15">
        <div className="text-left mb-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-10">
          <div className="w-full lg:w-5/12">
            <h2 className="text-[28px] sm:text-[32px] md:text-[30px] lg:text-[40px] font-semibold text-black leading-tight">
              We are always <br className="hidden md:block" />
              happy to assist you
            </h2>
          </div>

          <div className="w-full lg:w-7/12 flex flex-col sm:flex-row gap-15">
            {/* Email Card */}
            <div className="bg-white rounded-[12px] p-6 sm:p-8 w-full sm:w-[48%] h-auto">
              <div className="h-12 w-12 rounded-full button">
                <span>
                  <EmailIcn />
                </span>
              </div>
              <p className="text-lg md:text-[20px] lg:text-[22px] font-semibold text-black md:break-words xl:whitespace-nowrap mt-4">
                contact@innovaft.com
              </p>
              <p className="text-base sm:text-[18px] md:text-[20px] text-black font-normal mt-5">
                Assistance hours: <br />
                Monday - Friday 9 am to 6 pm EST
              </p>
            </div>

            {/* Number Card */}
            <div className="bg-white rounded-[12px] p-6 sm:p-8 w-full sm:w-[48%] h-auto">
              <div className="h-12 w-12 rounded-full button">
                <span>
                  <PhoneIcn />
                </span>
              </div>

              <p className="text-[18px] sm:text-[18px] md:text-[20px] lg:text-[22px] font-semibold text-black mt-4">
                91142 44000
              </p>
              <p className="text-base sm:text-[18px] md:text-[20px] text-black font-normal mt-5">
                Assistance hours: <br />
                Monday - Friday 9 am to 6 pm EST
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Toast Container */}
      <ToastContainer />
    </div>
  );
}

export default ContactUsForm;
