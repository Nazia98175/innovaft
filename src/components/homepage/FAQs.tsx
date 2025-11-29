"use client";
import { useState } from "react";
import AnimateHeight from "react-animate-height";
import { FaqMinusIcon, FaqPlusIcon } from "../common/Icons";
import { faqData } from "./Helper";

interface FAQItemType {
  q: string;
  a: string;
}

export default function FAQs() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  return (
    <section className="w-full min-h-screen faq-bg px-4 py-16 md:py-20 xl:py-[100px] overflow-hidden">
      <div className="absolute left-1/2 -translate-x-1/2 max-w-[754px] w-full h-full blur-[300px] pointer-events-none -top-[30%] bg-[radial-gradient(50%_50%_at_50%_50%,rgba(58,90,255,0.20)0%,rgba(58,90,255,0.00)_100%)]"></div>

      <div className="custom-container">
        <h2 className="text-center section-heading text-white">
          Frequently Asked Questions
        </h2>
        <p className="text-center !text-palladium mt-3 md:mt-4 paragraph-text max-w-[540px] mx-auto">
          We're here to help. If you didn't find the answer you were looking
          for, feel free to contact us anytime.
        </p>

        <div className="flex gap-5 mt-10 md:mt-14">
          {/* Left column (first 5 FAQs) */}
          <div className="space-y-5 w-full">
            {faqData.slice(0, 5).map((item, i) => (
              <FAQItem
                key={i}
                q={item.q}
                a={item.a}
                open={activeIndex === i}
                onToggle={() => setActiveIndex(activeIndex === i ? null : i)}
              />
            ))}
          </div>

          {/* Right column (remaining FAQs) */}
          <div className="space-y-5 w-full">
            {faqData.slice(5).map((item, i) => (
              <FAQItem
                w-full
                key={i + 5}
                q={item.q}
                a={item.a}
                open={activeIndex === i + 5}
                onToggle={() =>
                  setActiveIndex(activeIndex === i + 5 ? null : i + 5)
                }
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

interface FAQItemProps {
  q: string;
  a: string;
  open: boolean;
  onToggle: () => void;
}

function FAQItem({ q, a, open, onToggle }: FAQItemProps) {
  return (
    <div
      className={` ${
        open
          ? "faq-item-opened"
          : "bg-[rgba(255,255,255,0.01)] border-[rgba(246,246,246,0.16)]"
      }  rounded-xl overflow-hidden  border transition-all duration-300 backdrop-blur-[5px]`}
    >
      <button
        className={` ${
          open ? "" : "pb-5"
        } flex justify-between items-center cursor-pointer gap-4 xl:gap-[30px] w-full text-left px-4 pt-4 md:px-5 md:pt-5 font-quickSand`}
        onClick={onToggle}
      >
        <span className="text-base md:text-lg lg:text-xl xl:text-semibold font-quickSand font-medium text-[#F6F6F6]">
          {q}
        </span>

        <span
          className={`border border-[rgba(246,246,246,0.24)] p-3 xl:p-[14px] rounded-full h-10 w-10 xl:h-[52px] xl:w-[52px] flex justify-center items-center duration-300`}
        >
          {open ? <FaqMinusIcon /> : <FaqPlusIcon />}
        </span>
      </button>

      <AnimateHeight
        duration={400}
        height={open ? "auto" : 0}
        easing="ease-in-out"
      >
        <p className="text-base max-w-[85%] cursor-pointer w-full mt-3 md:text-lg lg:text-xl leading-[160%] text-light-slate font-poppins px-4 md:px-5 pb-5">
          {a}
        </p>
      </AnimateHeight>
    </div>
  );
}
