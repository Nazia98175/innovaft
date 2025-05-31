"use client";

import Image from "next/image";

// Import icon components
import {
  SkillCss,
  SkillHtml,
  SkillJs,
  SkillNextjs,
  SkillPhotoshop,
  SkillReact,
  SkillTailwind,
  SkillTypeScript,
  SkillWordpress,
} from "../common/AppIcons";
import { degrees } from "framer-motion";

const skills = [
  { Component: SkillHtml, x: 150, y: -120 },
  { Component: SkillCss, x: 500, y: 0 },
  { Component: SkillJs, x: -250, y: -200 },
  { Component: SkillReact, x: 230, y: 30 },
  // { Component: SkillNode, x: -100, y: -180 },
  { Component: SkillTailwind, x: -250, y: 0 },
  { Component: SkillPhotoshop, x: 100, y: 150 },
  { Component: SkillWordpress, x: -150, y: 150 },
  { Component: SkillNextjs, x: -450, y: -150 },
  // and so on...
];

// const otherskills = [
//   {
//     Component: SkillTypeScript,
//     x: -350,
//     y: 180,
//     rotate: 60,
//     label: "TypeScript",
//   },
// ];
export default function SkillsSection() {
  return (
    <section
      style={{
        backgroundImage: `url("/images/section bg.png")`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
      className="min-h-screen w-full font-poppins flex justify-center items-center"
    >
      <div className="relative max-w-[1140px] w-full px-4 text-center my-30">
        <p className="text-white text-sm md:text-base lg:text-lg mb-2">
          Our Skills
        </p>
        <h2 className="heading-title text-white mb-12">Our Skills & Tools</h2>

        <div className="relative w-full h-[500px] mx-auto">
          {/* Center Fixed Logo */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[142px] h-[142px] rounded-full flex items-center justify-center   ">
            <Image
              src="/images/svg/innovaft-skill-logo.svg"
              alt="Center Logo"
              width={142}
              height={142}
            />
          </div>

          {/* Static Positioned Icons */}
          {skills.map((skill, idx) => {
            const IconComponent = skill.Component;
            return (
              <div
                key={idx}
                className="absolute"
                style={{
                  top: `calc(50% + ${skill.y}px)`,
                  left: `calc(50% + ${skill.x}px)`,
                  transform: "translate(-50%, -50%)",
                }}
              >
                <div className="relative w-16 h-16 md:w-[64.39px] md:h-[64.39px] flex items-center justify-center rounded-full">
                  {/* Outer ring (larger, soft) */}
                  <div className="absolute w-[80px] h-[80px] rounded-full border border-[#FFFFFF]/5"></div>

                  {/* Inner ring (smaller, stronger) */}
                  <div className="absolute w-full h-full rounded-full border-2 border-[#F2F2F2]/9"></div>

                  {/* Icon background glow */}
                  <div
                    className="relative z-10 w-full h-full rounded-full flex justify-center items-center"
                    style={{
                      background: "rgba(255, 255, 255, 0.03)",
                      boxShadow: "0 0 20px rgba(255, 255, 255, 0.1)",
                    }}
                  >
                    {/* Icon inner container with light gradient */}
                    <div
                      className="w-[94%] h-[95%] rounded-full flex justify-center items-center "
                      style={{
                        background:
                          "linear-gradient(315deg, rgba(255, 255, 255, 0.05))",
                      }}
                    >
                      <IconComponent />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
          {/* {otherskills.map((otherskill, idx) => {
            const IconComponent = otherskill.Component;
            return (
              <div
                key={idx}
                className="absolute"
                style={{
                  top: `calc(50% + ${otherskill.y}px)`,
                  left: `calc(50% + ${otherskill.x}px)`,
                  transform: `translate(-50%, -50%) rotate(${otherskill.rotate}deg)`,
                }}
              >
                <div
                  className="flex items-center gap-2 px-6 py-2 rounded-full border border-[#2E2E2E] bg-[#111111]"
                  style={{
                    transform: `rotate(-${otherskill.rotate}deg)`,
                  }}
                >
                  <IconComponent />
                  <span className="text-white font-semibold text-sm">
                    {otherskill.label}
                  </span>
                </div>
              </div>
            );
          })} */}
        </div>
      </div>
    </section>
  );
}
