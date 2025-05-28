"use client";

import { motion } from "framer-motion";
import Image from "next/image";

// Import icon components
// import {
//   HtmlIcon,
//   CssIcon,
//   JsIcon,
//   TsIcon,
//   ReactIcon,
//   NodeIcon,
//   AdobeXdIcon,
//   PhotoshopIcon,
//   TailwindIcon,
//   NextjsIcon,
// } from "@/components/icons";
import { SkillHtml } from "../common/AppIcons";

const skills = [
  //   { Component: JsIcon, x: -200, y: -100 },
  { Component: SkillHtml, x: 150, y: -120 },
  //   { Component: CssIcon, x: -180, y: 120 },
  //   { Component: TsIcon, x: 180, y: 100 },
  //   { Component: ReactIcon, x: -100, y: -180 },
  //   { Component: NodeIcon, x: 100, y: -180 },
  //   { Component: AdobeXdIcon, x: -250, y: 0 },
  //   { Component: PhotoshopIcon, x: 250, y: 0 },
  //   { Component: TailwindIcon, x: 0, y: -250 },
  //   { Component: NextjsIcon, x: 0, y: 250 },
];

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
      <div className="relative max-w-[1140px] w-full px-4 text-center">
        <p className="text-white uppercase text-sm mb-2">Our Skills</p>
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-12">
          Our Skills & Tools
        </h2>

        <div className="relative w-full h-[500px] mx-auto">
          {/* Center Fixed Logo */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[142px] h-[142px] rounded-full flex items-center justify-center shadow-lg">
            <Image
              src="/images/svg/innovaft-skill-logo.svg"
              alt="Center Logo"
              width={60}
              height={60}
            />
          </div>

          {/* Floating Icons */}
          {skills.map((skill, idx) => {
            const IconComponent = skill.Component;
            return (
              <motion.div
                key={idx}
                className="absolute w-16 h-16 md:w-20 md:h-20 rounded-full border"
                style={{
                  top: "50%",
                  left: "50%",
                  background: "#FFFFFF0A",
                  border: "1px solid #EAEAEA1A",
                  boxShadow: "0px 0px 18px 0px #FFFFFF12",
                  backdropFilter: "blur(41.9px)",
                }}
                initial={{ x: skill.x, y: skill.y }}
                animate={{
                  y: [skill.y, skill.y - 15, skill.y],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: idx * 0.2,
                }}
              >
                {/* Inner Gradient Container */}
                <div
                  className="w-full h-full rounded-full flex justify-center items-center"
                  style={{
                    background:
                      "linear-gradient(315deg, rgba(254, 254, 254, 0.04) 13.29%, rgba(251, 251, 251, 0.04) 45.11%, rgba(242, 242, 242, 0.04) 69.15%, rgba(231, 231, 231, 0.04) 84%)",
                    backdropFilter: "blur(66px)",
                  }}
                >
                  <IconComponent />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
