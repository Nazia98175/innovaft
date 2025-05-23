"use client";
import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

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

const FADE_OUT_DURATION = 1; // seconds
const FADE_IN_DURATION = 1; // seconds
const INTERVAL = 1000; // ms

const Feedback = () => {
  const [projects, setProjects] = useState(100);
  const [clients, setClients] = useState(500);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const testimonialRef = useRef<HTMLDivElement | null>(null);

  // Animate stats cards on scroll
  useEffect(() => {
    cardsRef.current.forEach((card, i) => {
      if (card) {
        gsap.from(card, {
          scrollTrigger: {
            trigger: card,
            start: "top 80%",
            toggleActions: "play none none none",
          },
          opacity: 0,
          y: 30,
          duration: 0.6,
          delay: i * 0.2,
          ease: "power3.out",
        });
      }
    });
  }, []);

  // Animate testimonial card in on mount and when index changes
  useEffect(() => {
    if (!testimonialRef.current) return;
    gsap.fromTo(
      testimonialRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: FADE_IN_DURATION, ease: "power3.out" }
    );
  }, [currentIndex]);

  // Auto-rotate testimonials and stats
  useEffect(() => {
    const statsInterval = setInterval(() => {
      setProjects((prev) => prev + 1);
      setClients((prev) => prev + 2);
    }, INTERVAL);

    const testimonialInterval = setInterval(
      () => {
        if (testimonialRef.current && !isAnimating) {
          setIsAnimating(true);
          gsap.to(testimonialRef.current, {
            opacity: 0,
            y: -30,
            duration: FADE_OUT_DURATION,
            ease: "power3.in",
            onComplete: () => {
              setCurrentIndex(
                (prevIndex) => (prevIndex + 1) % testimonials.length
              );
              setIsAnimating(false);
            },
          });
        }
      },
      INTERVAL + FADE_OUT_DURATION * 2000
    ); // Wait for fade out before next

    return () => {
      clearInterval(statsInterval);
      clearInterval(testimonialInterval);
    };
  }, [isAnimating]);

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
          {/* Testimonial Card with animation */}
          <div
            ref={testimonialRef}
            className="bg-white shadow-[0px_2px_24px_0px_#00000014] rounded-[16px] p-3 md:p-6 max-w-full lg:max-w-[558px] w-full flex flex-col space-y-3"
          >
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

          {/* Stats: Projects Delivered */}
          <div
            ref={(el) => {
              cardsRef.current[1] = el;
            }}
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
            ref={(el) => {
              cardsRef.current[2] = el;
            }}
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
