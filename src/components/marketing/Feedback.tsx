"use client";
import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";

const testimonials = [
  {
    name: "Sarah L, E-commerce Entrepreneur",
    avatar: "/images/svg/testimonial-avatar.svg",
    quote:
      "ORGANIC GROWTH transformed our social media presence! Engagement is up, and we’re seeing real results—no bots.",
    rating: 5,
  },
  {
    name: "James K, SaaS Founder",
    avatar: "/images/svg/testimonial-avatar.svg",
    quote:
      "Their team helped us boost conversion with a fresh content strategy. Absolutely worth the investment!",
    rating: 5,
  },
  {
    name: "Amira D, Fitness Influencer",
    avatar: "/images/svg/testimonial-avatar.svg",
    quote:
      "I was hesitant at first, but within weeks my engagement doubled. Super authentic approach!",
    rating: 5,
  },
  {
    name: "Carlos T, Real Estate Consultant",
    avatar: "/images/svg/testimonial-avatar.svg",
    quote:
      "Professional and timely. The results speak for themselves. My listings are getting traction like never before.",
    rating: 5,
  },
];

const INTERVAL = 4000; // 4 seconds
const FADE_DURATION = 1.2; // seconds

const Feedback = () => {
  const [projects, setProjects] = useState(100);
  const [clients, setClients] = useState(500);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [containerAnimated, setContainerAnimated] = useState(false);
  const [isContentAnimating, setIsContentAnimating] = useState(false);
  const [shouldFadeIn, setShouldFadeIn] = useState(false);

  const testimonialCardRef = useRef<HTMLDivElement | null>(null);
  const projectsRef = useRef<HTMLDivElement | null>(null);
  const clientsRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);

  // 1. Animate all containers on mount
  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => setContainerAnimated(true),
    });
    tl.fromTo(
      [testimonialCardRef.current, projectsRef.current, clientsRef.current],
      { opacity: 0, y: 80 },
      {
        opacity: 1,
        y: 0,
        duration: 1.2,
        stagger: 0.15,
        ease: "power3.out",
      }
    );
  }, []);

  // 2. Fade in testimonial content only after shouldFadeIn is set (after fade out and content swap)
  useEffect(() => {
    if (!contentRef.current || !shouldFadeIn) return;
    gsap.fromTo(
      contentRef.current,
      { opacity: 0, y: 80 },
      {
        opacity: 1,
        y: 0,
        duration: FADE_DURATION,
        ease: "power3.out",
        onComplete: () => setShouldFadeIn(false),
      }
    );
  }, [shouldFadeIn, currentIndex]);

  // 3. Auto-rotate testimonial content after container animation
  useEffect(() => {
    if (!containerAnimated) return;

    const statsInterval = setInterval(() => {
      setProjects((prev) => prev + 1);
      setClients((prev) => prev + 2);
    }, INTERVAL);

    const testimonialInterval = setInterval(() => {
      if (contentRef.current && !isContentAnimating) {
        setIsContentAnimating(true);

        // Fade out and move up
        gsap.to(contentRef.current, {
          opacity: 0,
          y: -80,
          duration: FADE_DURATION,
          ease: "power3.in",
          onComplete: () => {
            setCurrentIndex((prevIndex) => {
              // After content is swapped, trigger fade in via state
              setShouldFadeIn(true);
              setIsContentAnimating(false);
              return (prevIndex + 1) % testimonials.length;
            });
          },
        });
      }
    }, INTERVAL);

    return () => {
      clearInterval(statsInterval);
      clearInterval(testimonialInterval);
    };
  }, [isContentAnimating, containerAnimated]);

  const current = testimonials[currentIndex];

  return (
    <div className="relative">
      <Image
        src="/images/testimonial-vector.png"
        alt="vector"
        width={307}
        height={356}
        className="absolute z-0 -top-20"
      />
      <section className="bg-transparent py-20 px-4 font-poppins relative overflow-visible z-10 max-w-[1184px] mx-auto">
        <div className="flex justify-between gap-4 xl:gap-0 flex-col lg:flex-row">
          {/* Testimonial Card with content animation */}
          <div
            ref={testimonialCardRef}
            className="bg-white shadow-[0px_2px_24px_0px_#00000014] rounded-[16px] p-3 md:p-6 max-w-full lg:max-w-[558px] w-full flex flex-col space-y-3"
          >
            <div ref={contentRef}>
              <div className="flex items-center space-x-3">
                <Image
                  src={current.avatar}
                  alt={current.name}
                  width={48}
                  height={48}
                  className="rounded-full object-cover"
                />
                <div className="text-[22px] font-medium text-mattBlack leading-[120%]">
                  <div className="flex items-center space-x-3">
                    <span>{current.name}</span>
                    <Image
                      src="/images/svg/verify-icon.svg"
                      alt="verify-icon"
                      width={16}
                      height={16}
                    />
                  </div>
                </div>
              </div>
              <p className="text-sm text-shadeGrey font-normal leading-[150%]">
                {current.quote}
              </p>
              <div className="flex text-yellow-500 space-x-1">
                {Array.from({ length: current.rating }).map((_, i) => (
                  <Image
                    key={i}
                    src="/images/svg/star-icon.svg"
                    alt="star"
                    width={16}
                    height={16}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Stats: Projects Delivered */}
          <div
            ref={projectsRef}
            className="bg-white shadow-[0px_2px_24px_0px_#00000014] rounded-[16px] p-3 md:p-6 max-w-full lg:max-w-[267px] w-full flex flex-col justify-center items-center text-center"
          >
            <h3 className="text-[32px] md:text-[40px] lg:text-[48px] font-medium text-mattBlack leading-[120%]">
              {projects}+
            </h3>
            <p className="text-shadeGrey text-lg md:text-xl lg:text-[22px] mt-1 leading-[120%]">
              Projects Delivered
            </p>
          </div>

          {/* Stats: Trusted Client */}
          <div
            ref={clientsRef}
            className="bg-white shadow-[0px_2px_24px_0px_#00000014] rounded-[16px] p-3 md:p-6 max-w-full lg:max-w-[267px] w-full flex flex-col justify-center items-center text-center"
          >
            <h3 className="text-[32px] md:text-[40px] lg:text-[48px] font-medium text-mattBlack leading-[120%]">
              {clients}+
            </h3>
            <p className="text-shadeGrey text-lg md:text-xl lg:text-[22px] mt-1 leading-[120%]">
              Trusted Clients
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Feedback;
