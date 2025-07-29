import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export const useEnrollWhatWeOffer = () => {
  const cardsRef = useRef<Array<HTMLDivElement | null>>([]);
  const [isMobile, setIsMobile] = useState(false);

  // Mobile detection
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();

    let resizeTimer: NodeJS.Timeout;
    const handleResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(checkMobile, 200);
    };

    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
      clearTimeout(resizeTimer);
    };
  }, []);

  // Card hover animations
  const handleMouseEnter = (index: number) => {
    const card = cardsRef.current[index];
    if (!card) return;

    gsap.killTweensOf(card);
    gsap.to(card, {
      scale: 1.02,
      y: -5,
      boxShadow: "0px 8px 24px rgba(255,255,255,0.2)",
      duration: 0.3,
      ease: "power2.out",
    });
  };

  const handleMouseLeave = (index: number) => {
    const card = cardsRef.current[index];
    if (!card) return;

    gsap.killTweensOf(card);
    gsap.to(card, {
      scale: 1,
      y: 0,
      boxShadow:
        "0px 1px 2px rgba(255, 255, 255, 0.05), inset 0px 1px 1px rgba(255, 255, 255, 0.1)",
      duration: 0.3,
      ease: "power2.out",
    });
  };

  return {
    cardsRef,
    isMobile,
    handleMouseEnter,
    handleMouseLeave,
  };
};
