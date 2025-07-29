"use client";
import React, { useRef, useEffect } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import Link from "next/link";

gsap.registerPlugin(ScrollTrigger);

type Offer = {
  title: string;
  description: string;
  tools: string[];
  icon: React.ComponentType<any>;
};

type OfferCardProps = {
  offer: Offer;
  index: number;
  iconMap: Record<string, React.ReactNode>;
  cardRef?: (el: HTMLDivElement | null) => void;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
};

const OfferCard: React.FC<OfferCardProps> = ({
  offer,
  index,
  iconMap,
  cardRef, // function to forward ref
  onMouseEnter,
  onMouseLeave,
}) => {
  const internalRef = useRef<HTMLDivElement>(null);
  const shadowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (cardRef) {
      cardRef(internalRef.current);
    }
  }, [cardRef]);

  useEffect(() => {
    if (!internalRef.current) return;
    gsap.from(internalRef.current, {
      scrollTrigger: {
        trigger: internalRef.current,
        start: "top 80%",
        toggleActions: "play none none none",
      },
      opacity: 0,
      y: 30,
      duration: 0.6,
      delay: index * 0.2,
      ease: "power3.out",
    });
  }, [index]);

  // On hover, scale card and fade in shadow overlay
  const handleMouseEnter = () => {
    if (!internalRef.current) return;
    gsap.to(internalRef.current, {
      scale: 1.01,
      duration: 0.3,
      ease: "power1.out",
    });
    if (shadowRef.current) {
      gsap.to(shadowRef.current, {
        opacity: 1,
        duration: 0.3,
        ease: "power1.out",
      });
    }
    if (onMouseEnter) onMouseEnter();
  };

  // On mouse leave, scale back and fade out shadow overlay
  const handleMouseLeave = () => {
    if (!internalRef.current) return;
    gsap.to(internalRef.current, {
      scale: 1,
      duration: 0.3,
      ease: "power1.out",
    });
    if (shadowRef.current) {
      gsap.to(shadowRef.current, {
        opacity: 0,
        duration: 0.3,
        ease: "power1.out",
      });
    }
    if (onMouseLeave) onMouseLeave();
  };

  const Icon = offer.icon;

  return (
    <div
      ref={internalRef}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="p-4 rounded-xl cursor-pointer backdrop-blur-md border border-white/10 transition-transform duration-75 relative overflow-hidden"
      style={{
        background:
          "radial-gradient(circle at top right, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.02))",
        boxShadow:
          "0px 1px 2px rgba(255, 255, 255, 0.05), inset 0px 1px 1px rgba(255, 255, 255, 0.1)",
        transformOrigin: "center center",
        willChange: "transform",
      }}
    >
      {/* Shadow overlay */}
      <div
        ref={shadowRef}
        className="pointer-events-none absolute inset-0 rounded-xl"
        style={{
          boxShadow: "0 0 30px 10px rgba(255, 255, 255, 0.25)",
          opacity: 0,
          transition: "opacity 0.3s ease",
          willChange: "opacity",
          zIndex: 5,
        }}
      />

      <div className="flex items-start justify-between mb-4 relative z-10">
        <div className="text-white bg-white p-2 rounded-full">
          <Icon />
        </div>
        <div
          className="px-[16px] py-2 rounded-[16px] border-[1.17px] border-[#FFFFFF52] flex items-center gap-[22px] cursor-pointer"
          style={{
            background:
              "radial-gradient(circle at top center, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.02))",
            boxShadow:
              "0px 1px 2px rgba(255, 255, 255, 0.05), inset 0px 1px 1px rgba(255, 255, 255, 0.1)",
          }}
        >
          <button className="text-[#B2B2B2] text-xs md:text-sm font-normal leading-[150%]">
            In 24 Weeks
          </button>
        </div>
      </div>

      <div className="pt-0 relative z-10">
        <h3 className="text-white text-base md:text-xl font-semibold mb-1">
          {offer.title}
        </h3>
        <p className="text-[#B2B2B2] text-sm md:text-base mb-4">
          {offer.description}
        </p>

        <div className="flex flex-row flex-wrap gap-3 mb-6">
          {offer.tools.map((tool) => (
            <span
              key={tool}
              className="flex gap-2 items-center text-xs md:text-sm font-medium text-white"
            >
              <span className="text-xl">{iconMap[tool]}</span>
              <span>{tool}</span>
            </span>
          ))}
        </div>
        <Link href="/book-a-free-demo">
          <button className="w-fit px-6 py-2 cursor-pointer rounded-full border border-white text-white font-semibold text-sm md:text-base hover:bg-white/10 transition">
            Book Now
          </button>
        </Link>
      </div>
    </div>
  );
};

export default OfferCard;
