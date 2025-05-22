import Image from "next/image";
import React from "react";

import desktop from "../../../public/images/display mockup.png"

const InterestedLearning = () => {
  return (
    <section className="flex flex-col-reverse md:flex-row items-center justify-between gap-8 pt-[263px] pb-10 max-w-[1184px] mx-auto px-4">
      {/* Left Column - Text Content */}
      <div className="w-full md:max-w-[527px]">
        <p className="text-lg font-poppins text-primary font-medium">
          interested in learning
        </p>

        <h1 className="title-heading text-black pt-4 md:pt-6">
          Want to <span className="text-blue-600">Build Websites</span> Like
          These?
        </h1>

        <p className="small-title text-shadeGrey  pt-2 sm:pt-4">
          Join our live training program and become a designer or developer in
          just 6 months.
        </p>

        <ul className="space-y-1 pt-5 md:pt-8 text-lg font-poppins text-mattBlack font-medium">
          <li className="flex items-start">
            <span className=" mr-2">•</span>
            <span>Learn UI/UX, HTML, CSS, JavaScript, React, and more</span>
          </li>
          <li className="flex items-start">
            <span className=" mr-2">•</span>
            <span>Work on real client projects</span>
          </li>
          <li className="flex items-start">
            <span className=" mr-2">•</span>
            <span>Get internship + certification</span>
          </li>
        </ul>
        <button className="mt-6 mx-auto md:mx-0 sm:mt-[20px]: md:mt-[40px] lg:mt-[52px] bg-gradient-to-t from-[#0923AD] to-[#3A5AFF] text-white px-6 py-3 rounded-full font-semibold transition flex items-center hover:scale-105 duration-200">
          Join Our Course
        </button>
      </div>

      {/* Right Column - Image */}
      <div className="w-full md:w-1/2 mt-8 md:mt-0">
        <div className="relative w-full h-80 md:h-96 lg:h-[450px]">
          {/* Replace with your actual image path */}
          <Image
            src={desktop}
            alt="Website mockup on computer screen"
            layout="fill"
            objectFit="contain"
            priority
          />
        </div>
      </div>
    </section>
  );
};

export default InterestedLearning;
