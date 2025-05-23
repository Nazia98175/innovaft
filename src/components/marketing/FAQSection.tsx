"use client";
import React, { useState } from "react";
import { ExploreArrow, MinusIcon, PlusIcon } from "../common/Icons";

const developmentQuestions = [
  {
    question: "How long until we deliver your first blog post?",
    answer:
      "Really boy law county she unable her sister. Feet you off its like like six. Among sex are leave law built now. In built table in an rapid blush. Merits behind on afraid or warmly.",
  },
  {
    question: "How do we ensure code quality?",
    answer: "We use PR reviews, automated tests, and CI/CD pipelines.",
  },
  {
    question: "What technologies do we use?",
    answer: "React, Next.js, Tailwind CSS, and more.",
  },
  {
    question: "Can I suggest features?",
    answer: "Absolutely! We encourage your feedback during development.",
  },
];

const designQuestions = [
  {
    question: "What is the process for design?",
    answer:
      "We start with wireframes, then move to high-fidelity UI designs based on your feedback.",
  },
  {
    question: "Can I request design revisions?",
    answer: "Yes, you’re allowed multiple rounds of revision.",
  },
  {
    question: "Do you follow design systems?",
    answer: "We align with Material, Apple HIG, or custom systems.",
  },
  {
    question: "What design tools do you use?",
    answer: "Figma, Adobe XD, Illustrator depending on the project.",
  },
];

export default function FAQSection() {
  const [activeTab, setActiveTab] = useState<"Development" | "Design">(
    "Development"
  );
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const questions =
    activeTab === "Development" ? developmentQuestions : designQuestions;

  return (
    <div className="py-16 px-4 max-w-[1184px] mx-auto bg-transparent overflow-visible relative z-10 font-poppins">
      <div className="text-center max-w-[534px] w-full mx-auto">
        <p className="text-center text-[#3A5AFF] text-lg font-medium">FAQ's</p>
        <h2 className="text-[36px] md:text-[40px] lg:text-[48px] font-semibold text-mattBlack leading-[120%]">
          Frequently{" "}
          <span className="bg-gradient-to-t from-[#0923AD] to-[#3A5AFF] bg-clip-text text-transparent">
            Asked
          </span>{" "}
          Questions
        </h2>
      </div>
      {/* Tabs */}
      <div className="flex justify-center mt-8">
        <div className="relative inline-flex bg-[#EAEAEA] border border-[#EAEAEA]/10 backdrop-blur-[116.3px] rounded-full p-1 max-w-[385px] w-full h-[56px]">
          {/* Sliding background indicator */}
          <div
            className={`absolute top-1 left-1 h-[44px] w-[calc(50%-8px)] rounded-full transition-all duration-500 ease-in-out bg-[radial-gradient(50%_50%_at_50%_50%,_#0923AD_0%,_#3A5AFF_100%)] z-0
        ${activeTab === "Design" ? "translate-x-full" : "translate-x-0"}`}
          />

          {(["Development", "Design"] as const).map((tab) => {
            const isActive = activeTab === tab;
            return (
              <button
                key={tab}
                onClick={() => {
                  setActiveTab(tab);
                  setOpenIndex(null);
                }}
                className={`relative z-10 px-6 py-2 rounded-full font-semibold text-sm transition-all duration-300 ease-in-out transform cursor-pointer max-w-[210px] w-full 
            ${isActive ? "text-white" : "text-[#B2B2B2]"}`}
              >
                {tab}
              </button>
            );
          })}
        </div>
      </div>

      {/* FAQ Grid */}
      {/* FAQ Grid Custom Layout (2 cards left, 3 cards right) */}
      <div className="mt-10 flex flex-col md:flex-row gap-6">
        {/* Left Column (2 Cards) */}
        <div className="flex flex-col gap-6 w-full md:w-1/2">
          {questions.slice(0, 2).map((q, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="bg-white rounded-xl p-6 shadow-[-1px_-3px_31.8px_0px_#3A5AFF1C] transition-all duration-300 cursor-pointer"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex items-start justify-between w-full text-left cursor-pointer"
                >
                  <div className="flex items-center gap-3 ">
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
                    isOpen ? "max-h-40 mt-3" : "max-h-0"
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

        {/* Right Column (3 Cards) */}
        <div className="flex flex-col gap-6 w-full md:w-1/2">
          {questions.slice(1).map((q, index) => {
            const realIndex = index + 2; // adjust index for openIndex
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
                  <div className="flex items-center gap-3 ">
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
                    isOpen ? "max-h-40 mt-3" : "max-h-0"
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
      <div className="flex justify-center mt-10">
        <button
          className="bg-gradient-to-t from-[#0923AD] to-[#3A5AFF] flex items-center justify-center cursor-pointer gap-2 max-w-[269px] w-full h-[55px] text-white px-6 py-3 rounded-full font-bold transition duration-200 ease-in-out hover:scale-105 transform-gpu will-change-transform"
          style={{
            boxShadow: `0px 2px 1px 0px #FFFFFF40 inset, 0px -4px 2px 0px #00000040 inset, 0px 0px 1px 4px #FFFFFF1A`,
          }}
        >
          Ask More Questions <ExploreArrow />
        </button>
      </div>
    </div>
  );
}
