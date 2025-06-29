"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion"; // Import Framer Motion

// Import icon components
import {
  SkillCss,
  SkillHtml,
  SkillJs,
  SkillNextjs,
  SkillPhotoshop,
  SkillReact,
  SkillTailwind,
  SkillWordpress,
} from "../common/AppIcons";

// Skills with raw x/y positions
const skills = [
  { Component: SkillHtml, x: 150, y: -120 },
  { Component: SkillCss, x: 500, y: 0 },
  { Component: SkillJs, x: -250, y: -200 },
  { Component: SkillReact, x: 230, y: 30 },
  { Component: SkillTailwind, x: -250, y: 0 },
  { Component: SkillPhotoshop, x: 100, y: 150 },
  { Component: SkillWordpress, x: -150, y: 150 },
  { Component: SkillNextjs, x: -450, y: -150 },
];

export default function SkillsSection() {
  const [containerSize, setContainerSize] = useState({
    width: 1140,
    height: 500,
  });

  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);

    const handleResize = () => {
      const width = window.innerWidth > 1140 ? 1140 : window.innerWidth;
      setContainerSize({
        width,
        height: 500,
      });
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const clamp = (value: number, min: number, max: number) =>
    Math.max(min, Math.min(value, max));

  const calculateScaleFactor = () => {
    const iconSize = containerSize.width < 768 ? -40 : 80;
    const padding = -40;

    const maxX = Math.max(...skills.map((s) => Math.abs(s.x)));
    const maxY = Math.max(...skills.map((s) => Math.abs(s.y)));

    const availableX = containerSize.width / 2 - iconSize / 40 - padding;
    const availableY = containerSize.height / 2 - iconSize / 40 - padding;

    const scaleX = availableX / maxX;
    const scaleY = availableY / maxY;

    return Math.min(scaleX, scaleY, 1); // never upscale
  };

  const scaleFactor = calculateScaleFactor();
  const iconSize = containerSize.width < 768 ? 30 : 80;

  // Animation variants for floating effect
  const floatingAnimation = {
    float: {
      y: [0, -15, 0],
      rotate: [0, 5, -5, 0],
      transition: {
        duration: 3 + Math.random() * 2, // Random duration between 3-5 seconds
        repeat: Infinity,
        ease: "easeInOut",
      },
    },
  };

  // Animation variants for entry animation
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.5 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        type: "spring",
        damping: 10,
        stiffness: 100,
      },
    },
  };

  return (
    <section
      style={{
        backgroundImage: `url("/images/section-bg.png")`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
      className="w-full font-poppins flex justify-center items-center overflow-hidden"
    >
      <div className="relative max-w-[1140px] w-full px-4 text-center my-8 md:my-16 lg:my-30">
        <div className="mb-4 md:mb-12 max-w-[450px] w-full mx-auto">
          <p className="text-white text-sm md:text-base lg:text-lg mb-2">
            Our Skills
          </p>
          <h2 className="heading-title text-white mb-2">Our Skills & Tools</h2>
          <p className="text-white mb-4 text-xs md:text-sm max-w-[320px] md:max-w-[400px] w-full mx-auto">
            We empower our students with the most in-demand design and
            development tools used by top tech companies worldwide.
          </p>
        </div>

        {/* Render visual part only on client to avoid hydration mismatch */}
        {isClient && (
          <motion.div
            className="relative w-full h-[300px] md:h-[400px] lg:h-[500px] mx-auto overflow-hidden"
            initial="hidden"
            animate="visible"
            variants={containerVariants}
          >
            {/* Center Fixed Logo */}
            <motion.div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[142px] h-[142px] rounded-full flex items-center justify-center z-10"
              variants={itemVariants}
            >
              <Image
                src="/images/innovaft-circle-logo.png"
                alt="Center Logo"
                width={142}
                height={142}
                className="w-[80px] md:w-[142px] h-[80px] md:h-[142px]"
              />
            </motion.div>

            {/* Positioned Skill Icons */}
            {skills.map((skill, idx) => {
              const IconComponent = skill.Component;

              const offsetX = clamp(
                skill.x * scaleFactor,
                -containerSize.width / 1 + iconSize,
                containerSize.width / 1 - iconSize
              );
              const offsetY = clamp(
                skill.y * scaleFactor,
                -containerSize.height / 2 + iconSize,
                containerSize.height / 2 - iconSize
              );

              return (
                <motion.div
                  key={idx}
                  className="absolute"
                  style={{
                    top: `calc(50% + ${offsetY}px)`,
                    left: `calc(50% + ${offsetX}px)`,
                    transform: "translate(-50%, -50%)",
                    width: `${iconSize}px`,
                    height: `${iconSize}px`,
                  }}
                  variants={itemVariants}
                  animate="float"
                  variants={floatingAnimation}
                >
                  <div className="relative w-8 h-8 lg:w-[64.39px] lg:h-[64.39px] flex items-center justify-center rounded-full">
                    {/* Outer ring */}
                    <div className="absolute w-[50px] lg:w-[80px] h-[50px] lg:h-[80px] rounded-full border border-[#FFFFFF]/5"></div>

                    {/* Inner ring */}
                    <div className="absolute max-w-full w-full h-full rounded-full border-2 border-[#FFFFFF]/9"></div>

                    {/* Icon background */}
                    <div
                      className="relative z-10 w-full h-full rounded-full flex justify-center items-center"
                      style={{
                        background: "rgba(255, 255, 255, 0.03)",
                        boxShadow: "0 0 20px rgba(255, 255, 255, 0.1)",
                      }}
                    >
                      <div
                        className="rounded-full flex justify-center items-center"
                        style={{
                          width: "94%",
                          height: "95%",
                          background:
                            "linear-gradient(315deg, rgba(255, 255, 255, 0.05))",
                        }}
                      >
                        <IconComponent />
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        )}
      </div>
    </section>
  );
}