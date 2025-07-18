"use client";
import React from "react";
import { MinusIcon, PlusIcon } from "../common/Icons";

interface FAQItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onClick: () => void;
}

const FAQItem: React.FC<FAQItemProps> = ({
  question,
  answer,
  isOpen,
  onClick,
}) => {
  return (
    <div
      className={` rounded-xl transition-all duration-300 ${
        isOpen
          ? "bg-gradient-blue p-[1px]"
          : "bg-gradient-blue  p-[0.5px]"
      }`}
    >
      <div
        className={`bg-white rounded-xl p-4 md:p-6 w-full transition-all duration-300 cursor-pointer ${
          isOpen
            ? "shadow-[-1px_-3px_31.8px_0px_#3A5AFF1C]"
            : "shadow-none"
        }`}
      >
        <button
          onClick={onClick}
          aria-expanded={isOpen}
          className="flex items-center justify-between w-full text-left"
        >
          <div className="flex items-center gap-3 cursor-pointer">
            <h3
              className={`font-semibold text-base md:text-lg ${
                isOpen ? "text-gray-900" : "text-gray-800"
              }`}
            >
              {question}
            </h3>
          </div>

          <span className="text-[#0923AD] text-xl font-bold">
            {isOpen ? <MinusIcon /> : <PlusIcon />}
          </span>
        </button>

        <div
          className={`overflow-hidden transition-all duration-300 ease-in-out ${
            isOpen ? "max-h-60 mt-3" : "max-h-0"
          }`}
        >
          <p className="text-sm md:text-base text-gray-500 mb-4">{answer}</p>
        </div>
      </div>
    </div>
  );
};

export default FAQItem;
