"use client";

import React, { useRef, useEffect, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { NextChevron, PrevChevron } from "../common/Icons";
import testimonialbg from "../../../public/images/svg/testimonial-bg.svg";
import { QuoteIcon, StarIcon } from "../common/AppIcons";

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    name: "Morish Dhawan",
    role: "Business Owner",
    quote:
      "Lorem ipsum dolor sit amet consectetur. Id ullamcorper amet eu tellus eu non. Eleifend congue ut varius quis donec id semper nisl vitae. Duis duis elit venenatis amet parturient in egestas sagittis augue. Augue quam amet facilisi penatibus in sit arcu.",
    image: "/images/svg/testimonial-innovaft.svg",
  },
  {
    name: "Sara Ahmed",
    role: "Marketing Lead",
    quote:
      "Lorem ipsum dolor sit amet consectetur. Id ullamcorper amet eu tellus eu non. Eleifend congue ut varius quis donec id semper nisl vitae. Duis duis elit venenatis amet parturient in egestas sagittis augue. Augue quam amet facilisi penatibus in sit arcu.",
    image: "/images/svg/testimonial-innovaft.svg",
  },
  {
    name: "John Smith",
    role: "Developer",
    quote:
      "Lorem ipsum dolor sit amet consectetur. Id ullamcorper amet eu tellus eu non. Eleifend congue ut varius quis donec id semper nisl vitae. Duis duis elit venenatis amet parturient in egestas sagittis augue. Augue quam amet facilisi penatibus in sit arcu.",
    image: "/images/svg/testimonial-innovaft.svg",
  },
];

const videoThumbnails = [
  "/images/testimonial-video-1.png",
  "/images/testimonial-video-2.png",
  "/images/testimonial-video-3.png",
  "/images/testimonial-video-4.png",
];

// Default visible thumbnails count
const VISIBLE_THUMBNAILS = 1; // on small screens, show 1 full width

