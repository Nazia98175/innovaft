"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { testimonials } from "./Helper";

// Register ScrollTrigger plugin
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface Testimonial {
  id: number;
  text: string;
  author: string;
  position: string;
  image?: string;
}

const ClientTestimonial = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsContainerRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const section = sectionRef.current;
    const cardsContainer = cardsContainerRef.current;
    const header = headerRef.current;

    if (!section || !cardsContainer || !header) return;

    // Set initial state - all cards centered and stacked
    const cards = cardsContainer.querySelectorAll(".testimonial-card");

    gsap.set(cards, {
      x: 0,
      y: 0,
      rotation: 0,
      opacity: 0,
      scale: 0.8,
    });

    // Create the timeline
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: "+=250%",
        pin: true,
        scrub: 1,
        anticipatePin: 1,
      },
    });

    // Animate header
    tl.to(header, {
      opacity: 1,
      y: 0,
      duration: 0.3,
    });

    // Fade in all cards at center
    tl.to(
      cards,
      {
        opacity: 1,
        scale: 1,
        duration: 0.5,
        stagger: 0.08,
      },
      "+=0.2"
    );

    // Scatter cards to their positions (overlapping scattered pattern)
    tl.to(
      ".card-0",
      {
        x: -550,
        y: -150,
        rotation: -8,
        duration: 1,
      },
      "scatter"
    )
      .to(
        ".card-1",
        {
          x: -350,
          y: -80,
          rotation: 5,
          duration: 1,
        },
        "scatter"
      )
      .to(
        ".card-2",
        {
          x: -450,
          y: 100,
          rotation: -3,
          duration: 1,
        },
        "scatter"
      )
      .to(
        ".card-3",
        {
          x: -100,
          y: -200,
          rotation: 6,
          duration: 1,
        },
        "scatter"
      )
      .to(
        ".card-4",
        {
          x: -50,
          y: 0,
          rotation: -4,
          duration: 1,
        },
        "scatter"
      )
      .to(
        ".card-5",
        {
          x: 50,
          y: 150,
          rotation: 7,
          duration: 1,
        },
        "scatter"
      )
      .to(
        ".card-6",
        {
          x: 350,
          y: -180,
          rotation: -5,
          duration: 1,
        },
        "scatter"
      )
      .to(
        ".card-7",
        {
          x: 450,
          y: -30,
          rotation: 8,
          duration: 1,
        },
        "scatter"
      )
      .to(
        ".card-8",
        {
          x: 550,
          y: 120,
          rotation: -6,
          duration: 1,
        },
        "scatter"
      );

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <>
      <section
        ref={sectionRef}
        className="relative min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100 overflow-hidden py-20 lg:py-0"
      >
        {/* Background decorative elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-200/30 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-200/20 rounded-full blur-3xl"></div>
        </div>

        <div className="relative h-full flex items-center justify-center">
          {/* Header */}
          <div
            ref={headerRef}
            className="absolute top-20 left-1/2 -translate-x-1/2 text-center z-10 opacity-0 lg:opacity-100 px-4"
          >
            <h2 className="section-heading mb-4">
              Clients <span className="gredient-text-1">Testimonials</span>
            </h2>
            <p className="paragraph-text text-mattBlack/70">
              Discover what our clients are saying about our services
            </p>
          </div>

          {/* Cards Container - Desktop (Large screens with animation) */}
          <div
            ref={cardsContainerRef}
            className="hidden xl:block relative w-full max-w-[1800px] mx-auto h-screen"
          >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
              {testimonials.map((testimonial, index) => (
                <div
                  key={testimonial.id}
                  className={`testimonial-card card-${index} absolute top-0 left-0 w-[340px]`}
                >
                  <TestimonialCard testimonial={testimonial} />
                </div>
              ))}
            </div>
          </div>

          {/* Tablet/Small Desktop Layout - 3 Column Grid */}
          <div className="hidden md:block xl:hidden w-full max-w-7xl mx-auto px-6">
            <div className="mb-16 text-center">
              <h2 className="section-heading mb-4">
                Clients <span className="gredient-text-1">Testimonials</span>
              </h2>
              <p className="paragraph-text text-mattBlack/70">
                Discover what our clients are saying about our services
              </p>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
              {testimonials.map((testimonial) => (
                <TestimonialCard
                  key={testimonial.id}
                  testimonial={testimonial}
                />
              ))}
            </div>
          </div>

          {/* Mobile Layout - Single Column */}
          <div className="block md:hidden w-full max-w-lg mx-auto px-4">
            <div className="mb-12 text-center">
              <h2 className="section-heading mb-4">
                Clients <span className="gredient-text-1">Testimonials</span>
              </h2>
              <p className="paragraph-text text-mattBlack/70">
                Discover what our clients are saying about our services
              </p>
            </div>
            <div className="space-y-6">
              {testimonials.map((testimonial) => (
                <TestimonialCard
                  key={testimonial.id}
                  testimonial={testimonial}
                />
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

interface TestimonialCardProps {
  testimonial: Testimonial;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({ testimonial }) => {
  return (
    <div className="group testimonial-bg p-6 w-full h-full">
      {/* Quote Icon */}
      <div className="flex items-start mb-4">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
        >
          <path
            d="M7.24013 2.32015L8.40475 3.36076C6.33245 6.1199 5.22047 9.36194 5.76187 11.909C6.12862 13.6345 8.41074 15.8975 10.2546 17.309L10.2895 17.4733L5.18291 23.7113C2.81707 22.6684 0.716537 20.4527 0.192599 17.9878C-0.994992 12.4006 3.54937 5.93857 7.24013 2.32015ZM20.9842 -0.000110676L22.1489 1.04049C19.9945 3.81708 18.8825 7.05912 19.4239 9.60622C19.7732 11.2495 22.0553 13.5125 23.9166 15.0061L23.9515 15.1705L18.8275 21.3263C16.4791 20.3656 14.4606 18.1325 13.9367 15.6675C12.7491 10.0803 17.2114 3.63575 20.9842 -0.000110676Z"
            fill="#262626"
          />
        </svg>
      </div>

      {/* Testimonial Text */}
      <p className="paragraph-text text-mattBlack/70 mb-6 line-clamp-4">
        {testimonial.text}
      </p>

      {/* Author Info */}
      <div className="flex items-center gap-3 pt-4 border-t border-blue-200/50">
        <div className="flex items-center justify-center w-10 h-10 rounded-full bg-[#0090AA] text-white font-semibold text-sm shadow-md">
          {testimonial.author
            .split(" ")
            .map((n) => n[0])
            .join("")}
        </div>
        <div>
          <h4 className="text-mattBlack font-poppins font-medium">
            {testimonial.author}
          </h4>
          <p className="text-xs text-mattBlack/70 font-poppins">
            {testimonial.position}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ClientTestimonial;
