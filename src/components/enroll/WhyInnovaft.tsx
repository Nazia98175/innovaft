"use client";

import Image from "next/image";
import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import studentimg from "../../../public/images/why-innovaft-1.png";
import readyflex from "../../../public/images/why-innovaft-2.png";

// Register the ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

const WhyInnovaft: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const contentRefs = useRef<Array<HTMLElement | null>>([]);

  const addToRefs = (el: HTMLElement | null) => {
    if (el && !contentRefs.current.includes(el)) {
      contentRefs.current.push(el);
    }
  };

  useEffect(() => {
    if (sectionRef.current) {
      // Set initial state
      gsap.set(contentRefs.current, { opacity: 0, y: 50 });

      // Animate to visible on scroll
      gsap.to(contentRefs.current, {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          toggleActions: "play none none none",
        },
        y: 0,
        opacity: 1,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out",
      });
    }
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full flex justify-center py-16 bg-white overflow-hidden"
    >
      <div className="max-w-[1175px] w-full px-4 flex flex-col-reverse md:flex-row justify-between">
        {/* Left content */}
        <div className="flex flex-col max-w-[611px] w-full">
          <p
            ref={(el) => addToRefs(el)}
            className="text-sm text-primary font-semibold mb-2"
          >
            Why Choose Us
          </p>
          <h2
            ref={(el) => addToRefs(el)}
            className="text-[36px] md:text-[40px] lg:text-[48px] leading-[120%] font-semibold mb-4 text-mattBlack"
          >
            Why Choose <span className="text-primary">Innovaft?</span>
          </h2>
          <p
            ref={(el) => addToRefs(el)}
            className="text-[#4F4F4F] mb-6 max-w-[611px] w-full text-base font-normal"
          >
            Lorem ipsum dolor sit amet consectetur. Tortor ultricies consectetur
            nisl dictumst id sodales sed sem. Ipsum massa diam ipsum cras vitae
            integer. Blandit at habitasse ullamcorper.
          </p>
          <ul
            ref={(el) => addToRefs(el)}
            className="space-y-4 mb-6 text-mattBlack ml-8 text-base md:text-[22px]"
          >
            <li className="flex items-start">
              <span className="mr-2 font-medium">1.</span> Explore Your
              Potential
            </li>
            <li className="flex items-start">
              <span className="mr-2 font-medium">2.</span> Build to Impress
            </li>
            <li className="flex items-start">
              <span className="mr-2 font-medium">3.</span> Get Pro Feedback
            </li>
            <li className="flex items-start">
              <span className="mr-2 font-medium">4.</span> Launch Your Career
            </li>
          </ul>
          <div ref={(el) => addToRefs(el)} className="flex justify-start">
            <button className="bg-gradient-to-t from-[#0923AD] to-primary cursor-pointer text-white px-8 py-4 rounded-full font-semibold text-sm sm:text-base md:text-lg transition hover:scale-105 duration-200">
              Join Our Program
            </button>
          </div>
        </div>

        {/* Right content */}
        <div className="flex justify-start relative">
          <div
            ref={(el) => addToRefs(el)}
            className="absolute z-10 max-w-full md:max-w-[427px] w-full h-[283px] transform md:-translate-x-1/2 -bottom-0 md:-bottom-10 opacity-0 translate-y-12"
          >
            <Image
              src={readyflex}
              alt="Ready to Flex"
              className="w-full h-full object-contain"
            />
          </div>
          <div
            ref={(el) => addToRefs(el)}
            className="max-w-full md:max-w-[437.1px] w-full h-[417.86px] relative z-0 mt-0 md:mt-25 opacity-0 translate-y-12"
          >
            <Image
              src={studentimg}
              alt="Student"
              className="w-full h-full object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyInnovaft;
