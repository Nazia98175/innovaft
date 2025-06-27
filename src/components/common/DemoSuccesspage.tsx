"use client";
import React, { useRef, useEffect, useState } from "react";
import Image from "next/image";
import { BookedDemo, BrochureDownload, LeftSideIcon } from "./Icons";
import gsap from "gsap";

interface Props {
    onClose: () => void;
    selectedCourse: string;
    selectedDateTime: string;
}

const DemoSuccessPage: React.FC<Props> = ({
    onClose,
    selectedCourse,
    selectedDateTime,
}) => {
    const modalRef = useRef<HTMLDivElement>(null);
    const closeButtonRef = useRef<HTMLButtonElement>(null);
    const xIconRef = useRef<SVGSVGElement>(null);

    // GSAP Animation Setup
    useEffect(() => {
        if (!xIconRef.current) return;

        const tl = gsap.timeline({ paused: true });

        // Initial animation setup
        tl.fromTo(xIconRef.current,
            { rotation: 0, scale: 1 },
            { rotation: 180, scale: 1.2, duration: 0.3, ease: "power2.out" }
        ).to(xIconRef.current,
            { rotation: 0, scale: 1, duration: 0.2, ease: "elastic.out(1, 0.5)" },
            "+=0.1"
        );

        // Hover animation
        const button = closeButtonRef.current;
        if (!button) return;

        const handleMouseEnter = () => {
            tl.restart();
            gsap.to(button, {
                backgroundColor: "rgba(0,0,0,0.1)",
                duration: 0.3,
            });
        };

        const handleMouseLeave = () => {
            gsap.to(button, {
                backgroundColor: "transparent",
                duration: 0.3,
            });
        };

        button.addEventListener("mouseenter", handleMouseEnter);
        button.addEventListener("mouseleave", handleMouseLeave);

        return () => {
            button.removeEventListener("mouseenter", handleMouseEnter);
            button.removeEventListener("mouseleave", handleMouseLeave);
            tl.kill();
        };
    }, []);

    // Close on outside click
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (modalRef.current && !modalRef.current.contains(event.target as Node)) {
                onClose();
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [onClose]);

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm overflow-y-auto min-h-screen px-2 sm:px-4 py-6">
            <div
                ref={modalRef}
                className="relative bg-white w-full max-w-[770px] rounded-3xl p-5 sm:p-6 text-center shadow-lg max-h-screen overflow-y-auto"
            >
                {/* Enhanced Animated Close Button with GSAP */}
                <button
                    ref={closeButtonRef}
                    className="absolute top-0 right-0 md:right-4 z-50 p-2 rounded-full transition-colors duration-300 focus:outline-none"
                    onClick={onClose}
                    aria-label="Close modal"
                >
                    <svg
                        ref={xIconRef}
                        className="w-6 h-6 text-gray-600 hover:text-red-500"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M6 18L18 6M6 6l12 12"
                        />
                    </svg>
                </button>

                {/* Rest of your modal content */}
                <h2 className="font-semibold text-[22px] sm:text-[28px] leading-tight">
                    Demo Booked <span className="gradient-text">Successfully</span>
                </h2>
                <p className="mt-2 text-[14px] sm:text-base text-shadeGrey">
                    Thank you for booking your free demo session!
                </p>

                <div className="sm:my-4 flex justify-center">
                    <BookedDemo />
                </div>

                <p className="font-medium text-sm sm:text-base max-w-[420px] mx-auto text-black">
                    We've received your details and will reach out shortly to confirm your time slot.
                </p>

                <div className="flex  items-center justify-center gap-3 mt-4">
                    <fieldset className="border border-[#01010114] rounded-full px-4 py-1 w-fit">
                        <legend className="font-normal text-[10px] px-1 text-left">Your selected course:</legend>
                        <label className="text-xs font-normal text-black">{selectedCourse}</label>
                    </fieldset>

                    <fieldset className="border border-[#01010114] rounded-full px-4 py-1 w-fit">
                        <legend className="font-normal text-[10px] px-1 text-left">Scheduled Date:</legend>
                        <label className="text-xs font-normal text-black">{selectedDateTime}</label>
                    </fieldset>
                </div>

                <div className="flex flex-col sm:flex-row justify-center items-center gap-5 mt-4">
                    <a
                        href="/brochure.pdf"
                        download
                        className="text-sm sm:text-base font-normal gradient-text flex items-center gap-2"
                    >
                        <BrochureDownload />
                        Download brochure
                    </a>
                </div>
            </div>
        </div>
    );
};

export default DemoSuccessPage;