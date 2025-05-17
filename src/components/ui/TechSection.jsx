import Image from "next/image";
import React from "react";
import arrowVector from "../../../public/images/arrow vector.png";
import leftellipse from "../../../public/images/left vector.png";
import rightellipse from "../../../public/images/right vector.png";

const TechSection = () => {
    return (
        <section className="relative overflow-hidden px-4 sm:px-6 lg:px-8 mt-20">
            {/* Background Ellipses */}
            <Image
                className="absolute left-0 top-1/4 w-24 sm:w-32 md:w-40"
                src={leftellipse}
                alt="left ellipse"
            />
            <Image
                className="absolute right-0 top-1/2 w-24 sm:w-32 md:w-40"
                src={rightellipse}
                alt="right ellipse"
            />

            {/* Text Content */}
            <div className="max-w-[751px] mx-auto text-center z-10 relative">
                <h1 className="text-[36px] sm:text-[48px] md:text-[60px] lg:text-[72px] font-semibold leading-tight text-[#151515]">
                    Learn. Build. Launch <br />
                    <span className="bg-gradient-to-t from-[#0923AD] to-[#3A5AFF] bg-clip-text text-transparent">
                        with Innovaft
                    </span>
                </h1>

                <p className="text-[#4F4F4F] text-base sm:text-lg md:text-[20px] mt-4 sm:mt-5 max-w-[599px] mx-auto leading-relaxed">
                    From websites to mobile apps, UI/UX to full-stack — we help businesses
                    go online and grow fast.
                </p>

                <button className="mt-6 sm:mt-8 bg-gradient-to-t from-[#0923AD] to-[#3A5AFF] text-white px-6 py-3 rounded-full font-semibold transition flex items-center mx-auto hover:scale-105 duration-200">
                    Get Started with Innovaft
                    <span className="ms-2.5">
                        <Image src={arrowVector} alt="arrow" width={14} height={11} />
                    </span>
                </button>

                <p className="mt-2.5 text-[#4F4F4F] text-sm sm:text-base font-normal">
                    No consultation fee. Talk to experts today.
                </p>
            </div>
        </section>
    );
};

export default TechSection;
