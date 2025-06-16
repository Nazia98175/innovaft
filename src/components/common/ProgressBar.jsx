'use client'
import React, { useState } from "react";
import { CompanyIcon, DevelopIcon, EmailIcon, PhoneIcon, ProfileIcon, SettingIcon, WebIcon } from "./Icons";

export default function ProjectQuoteForm() {
    const [step, setStep] = useState(1);

    const handleNext = () => {
        if (step < 4) setStep(step + 1);
    };

    const handlePrev = () => {
        if (step > 1) setStep(step - 1);
    };

    return (
        <div className="min-h-screen bg-white flex items-center justify-center px-4 py-12">
            <div className="max-w-xl w-full">
                {/* Heading */}
                <h2 className="text-2xl md:text-[34px] font-bold text-center text-black mb-2">
                    Get a project quote
                </h2>
                <p className="text-center text-[#6F6C90] mt-3 text-base md:text-lg">
                    Please fill the form below to receive a quote for your project.
                    <br className="hidden md:block" />
                    Feel free to add as much detail as needed.
                </p>

                {/* Form Card */}
                <div
                    style={{ boxShadow: "0px 5px 16px 0px rgba(8, 15, 52, 0.06)" }}
                    className="bg-white rounded-2xl p-6 md:p-10 mt-10"
                >
                    {/* Step Indicator */}
                    <div className="flex items-center mb-6 overflow-x-auto justify-center">
                        {[1, 2, 3, 4].map((s, i) => (
                            <React.Fragment key={s}>
                                <div
                                    className={`w-8 h-8 flex items-center justify-center rounded-full text-sm font-medium ${step === s
                                        ? "bg-[#4A3AFF] text-white"
                                        : "bg-[#EFF0F6] text-[#6F6C90]"
                                        }`}
                                >
                                    {s}
                                </div>
                                {i < 3 && (
                                    <div className="w-[60px] md:w-[98px] h-[6px] bg-[#EFF0F6] rounded-[40px] mx-2"></div>
                                )}
                            </React.Fragment>
                        ))}
                    </div>

                    <div className="w-full h-[1px] bg-[#D9DBE9]"></div>

                    {/* Step Contents */}
                    {step === 1 && (
                        <div className="mt-12 md:mt-[64px]">
                            <h3 className="text-[22px] md:text-[24px] font-semibold text-[#170F49]">
                                Contact details
                            </h3>
                            <p className="text-base md:text-[18px] text-[#6F6C90] mt-1">
                                Please enter your contact information.
                            </p>

                            <form className="space-y-4 mt-8 md:mt-10">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {/* Name */}
                                    <div>
                                        <label className="text-[#170F49] font-medium text-[16px] md:text-[18px]">
                                            Name <span className="text-red-500">*</span>
                                        </label>
                                        <div className="flex mt-4 items-center border rounded-full border-[#EFF0F6] px-4 py-3">
                                            <input
                                                required
                                                type="text"
                                                placeholder="John Carter"
                                                className="outline-none flex-grow bg-transparent"
                                            />
                                            <ProfileIcon />
                                        </div>
                                    </div>

                                    {/* Email */}
                                    <div>
                                        <label className="text-[#170F49] font-medium text-[16px] md:text-[18px]">
                                            Email <span className="text-red-500">*</span>
                                        </label>
                                        <div className="flex mt-4 items-center border rounded-full border-[#EFF0F6] px-4 py-3">
                                            <input
                                                required
                                                type="email"
                                                placeholder="example@email.com"
                                                className="outline-none flex-grow bg-transparent"
                                            />
                                            <EmailIcon />
                                        </div>
                                    </div>

                                    {/* Phone */}
                                    <div className="md:col-span-1">
                                        <label className="text-[#170F49] font-medium text-[16px] md:text-[18px]">
                                            Phone Number <span className="text-red-500">*</span>
                                        </label>
                                        <div className="flex mt-4 items-center border rounded-full border-[#EFF0F6] px-4 py-3">
                                            <input
                                                required
                                                type="tel"
                                                placeholder="+91 00000 00000"
                                                className="outline-none flex-grow bg-transparent"
                                            />
                                            <PhoneIcon />
                                        </div>
                                    </div>

                                    {/* Company */}
                                    <div className="md:col-span-1">
                                        <label className="text-[#170F49] font-medium text-[16px] md:text-[18px]">
                                            Company <span className="text-red-500">*</span>
                                        </label>
                                        <div className="flex mt-4 items-center border rounded-full border-[#EFF0F6] px-4 py-3">
                                            <input
                                                required
                                                type="text"
                                                placeholder="Company Name"
                                                className="outline-none flex-grow bg-transparent"
                                            />
                                            <CompanyIcon />
                                        </div>
                                    </div>
                                </div>
                            </form>
                        </div>
                    )}

                    {step === 2 && (
                        <div className="mt-10">
                            <h3 className="text-[22px] md:text-[24px] font-semibold text-[#170F49]">
                                Our Services
                            </h3>
                            <p className="text-base md:text-[18px] text-[#6F6C90] mt-1">
                                Please select which service you are interested in.
                            </p>
                            {/* Add your service selection UI here */}
                            <div className="grid grid-cols-2 gap-4 mt-6 pb-20">
                                <button className="border-2 border-[#EFF0F6] rounded-xl py-4 cursor-pointer flex items-center justify-center gap-2 hover:border-[#4A3AFF]"><span className="h-[66px] w-[66px] bg-[#4A3AFF]/15 rounded-full flex items-center justify-center"><DevelopIcon /></span>Development</button>
                                <button className="border-2 border-[#EFF0F6] rounded-xl py-4 cursor-pointer flex items-center justify-center gap-2 hover:border-[#4A3AFF]"><span className="h-[66px] w-[66px] bg-[#4A3AFF]/15 rounded-full flex items-center justify-center"><WebIcon /></span>Web Design</button>
                                <button className="border-2 border-[#EFF0F6] rounded-xl py-4 cursor-pointer flex items-center justify-center gap-2 hover:border-[#4A3AFF]"><span className="h-[66px] w-[66px] bg-[#4A3AFF]/15 rounded-full flex items-center justify-center"><WebIcon /></span>Marketing</button>
                                <button className="border-2 border-[#EFF0F6] rounded-xl py-4 cursor-pointer flex items-center justify-center gap-2 hover:border-[#4A3AFF]"><span className="h-[66px] w-[66px] bg-[#4A3AFF]/15 rounded-full flex items-center justify-center"><SettingIcon /></span>Other</button>
                            </div>
                        </div>
                    )}

                    {step === 3 && (
                        <div className="mt-10">
                            {/* Heading */}
                            <h3 className="text-[22px] md:text-[24px] font-semibold text-[#170F49]">
                                Tell us about your Project
                            </h3>
                            <p className="text-base md:text-[18px] text-[#6F6C90] mt-1">
                                Please select the project budget range you have in mind.
                            </p>

                            {/* Describe Textarea */}
                            <div className="mt-6">
                                <label className="block text-[#170F49] font-medium text-[16px] md:text-[18px] mb-2">
                                    Describe
                                </label>
                                <textarea
                                    rows={5}
                                    placeholder="Briefly describe your project..."
                                    className="w-full px-4 py-3 border border-[#EFF0F6] rounded-xl resize-none outline-none bg-[#FCFCFC]"
                                />
                            </div>

                            {/* Upload File */}
                            <div className="mt-6">
                                <label className="block text-[#170F49] font-medium text-[16px] md:text-[18px] mb-2">
                                    Upload file
                                </label>
                                <div className="flex items-center gap-4">
                                    <label className="cursor-pointer px-4 py-2 bg-[#4A3AFF]/15 text-[#4A3AFF] font-medium rounded-full text-sm">
                                        Upload file
                                        <input type="file" className="hidden" />
                                    </label>
                                    <span className="text-[#6F6C90] text-sm">No file selected</span>
                                </div>
                            </div>

                            {/* How did you hear about us? */}
                            <div className="mt-8">
                                <label className="block text-[#170F49] font-medium text-[16px] md:text-[18px] mb-3">
                                    How did you hear about us?
                                </label>
                                <div className="flex flex-wrap gap-4">
                                    {["Blog", "Facebook", "LinkedIn", "Other", "Referral"].map((source) => (
                                        <label
                                            key={source}
                                            className="flex items-center gap-2 text-[#6F6C90] text-sm"
                                        >
                                            <input type="checkbox" className="accent-[#4A3AFF]" />
                                            {source}
                                        </label>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}

                    {step === 4 && (
                        <div className="mt-10 text-center">
                            {/* Checkmark Icon */}
                            <div className="mx-auto w-[72px] h-[72px] flex items-center justify-center rounded-full bg-[#4A3AFF]/10 mb-6 relative">
                                <svg
                                    className="w-8 h-8 text-[#4A3AFF]"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth={2.5}
                                    viewBox="0 0 24 24"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                </svg>

                                {/* Optional: Background decorative icon */}
                                <div className="absolute -z-10 inset-0 flex items-center justify-center opacity-20">
                                    {/* Put any decorative SVG or background image here */}
                                    <div className="w-16 h-16 bg-[#4A3AFF]/10 rounded-full" />
                                </div>
                            </div>

                            {/* Heading */}
                            <h3 className="text-[20px] md:text-[24px] font-semibold text-[#170F49]">
                                Submit your quote request
                            </h3>

                            {/* Description */}
                            <p className="mt-3 text-[#6F6C90] text-[15px] md:text-[16px] max-w-md mx-auto leading-relaxed">
                                Please review all the information you previously typed in the past steps,
                                and if all is okay, submit your message to receive a project quote in 24 –
                                48 hours.
                            </p>

                            {/* Submit Button */}
                            <button
                                type="submit"
                                className="mt-6 bg-[#4A3AFF] text-white font-semibold px-6 py-3 rounded-full text-sm md:text-base"
                            >
                                Submit
                            </button>

                           
                        </div>
                    )}
                </div>

                {/* Navigation Buttons */}
                <div className="flex justify-end mt-8">
                    {step > 1 && (
                        <button
                            type="button"
                            onClick={handlePrev}
                            className="text-[#4A3AFF] border border-[#4A3AFF] rounded-full px-6 py-2 cursor-pointer"
                        >
                            Previous step
                        </button>
                    )}
                    <button
                        type="button"
                        onClick={handleNext}
                        className="bg-[#4A3AFF] text-white rounded-full px-6 py-2 ml-auto cursor-pointer"
                    >
                        {step === 4 ? "Submit" : "Next step"}
                    </button>
                </div>
            </div>
        </div>
    );
}
