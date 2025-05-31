import React, { useRef, useEffect } from "react";
import { motion, useScroll, useTransform, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";
import GlowingButton from "@/components/common/GlowindButton";
import Image from "next/image";
import pipe from "../../../public/images/pipe.png";
import innovaft from "../../../public/images/innovaft icon.png";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import gsap from "gsap";



gsap.registerPlugin(ScrollTrigger);

export default function WhyChooseUs() {
  // const sectionRef = useRef(null);
  // const { scrollYProgress } = useScroll({
  //   target: sectionRef,
  //   offset: ["start start", "end end"],
  // });

  // const y = useTransform(scrollYProgress, [0, 1], ["0%", "90%"]);

  const iconRef = useRef(null);
  const sectionRef = useRef(null);

  useEffect(() => {
    if (!iconRef.current || !sectionRef.current) return;

    gsap.fromTo(
      iconRef.current,
      { y: 0 },
      {
        y: 900 + 80,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top start",
          end: "bottom bottom",
          scrub: true,
        },
      }
    );
  }, []);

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
    <section

      className="min-h-screen bg-black text-white flex items-center justify-center px-4 sm:px-6 md:px-12 py-16"
    >
      <div className="max-w-7xl w-full flex flex-col lg:flex-row justify-between gap-16 md:gap-[80px] items-start relative h-full">
        {/* Left Column */}
        <div className="space-y-6 lg:sticky top-24 max-w-full lg:max-w-[450px] ">
          <GlowingButton />
          <h2 className="text-3xl sm:text-4xl md:text-[40px] lg:text-[48px] font-semibold leading-[120%]">
            Our success{" "}
            <span className="whitespace-nowrap">begins with yours</span>
          </h2>
          <p className="text-[#B2B2B2] text-sm sm:text-base font-normal leading-[150%]">
            We measure our success by your growth, delivering innovative
            solutions that support your goals, vision and long-term digital
            impact.
          </p>
        </div>

        {/* Center Vertical Line + Icon */}
        <div ref={sectionRef} className="hidden lg:flex justify-center relative w-20 min-h-screen">
          <div className="relative w-[92px] h-full z-0">
            <Image src={pipe} alt="pipe" className="w-full h-full object-cover" />
          </div>
          <div
            ref={iconRef}
            className="absolute top-10 left-1/2 -translate-x-1/2 w-[80px] h-[80px] z-10"
          >
            <Image className="h-full w-full" src={innovaft} alt="icon"  />
          </div>
        </div>


        {/* Right Column */}
        <div className="space-y-16 max-w-full md:max-w-[502px]">
          {items.map((item, i) => {
            const controls = useAnimation();
            const [ref, inView] = useInView({
              triggerOnce: false,
              threshold: 0.2,
            });

            useEffect(() => {
              if (inView) {
                controls.start({ opacity: 1, y: 0 });
              } else {
                controls.start({ opacity: 0, y: 30 });
              }
            }, [inView, controls]);

            return (
              <motion.div
                key={i}
                ref={ref}
                animate={controls}
                initial={{ opacity: 0, y: 30 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="space-y-2"
              >
                <h3 className="text-2xl sm:text-3xl lg:text-[25px] xl:text-[35px] font-medium text-white max-lg:whitespace-nowrap">
                  {item.title}
                </h3>
                <p className="text-[#B2B2B2] text-base sm:text-lg lg:text-[20px] xl:text-[22px] leading-[140%] font-medium">
                  {item.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
