"use client";
import React, { useRef, useEffect } from "react";
import Image from "next/image";
import { BrochureDownload, LeftSideIcon } from "./Icons";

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
                className="relative bg-white w-full max-w-[580px] rounded-3xl p-5 sm:p-8 text-center shadow-lg max-h-screen overflow-y-auto"
            >
                {/* Close Button */}
                <button
                    className="absolute top-3 right-3 text-xl text-gray-400 hover:text-black"
                    onClick={onClose}
                >
                    &times;
                </button>

                {/* Title */}
                <h2 className="font-semibold text-[22px] sm:text-[28px] leading-tight">
                    Demo Booked <span className="gradient-text">Successfully</span>
                </h2>
                <p className="mt-2 text-[14px] sm:text-base text-shadeGrey">
                    Thank you for booking your free demo session!
                </p>

                {/* Illustration */}
                <div className="my-5 sm:my-6">
                    <Image
                        src={"/images/demoBooked.png"}
                        alt="Demo Success"
                        width={200}
                        height={150}
                        className="mx-auto"
                    />
                </div>

                {/* Description */}
                <p className="font-medium text-sm sm:text-base max-w-[420px] mx-auto text-black">
                    We've received your details and will reach out shortly to confirm your time slot.
                </p>

                {/* Info Fields */}
                <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-5">
                    <fieldset className="border border-[#01010114] rounded-full px-4 py-1 w-fit">
                        <legend className="font-normal text-[10px] px-1 text-left">Your selected course:</legend>
                        <label className="text-xs font-normal text-black">{selectedCourse}</label>
                    </fieldset>

                    <fieldset className="border border-[#01010114] rounded-full px-4 py-1 w-fit">
                        <legend className="font-normal text-[10px] px-1 text-left">Scheduled Date:</legend>
                        <label className="text-xs font-normal text-black">{selectedDateTime}</label>
                    </fieldset>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row justify-center items-center gap-5 mt-7">
                    <button
                        className="text-sm sm:text-base font-normal text-black flex items-center gap-2"
                        onClick={onClose}
                    >
                        <LeftSideIcon />
                        Back to home
                    </button>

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
