// components/ProjectCarousel.tsx

"use client";
import { useState } from "react";
import Image from "next/image";

const projects = [
  {
    id: 1,
    title: "Zeel AI A Business Growth",
    image: "/images/project-carousel-1.png",
    tech: [
      "/images/svg/figma-icon.svg",
      "/images/svg/css-icon.svg",
      "/images/svg/html-icon.svg",
    ],
    delivery: "Three Days Delivered Time",
  },
  {
    id: 2,
    title: "Zeel AI A Business Growth",
    image: "/images/project-carousel-2.png",
    tech: [
      "/images/svg/figma-icon.svg",
      "/images/svg/css-icon.svg",
      "/images/svg/html-icon.svg",
    ],
    delivery: "Three Days Delivered Time",
  },
  {
    id: 3,
    title: "Zeel AI A Business Growth",
    image: "/images/project-carousel-1.png",
    tech: [
      "/images/svg/figma-icon.svg",
      "/images/svg/css-icon.svg",
      "/images/svg/html-icon.svg",
    ],
    delivery: "Three Days Delivered Time",
  },
  {
    id: 4,
    title: "Zeel AI A Business Growth",
    image: "/images/project-carousel-2.png",
    tech: [
      "/images/svg/figma-icon.svg",
      "/images/svg/css-icon.svg",
      "/images/svg/html-icon.svg",
    ],
    delivery: "Three Days Delivered Time",
  },
  {
    id: 5,
    title: "Zeel AI A Business Growth",
    image: "/images/project-carousel-1.png",
    tech: [
      "/images/svg/figma-icon.svg",
      "/images/svg/css-icon.svg",
      "/images/svg/html-icon.svg",
    ],
    delivery: "Three Days Delivered Time",
  },
  {
    id: 6,
    title: "Zeel AI A Business Growth",
    image: "/images/project-carousel-2.png",
    tech: [
      "/images/svg/figma-icon.svg",
      "/images/svg/css-icon.svg",
      "/images/svg/html-icon.svg",
    ],
    delivery: "Three Days Delivered Time",
  },
  // Add more if needed
];

const ProjectCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prev = () => {
    setCurrentIndex((prev) => (prev === 0 ? projects.length - 1 : prev - 1));
  };

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % projects.length);
  };

  return (
    <section className="py-16 px-4 bg-gradient-to-r from-white via-blue-50 to-white relative max-w-[1184px] mx-auto">
      <div>
        {/* Title and CTA */}
        <div className="flex justify-between items-center mb-8 flex-wrap gap-4">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              See What <span className="text-blue-600">We’ve Built</span>
            </h2>
            <p className="text-gray-600 mt-2">
              A quick look at our impactful and beautifully designed solutions.
            </p>
          </div>
          <button className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-5 py-2 rounded-full shadow hover:scale-105 transition">
            Explore More →
          </button>
        </div>

        {/* Cards */}
        <div className="flex items-center gap-4 relative">
          {/* Left Arrow */}
          <button
            onClick={prev}
            className="p-2 rounded-full absolute -left-14 bg-white border shadow hover:scale-105 transition"
          >
            ←
          </button>

          {/* Project Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 ">
            {projects.slice(currentIndex, currentIndex + 2).map((project) => (
              <div
                key={project.id}
                className="bg-white rounded-2xl max-w-[559px] w-full h-[511px] shadow-lg p-4 transition hover:cursor-pointer transform hover:scale-105"
              >
                <Image
                  src={project.image}
                  alt={project.title}
                  width={800}
                  height={600}
                  className="rounded-xl object-cover w-full h-[361px]"
                />
                <div className="flex justify-between">
                  {" "}
                  <h3 className="mt-4 font-semibold text-lg text-gray-800">
                    {project.title}
                  </h3>
                  {/* Tech stack */}
                  <div className="flex justify-between mt-4 gap-4">
                    {project.tech.map((icon, i) => (
                      <Image
                        key={i}
                        src={icon}
                        alt="tech"
                        width={24}
                        height={24}
                        className="w-[40px] h-[40px  rounded-full p-1"
                      />
                    ))}
                  </div>
                </div>

                {/* Delivery badge */}
                <div className="mt-0 inline-flex items-center justify-center gap-2 bg-gray-100 px-3 py-1 rounded-full text-sm text-gray-700">
                  <span className="bg-gray-300 rounded-full w-6 h-6 text-center text-xs font-bold">
                    3
                  </span>
                  {project.delivery}
                </div>
              </div>
            ))}
          </div>

          {/* Right Arrow */}
          <button
            onClick={next}
            className="p-2 rounded-full absolute -right-11 bg-white border shadow hover:scale-105 transition"
          >
            →
          </button>
        </div>
      </div>
    </section>
  );
};

export default ProjectCarousel;
