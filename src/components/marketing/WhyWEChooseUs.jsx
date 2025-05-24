import React, { useRef, useEffect } from "react";
import { motion, useScroll, useTransform, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";
import GlowingButton from "@/components/Common/GlowindButton"
import Image from "next/image";
import pipe from "../../../public/images/pipe.png";
import innovaft from "../../../public/images/innovaft icon.png";

export default function WhyChooseUs() {
    const sectionRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start center", "end end"],
    });

    const y = useTransform(scrollYProgress, [0, 1], ["0%", "90%"]);

    const items = [
        { title: "Specialized Expertise", desc: "Our team is highly skilled in advanced programming languages, modern frameworks, and robust database systems." },
        { title: "Full Stack Development", desc: "We build complete solutions — managing both frontend and backend — for seamless performance and a unified user experience." },
        { title: "Committed Manager", desc: "Every project gets a dedicated manager who collaborates with you and guides progress from planning to launch." },
        { title: "Efficient Execution", desc: "Enhance user engagement & increase conversions with an exceptional UI/UX design." },
        { title: "Effective Communication", desc: "Our consultants combine technical expertise with excellent communication, ensuring a smooth and productive collaboration." },
        { title: "Trusted Support", desc: "From edits to new features — we're always here to help keep your website updated and evolving." },
    ];

    return (
        <section
            ref={sectionRef}
            className="min-h-screen bg-black text-white flex items-center justify-center px-4 sm:px-6 md:px-12 py-16"
        >
            <div className="max-w-7xl w-full flex flex-col lg:flex-row justify-between gap-16 md:gap-[80px] items-start relative">
                {/* Left Column */}
                <div className="space-y-6 lg:sticky top-24 max-w-full lg:max-w-[450px]">
                    <GlowingButton />
                    <h2 className="text-3xl sm:text-4xl md:text-[40px] lg:text-[48px] font-semibold leading-[120%]">
                        Our success <span className="whitespace-nowrap">begins with yours</span>
                    </h2>
                    <p className="text-[#B2B2B2] text-sm sm:text-base font-normal leading-[150%]">
                        We measure our success by your growth, delivering innovative solutions that support your goals,
                        vision and long-term digital impact.
                    </p>
                </div>

                {/* Center Vertical Line + Icon */}
                <div className="hidden lg:flex justify-center relative w-20">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[92px] z-0">
                        <Image className="h-[1200px] w-[92px]" src={pipe} alt="pipe" />
                    </div>
                    <motion.div
                        style={{ y }}
                        className="absolute top-0 left-1/2 -translate-x-1/2 w-[92px] h-[92px] rounded-full z-10"
                    >
                        <Image src={innovaft} alt="icon" width={92} height={92} />
                    </motion.div>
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
                                <h3 className="text-2xl sm:text-3xl lg:text-[36px] font-medium text-white">
                                    {item.title}
                                </h3>
                                <p className="text-[#B2B2B2] text-base sm:text-lg lg:text-[22px] leading-[140%] font-medium">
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
