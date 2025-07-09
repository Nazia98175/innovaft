"use client";

import Image from "next/image";
import React from "react";
import studentimg from "/public/images/why-us.png"; // Replace with your image path
import {
  BookOpen,
  BriefCase,
  ClipboardCheck,
  Comments,
  PuzzlePiece,
} from "../common/Icons";

const features = [
  {
    icon: <PuzzlePiece />,
    title: "Master Problem Solving",
    desc: "Build strong logical thinking and tackle real-world challenges confidently.",
  },
  {
    icon: <BookOpen />,
    title: "Learn Tech In-Depth",
    desc: "Go beyond surface knowledge and dive deep into full tech stacks and industry practices.",
  },
  {
    icon: <Comments />,
    title: "Polish Communication & Soft Skills",
    desc: "Develop clear communication, teamwork, and presentation skills essential for success.",
  },
  {
    icon: <BriefCase />,
    title: "Craft a Winning Portfolio",
    desc: "Create standout projects and upgrade your LinkedIn profile to attract top employers.",
  },
  {
    icon: <ClipboardCheck />,
    title: "Ace Interviews with Mock Prep",
    desc: "Get ready for interviews through rigorous mock sessions and personalized feedback.",
  },
];

const WhyInnovaft: React.FC = () => {
  return (
    <section className="w-full flex justify-center pt-12 md:pt-24 pb-12 md:pb-24 bg-white font-poppins">
      <div className="max-w-[1140px] w-full mx-auto px-4 xl:px-0">
        {/* Right: Text + Feature List */}
        <div className="max-w-[675px] w-full mx-auto text-center mb-8">
          <p className="text-sm md:text-base lg:text-lg bg-gradient-to-t from-darkprimary to-[#3A5AFF] bg-clip-text text-transparent font-semibold mb-2">
            Why Choose Us
          </p>
          <h2 className="heading-title mb-4 text-mattBlack">
            Why Choose{" "}
            <span className="bg-gradient-to-t from-darkprimary to-[#3A5AFF] bg-clip-text text-transparent">
              Innovaft?
            </span>
          </h2>
          <p className="text-[#4F4F4F] mb-8 text-base font-normal ">
            At Innovaft, we don’t just teach tech skills — we shape confident
            professionals ready to thrive in the real world. Our mission is to
            make you 100% job-ready through a holistic, practical approach.
          </p>
        </div>
        <div className="justify-between flex flex-col gap-2 md:gap-0 lg:flex-row items-center max-w-[1140px] w-full mx-auto">
          {/* Left: Image Section */}
          <div className="relative w-full">
            <Image
              src={studentimg}
              alt="Innovaft Student"
              className="flex items-center m-auto w-full justify-center"
            />
            {/* Optional badge bubbles can be added with absolute positioning if required */}
          </div>
          <ul className="space-y-6">
            {features.map((feature, index) => (
              <li key={index} className="flex">
                <div>{feature.icon}</div>
                <div>
                  <h4 className="text-black sm:text-xl text-lg leading-[120%] font-medium font-poppins">
                    {feature.title}
                  </h4>
                  <p className="text-sm md:text-base text-[#4F4F4F] mt-1">
                    {feature.desc}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default WhyInnovaft;
