"use client";
import React, { useState } from "react";
import { MinusIcon, PlusIcon } from "../common/Icons";
import CommonButton from "../common/CommonButton";
import Link from "next/link";
import { questions } from "../common/Helper";

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div
      id="faq"
      className="py-8 md:py-16 px-4 max-w-[1184px] mx-auto bg-transparent overflow-visible relative z-10 font-poppins max-md:py-12"
    >
      <div className="text-center max-w-[534px] w-full mx-auto">
        <p className="text-center text-[#3A5AFF] text-lg font-medium">FAQ's</p>
        <h2 className="heading-title text-mattBlack">
          Frequently{" "}
          <span className="bg-gradient-to-t from-[#0923AD] to-[#3A5AFF] bg-clip-text text-transparent">
            Asked
          </span>{" "}
          Questions
        </h2>
      </div>

      {/* FAQ Grid Custom Layout (3 cards left, 3 cards right) */}
      <div className="mt-6 md:mt-10 flex flex-col md:flex-row gap-3 md:gap-6">
        {/* Left Column (First 3 Questions) */}
        <div className="flex flex-col gap-3 md:gap-6 w-full md:w-1/2">
          {questions.slice(0, 3).map((q, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="bg-white rounded-xl p-4 md:p-6 shadow-[-1px_-3px_31.8px_0px_#3A5AFF1C] transition-all duration-300 cursor-pointer"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex items-start justify-between w-full text-left cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-[#0923AD] text-xl font-bold">
                      {isOpen ? <MinusIcon /> : <PlusIcon />}
                    </span>
                    <h3
                      className={`font-semibold text-base md:text-lg ${
                        isOpen ? "text-gray-900" : "text-gray-800"
                      }`}
                    >
                      {q.question}
                    </h3>
                  </div>
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ease-in-out cursor-pointer ${
                    isOpen ? "max-h-60 mt-3" : "max-h-0"
                  }`}
                >
                  <p className="text-sm md:text-base text-gray-500 mb-4 pl-9">
                    {q.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Column (Last 3 Questions) */}
        <div className="flex flex-col gap-3 md:gap-6 w-full md:w-1/2">
          {questions.slice(3).map((q, index) => {
            const realIndex = index + 3;
            const isOpen = openIndex === realIndex;
            return (
              <div
                key={realIndex}
                className="bg-white rounded-xl p-6 shadow-[-1px_-3px_31.8px_0px_#3A5AFF1C] transition-all duration-300 cursor-pointer"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : realIndex)}
                  className="flex items-start justify-between w-full text-left cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-[#0923AD] text-xl font-bold">
                      {isOpen ? <MinusIcon /> : <PlusIcon />}
                    </span>
                    <h3
                      className={`font-semibold text-base md:text-lg ${
                        isOpen ? "text-gray-900" : "text-gray-800"
                      }`}
                    >
                      {q.question}
                    </h3>
                  </div>
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ease-in-out cursor-pointer ${
                    isOpen ? "max-h-60 mt-3" : "max-h-0"
                  }`}
                >
                  <p className="text-sm md:text-base text-gray-500 mb-4 pl-9">
                    {q.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* CTA Button */}
      <div className="flex justify-center mt-6 md:mt-10">
        <Link href="/book-a-free-demo">
          <CommonButton text="Ask More Questions" />
        </Link>
      </div>
    </div>
  );
}
