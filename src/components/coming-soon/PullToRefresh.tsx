"use client";

import React, { useEffect, useState } from "react";

const HandPullRefresh = () => {
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [animationStage, setAnimationStage] = useState(0);

  // Function to trigger refresh with animation
  const triggerRefresh = () => {
    if (isRefreshing) return;

    setIsRefreshing(true);
    document.body.style.overflow = "hidden"; // Prevent scrolling during animation

    // Start animation sequence
    setAnimationStage(1); // Hand appears

    setTimeout(() => {
      setAnimationStage(2); // Hand grabs page
    }, 500);

    setTimeout(() => {
      setAnimationStage(3); // Hand pulls page up
    }, 1000);

    setTimeout(() => {
      setAnimationStage(4); // Page is pulled up completely
    }, 1800);

    // After animation completes, refresh the page
    setTimeout(() => {
      window.location.reload();
    }, 2200);
  };

  // Listen for page reload event (F5 or browser refresh button)
  useEffect(() => {
    const handleBeforeUnload = () => {
      triggerRefresh();

      // This creates a small delay to allow the animation to play
      // Note: Modern browsers limit what you can do in beforeunload
      const startTime = Date.now();
      while (Date.now() - startTime < 2000) {
        // Busy wait to delay the refresh slightly
      }
    };

    // Add custom refresh trigger for testing
    const handleKeyDown = (e) => {
      // Ctrl+R or Command+R
      if ((e.ctrlKey || e.metaKey) && e.key === "r") {
        e.preventDefault();
        triggerRefresh();
      }
    };

    window.addEventListener("beforeunload", handleBeforeUnload);
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "auto";
    };
  }, [isRefreshing]);

  // If not refreshing, don't render anything
  if (!isRefreshing) return null;

  // Calculate styles based on animation stage
  const handPosition = {
    top:
      animationStage < 1
        ? "-150px"
        : animationStage < 2
        ? "0px"
        : animationStage < 3
        ? "70px"
        : animationStage < 4
        ? "300px"
        : "600px",
    transition: "top 0.5s ease-in-out",
  };

  const pagePosition = {
    transform:
      animationStage < 3
        ? "translateY(0)"
        : animationStage < 4
        ? "translateY(-30%)"
        : "translateY(-100%)",
    transition: "transform 0.8s ease-in-out",
  };

  const handGrabStyle = {
    transform:
      animationStage < 2 ? "rotate(0deg) scale(1)" : "rotate(10deg) scale(1.1)",
    transition: "transform 0.3s ease-in-out",
  };

  return (
    <div
      className="refresh-animation-container"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        pointerEvents: "none",
      }}
    >
      {/* Hand that grabs and pulls the page */}
      <div
        className="hand"
        style={{
          position: "absolute",
          left: "50%",
          transform: "translateX(-50%)",
          width: "150px",
          height: "150px",
          ...handPosition,
          ...handGrabStyle,
          zIndex: 10000,
        }}
      >
        {/* Hand SVG drawing */}
        <svg viewBox="0 0 100 100" width="100%" height="100%">
          <g stroke="#333" fill="#f5d7b5" strokeWidth="1.5">
            {/* Palm */}
            <path
              d={`
              M40,80 
              C30,75 25,60 25,50 
              C25,35 30,20 40,15 
              C50,10 65,10 75,15 
              C85,20 90,35 90,50 
              C90,65 85,80 75,85 
              C65,90 50,85 40,80 
              Z
            `}
            />

            {/* Fingers - adjust based on animation stage */}
            <path
              d={`
              M40,30 
              C35,25 25,20 20,25 
              C15,30 15,40 20,45 
              ${
                animationStage >= 2
                  ? "C25,50 35,45 40,30"
                  : "C25,40 30,35 40,30"
              }
            `}
            />

            <path
              d={`
              M50,20 
              C45,15 40,5 45,5 
              C50,5 55,10 58,15 
              ${
                animationStage >= 2
                  ? "C60,20 55,25 50,20"
                  : "C60,15 55,20 50,20"
              }
            `}
            />

            <path
              d={`
              M65,20 
              C70,15 80,5 85,10 
              C90,15 85,25 80,30 
              ${
                animationStage >= 2
                  ? "C75,35 70,25 65,20"
                  : "C75,25 70,20 65,20"
              }
            `}
            />

            <path
              d={`
              M75,35 
              C80,30 90,25 95,30 
              C100,35 95,45 90,50 
              ${
                animationStage >= 2
                  ? "C85,55 80,45 75,35"
                  : "C85,45 80,40 75,35"
              }
            `}
            />
          </g>
        </svg>
      </div>

      {/* Page overlay that gets pulled up */}
      <div
        className="page-overlay"
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: "rgba(255, 255, 255, 0.8)",
          ...pagePosition,
        }}
      >
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            textAlign: "center",
            fontSize: "24px",
            color: "#333",
          }}
        >
          Refreshing...
        </div>
      </div>
    </div>
  );
};

export default HandPullRefresh;
