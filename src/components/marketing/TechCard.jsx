"use client";
import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { projects } from "@/components/Helper/TechCardData";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const TechCard = () => {
    const sliderRef = useRef(null);
    const containerRef = useRef(null);
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        // Check if mobile on mount and resize
        const checkMobile = () => {
            setIsMobile(window.innerWidth <= 768);
        };
        checkMobile();
        window.addEventListener('resize', checkMobile);

        const element = sliderRef.current;
        const container = containerRef.current;

        // Calculate the offset needed to center the cards
        const calculateCenterOffset = () => {
            if (!element.firstChild) return 0;
            return (container.offsetWidth - element.firstChild.offsetWidth) / 2;
        };

        // Calculate total scrollable distance
        const calculateMaxScroll = () => {
            return element.scrollWidth - container.offsetWidth;
        };

        // Initialize animation
        const initAnimation = () => {
            const centerOffset = calculateCenterOffset();
            const maxScroll = calculateMaxScroll();

            ScrollTrigger.killAll();

            gsap.to(element, {
                x: () => {
                    if (isMobile) {
                        return `-${maxScroll}px`;
                    } else {
                        return `-${Math.max(0, maxScroll - centerOffset)}px`;
                    }
                },
                ease: "none",
                scrollTrigger: {
                    trigger: container,
                    start: "top top top",
                    end: () => `+=${element.scrollWidth}`,
                    scrub: 1,
                    pin: true,
                    anticipatePin: 1,
                    invalidateOnRefresh: true,
                    markers: false, // Set to true for debugging
                },
            });

            // Initial positioning to center the first card on desktop
            if (!isMobile) {
                gsap.set(element, { x: centerOffset });
            } else {
                gsap.set(element, { x: 0 });
            }
        };

        initAnimation();

        // Re-init on resize
        const handleResize = () => {
            initAnimation();
        };
        window.addEventListener('resize', handleResize);

        return () => {
            window.removeEventListener('resize', handleResize);
            window.removeEventListener('resize', checkMobile);
            ScrollTrigger.killAll();
        };
    }, [isMobile]);

    return (
        <section ref={containerRef} className="overflow-hidden relative" style={{ height: '80vh' }}>
            <div ref={sliderRef} className="flex gap-6 w-max px-4 absolute left-0 h-full items-center">
                {projects.map((project) => (
                    <div
                        key={project.id}
                        style={{ boxShadow: "0px 2px 76px rgba(0,0,0,0.1)" }}
                        className={`flex-shrink-0 ${isMobile ? 'w-[85vw]' : 'w-[500px]'} rounded-[16px] overflow-hidden bg-white`}
                    >
                        <div className="w-full aspect-video relative">
                            <Image
                                src={project.image}
                                alt={project.title}
                                fill
                                className="object-cover"
                            />
                        </div>

                        <div className="pt-6 px-4 pb-4">
                            <div className="flex items-center gap-2 mb-3 flex-wrap">
                                <span
                                    className={`text-[10px] font-semibold px-2 py-1 rounded-full flex items-center gap-[5px] ${project.status === "FINAL"
                                        ? "bg-[#D7FF81] text-[#151515]"
                                        : "bg-[#FFCF4B] text-[#151515]"
                                        }`}
                                >
                                    <svg width="6" height="6" viewBox="0 0 6 6" fill="none">
                                        <circle cx="3.0879" cy="3.01783" r="2.52198" fill="#151515" />
                                    </svg>
                                    {project.status}
                                </span>
                                <span className="text-[10px] font-semibold text-[#4F4F4F] bg-[#0000001A] px-2 py-1 rounded-[25px]">
                                    WEBSITE
                                </span>
                                <span className="text-[10px] font-semibold text-[#4F4F4F] bg-[#0000001A] px-2 py-1 rounded-[25px]">
                                    {project.date}
                                </span>
                            </div>

                            <h3 className="text-[24px] font-semibold text-[#151515] mt-2">
                                {project.title}
                            </h3>
                            <p className="text-base font-normal text-[#4F4F4F] mt-2">
                                {project.description}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default TechCard;