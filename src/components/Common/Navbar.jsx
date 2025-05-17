"use client";
import Link from "next/link";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import logo from "../../../public/images/logo.png";
import arrowVector from "../../../public/images/arrow vector.png";
import noise from "../../../public/images/noise.png";

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    // Toggle body overflow when menu is open
    useEffect(() => {
        if (isOpen) {
            document.body.classList.add("overflow-hidden");
        } else {
            document.body.classList.remove("overflow-hidden");
        }

        // Cleanup on unmount
        return () => {
            document.body.classList.remove("overflow-hidden");
        };
    }, [isOpen]);

    return (
        <>
            <div className="flex items-center justify-between py-4 px-6 relative z-50 bg-white">
                {/* Logo */}
                <div className="cursor-pointer">
                    <Image className="h-auto w-[150px]  md:w-[209px]" src={logo} alt="Company logo" />
                </div>

                {/* Desktop Nav */}
                <div className="gap-7 items-center hidden lg:flex">
                    {["Home", "About", "Services", "Portfolio", "Blogs"].map((text) => (
                        <Link
                            key={text}
                            className="font-normal text-[16px] text-[#4F4F4F]"
                            href={"#"}
                        >
                            {text}
                        </Link>
                    ))}
                </div>

                {/* Join Now Button */}
                <div className="w-[186px] h-[55px] bg-[#3555F4] text-white sm:flex items-center rounded-[67px] justify-center relative z-10 hidden ">
                    <Image
                        className="absolute z-[-1] top-0 left-0 w-full h-full object-cover"
                        src={noise}
                        alt="noise"
                    />
                    <Link href={"/"}>Join Now</Link>
                    <span className="ms-2.5">
                        <Image src={arrowVector} alt="arrow" width={14} height={11} />
                    </span>
                </div>

                {/* Hamburger Button */}
                <div
                    onClick={() => setIsOpen(!isOpen)}
                    className="lg:hidden z-50 cursor-pointer"
                >
                    {isOpen ? (
                        // Close icon
                        <div className="text-2xl font-bold text-black">×</div>
                    ) : (
                        // Hamburger icon
                        <div className="flex flex-col gap-[4px]">
                            <span className="w-6 h-[2px] bg-black"></span>
                            <span className="w-6 h-[2px] bg-black"></span>
                            <span className="w-6 h-[2px] bg-black"></span>
                        </div>
                    )}
                </div>
            </div>


            {/* Mobile Menu Overlay */}
            {isOpen && (
                <div className="fixed inset-0 z-40 bg-white flex flex-col items-center justify-center gap-6 min-h-screen">
                    {["Home", "About", "Services", "Portfolio", "Blogs"].map((text) => (
                        <Link
                            key={text}
                            className="text-xl font-semibold text-[#4F4F4F]"
                            href={"#"}
                            onClick={() => setIsOpen(false)}
                        >
                            {text}
                        </Link>
                    ))}

                    <div className="w-[186px] h-[55px] bg-[#3555F4] text-white flex items-center rounded-[67px] justify-center relative z-10 sm:hidden ">
                        <Image
                            className="absolute z-[-1] top-0 left-0 w-full h-full object-cover"
                            src={noise}
                            alt="noise"
                        />
                        <Link href={"/"}>Join Now</Link>
                        <span className="ms-2.5">
                            <Image src={arrowVector} alt="arrow" width={14} height={11} />
                        </span>
                    </div>
                </div>
            )}


        </>
    );
};

export default Navbar;
