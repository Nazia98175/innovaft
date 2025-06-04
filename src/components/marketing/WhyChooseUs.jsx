import React, { useRef, useEffect } from "react";
import { motion, useScroll, useTransform, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";
import GlowingButton from "@/components/common/GlowindButton";
import Image from "next/image";
import pipe from "../../../public/images/pipe.png";
import innovaft from "../../../public/images/innovaft icon.png";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import gsap from "gsap";
import { SpecializedIcon } from "../common/MainIcons";
import ChooseBox from "./ChooseBox";

gsap.registerPlugin(ScrollTrigger);

export default function WhyChooseUs() {
  const items = [
    {
      title: "Specialized Expertise",
      desc: "Our team is highly skilled in advanced programming languages, modern frameworks, and robust database systems.",
    },
    {
      title: "Full Stack Development",
      desc: "We build complete solutions — managing both frontend and backend — for seamless performance and a unified user experience.",
    },
    {
      title: "Committed Manager",
      desc: "Every project gets a dedicated manager who collaborates with you and guides progress from planning to launch.",
    },
    {
      title: "Efficient Execution",
      desc: "Enhance user engagement & increase conversions with an exceptional UI/UX design.",
    },
    {
      title: "Effective Communication",
      desc: "Our consultants combine technical expertise with excellent communication, ensuring a smooth and productive collaboration.",
    },
    {
      title: "Trusted Support",
      desc: "From edits to new features — we're always here to help keep your website updated and evolving.",
    },
  ];

  return (
    <section className="min-h-screen bg-black text-white flex items-center justify-center px-4 sm:px-6 md:px-12 py-16">
      <div className="max-w-[1150px] flex flex-col mx-auto relative">
        <div className="relative mb-12 lg:mb-0 flex justify-center items-center lg:absolute lg:block flex-col gap-3 w-full lg:top-10 lg:left-0 z-[11]">
          <div className="flex flex-col gap-3">
            <h2 className="lg:max-w-[50%] text-center lg:text-start leading-[1] font-[200] text-[16px] font-poppins">
              Why Choose Us
            </h2>
            <h2 className="max-w-[350px] text-center lg:text-start w-full leading-[1.2] font-semibold text-[30px] sm:text-[35px] font-poppins">
              Our success begins with yours
            </h2>
          </div>

          <p className="max-w-[550px] mt-3 lg:max-w-[450px] text-center lg:text-start leading-[1.5] font-[200] text-[16px] sm:text-[20px] font-poppins">
            We measure our success by your growth, delivering innovative
            solutions that support your goals, vision, and long-term digital
            impact.
          </p>
        </div>
        <div className="grid relative gap-3 w-full grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
          <div className="bg-[#3552E7] pointer-events-none absolute top-0 left-0 w-[400px] aspect-square blur-[280px]"></div>
          <div className="bg-[#3552E7] pointer-events-none absolute bottom-0 right-0 w-[100px] aspect-square blur-[100px]"></div>
          <div className="hidden lg:block p-10"></div>
          <div className="hidden lg:block p-10"></div>
          <ChooseBox />
          <div className="hidden lg:block p-10"></div>
          <ChooseBox />
          <ChooseBox />
          <ChooseBox />
          <ChooseBox />
          <ChooseBox />
        </div>
      </div>
    </section>
  );
}