const TestimonialsSection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [videoStartIndex, setVideoStartIndex] = useState(0);
  const [thumbnailWidth, setThumbnailWidth] = useState(300); // default width

  const quoteRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  // Update thumbnail width based on window size
  useEffect(() => {
    const updateThumbnailWidth = () => {
      let width;
      if (window.innerWidth >= 1024) {
        width = 267;
      } else if (window.innerWidth >= 768) {
        width = window.innerWidth - 48; // md screen, full width minus padding
      } else {
        width = window.innerWidth - 32; // mobile, full width minus padding
      }
      setThumbnailWidth(width);
    };

    updateThumbnailWidth();
    window.addEventListener("resize", updateThumbnailWidth);
    return () => window.removeEventListener("resize", updateThumbnailWidth);
  }, []);

  // GSAP animations
  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".testimonial-animate, .video-thumb, .testimonial-box",
        { opacity: 0, y: -40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.2,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleNext = () => {
    const nextIndex = (currentIndex + 1) % testimonials.length;
    animateChange(nextIndex);
  };

  const handlePrev = () => {
    const prevIndex =
      (currentIndex - 1 + testimonials.length) % testimonials.length;
    animateChange(prevIndex);
  };

  const animateChange = (newIndex: number) => {
    if (quoteRef.current) {
      gsap.fromTo(
        quoteRef.current,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.5 }
      );
    }
    setCurrentIndex(newIndex);
  };

  const videoNext = () => {
    if (videoStartIndex + VISIBLE_THUMBNAILS < videoThumbnails.length) {
      setVideoStartIndex(videoStartIndex + 1);
    }
  };

  const videoPrev = () => {
    if (videoStartIndex > 0) {
      setVideoStartIndex(videoStartIndex - 1);
    }
  };

  const current = testimonials[currentIndex];

  return (
    <section
      className="w-full flex justify-center py-16 bg-white overflow-hidden"
      ref={sectionRef}
      style={{ position: "relative" }}
    >
      <div
        className="max-w-[1140px] w-full px-4 xl:px-0 overflow-hidden"
        style={{ position: "relative", willChange: "transform" }}
      >
        {/* Top section */}
        <div className="text-center mb-8 testimonial-animate">
          <p className="text-sm text-blue-500 font-semibold mb-2">
            Testimonials
          </p>
          <h2 className="text-3xl md:text-4xl font-bold">
            What Our <span className="text-blue-600">Students Say</span>
          </h2>
        </div>

        {/* Video thumbnails */}
        <div className="relative w-full overflow-hidden mb-6">
          <div
            className="flex transition-transform duration-300"
            style={{
              transform: `translateX(-${videoStartIndex * (thumbnailWidth + 16)}px)`,
              gap: "16px",
            }}
          >
            {videoThumbnails.map((src, idx) => (
              <div
                key={idx}
                className="video-thumb relative flex-shrink-0"
                style={{
                  width: `${thumbnailWidth}px`,
                  aspectRatio: "9/16",
                  borderRadius: "20px",
                  overflow: "hidden",
                  cursor: "pointer",
                }}
              >
                <Image
                  src={src}
                  alt={`Video thumbnail ${idx + 1}`}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                  sizes="100vw"
                />
              </div>
            ))}
          </div>

          <button
            onClick={videoPrev}
            disabled={videoStartIndex === 0}
            className={`absolute left-2 top-1/2 transform -translate-y-1/2 p-2 rounded-full bg-white shadow hover:bg-gray-100 transition ${
              videoStartIndex === 0 ? "opacity-50 cursor-not-allowed" : ""
            }`}
          >
            <PrevChevron isWhite={false} />
          </button>

          <button
            onClick={videoNext}
            disabled={
              videoStartIndex + VISIBLE_THUMBNAILS >= videoThumbnails.length
            }
            className={`absolute right-2 top-1/2 transform -translate-y-1/2 p-2 rounded-full bg-white shadow hover:bg-gray-100 transition ${
              videoStartIndex + VISIBLE_THUMBNAILS >= videoThumbnails.length
                ? "opacity-50 cursor-not-allowed"
                : ""
            }`}
          >
            <NextChevron isWhite={false} />
          </button>
        </div>

        {/* Bottom testimonial box */}
        <div className="testimonial-box bg-white rounded-[40px] p-5 md:p-6 lg:p-8 h-auto lg:h-[380px] max-w-[1140px] w-full border border-primary/40 shadow flex flex-col md:flex-row items-center justify-between relative overflow-hidden">
          <Image
            src={testimonialbg}
            alt=""
            className="absolute right-0 bottom-0"
          />
          <div className="flex-1 max-w-[450px] w-full">
            <h3 className="text-xl md:text-2xl lg:text-[36px] font-medium mb-2 leading-[100%] text-mattBlack">
              What our students say about us?
            </h3>
            <p className="text-[#4F4F4F] mb-4 text-xs md:text-sm">
              Lorem ipsum dolor sit amet consectetur. Pharetra sed non senectus
              sed. Nisi ultrices ac mattis lacus. Imperdiet sit.
            </p>
            <div className="flex flex-col md:flex-row items-start py-2 gap-4 md:gap-10">
              {/* Rating */}
              <div className="flex flex-col items-start max-w-[90px] w-full">
                <span className="text-lg md:text-xl lg:text-[26px] font-medium leading-tight text-mattBlack">
                  4.88
                </span>
                <span className="text-xs md:text-sm whitespace-nowrap text-[#4F4F4F] mb-1">
                  Overall rating
                </span>
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <StarIcon key={i} />
                  ))}
                </div>
              </div>

              {/* Happy People */}
              <div className="flex flex-col items-start max-w-[90px] w-full ml-0 md:ml-6">
                <span className="text-lg md:text-xl lg:text-[24px] font-medium leading-tight text-mattBlack">
                  10K+
                </span>
                <span className="text-xs md:text-sm whitespace-nowrap text-[#4F4F4F]">
                  Happy People
                </span>
              </div>
            </div>
          </div>

          <div className="flex-1 max-w-[448px] w-full" ref={quoteRef}>
            <div className="flex justify-between items-center mb-2">
              <div className="flex items-center">
                <div className="relative w-12 h-12 rounded-full overflow-hidden mr-3">
                  <Image
                    src={current.image}
                    alt={current.name}
                    fill
                    className="object-cover rounded-full"
                  />
                </div>
                <div>
                  <p className="font-medium text-primary text-base md:text-lg lg:text-[22px]">
                    {current.name}
                  </p>
                  <p className="text-xs md:text-sm text-[#4F4F4F]">
                    {current.role}
                  </p>
                </div>
              </div>
              <div className="-mt-6">
                <QuoteIcon />
              </div>
            </div>
            <p className="text-[#4F4F4F] text-xs md:text-sm">{current.quote}</p>

            <div className="relative flex gap-[25px] w-full max-w-[1148px] mt-8">
              <button
                onClick={handlePrev}
                className={`px-6 py-3 max-w-[60px] w-full rounded-full transition cursor-pointer hover:scale-105 border
                  ${
                    currentIndex === 0
                      ? "bg-white border-primary text-primary"
                      : "bg-[#3A5AFF] text-white border-transparent"
                  }
                `}
              >
                <PrevChevron isWhite={currentIndex !== 0} />
              </button>

              <button
                onClick={handleNext}
                className={`px-6 py-3 max-w-[60px] w-full rounded-full transition cursor-pointer hover:scale-105 border
                  ${
                    currentIndex === testimonials.length - 1
                      ? "bg-white border-primary text-primary"
                      : "bg-[#3A5AFF] text-white border-transparent"
                  }
                `}
              >
                <NextChevron
                  isWhite={currentIndex !== testimonials.length - 1}
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
