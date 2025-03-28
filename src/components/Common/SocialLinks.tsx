"use client";
import React, { useEffect, useRef } from "react";
import Dock from "../hover-ui/Dock";
import gsap from "gsap";
import {
  FacebookIcon,
  InstagramIcon,
  LinkdhinIcon,
  TwitterIcon,
  WhatappIcon,
  YoutubeIcon,
} from "./Icons";

const SocialLinks = () => {
  // Create refs for animation
  const headingRef = useRef(null);
  const dockRef = useRef<HTMLDivElement>(null);

  // Create an array of social media data
  const socialData = [
    {
      name: "Facebook",
      icon: FacebookIcon,
      url: "https://www.facebook.com/profile.php?id=61572956934556",
      label: "Visit us on Facebook",
    },
    {
      name: "Instagram",
      icon: InstagramIcon,
      url: "https://www.instagram.com/innovaft.co/",
      label: "Follow us on Instagram",
    },
    {
      name: "LinkedIn",
      icon: LinkdhinIcon,
      url: "https://www.linkedin.com/company/innovaft",
      label: "Connect with us on LinkedIn",
    },
    {
      name: "Twitter",
      icon: TwitterIcon,
      url: "https://x.com/InnovaftCo",
      label: "Follow us on Twitter",
    },
    {
      name: "YouTube",
      icon: YoutubeIcon,
      url: "https://youtube.com/@innovaft?si=1xZ7PIJpeCXPVmX8",
      label: "Subscribe to our YouTube channel",
    },
    {
      name: "WhatsApp",
      icon: WhatappIcon,
      url: "https://wa.me/919512844000",
      label: "Chat with us on WhatsApp",
    },
  ];

  // Map the social data to the format expected by the Dock component
  const dockItems = socialData.map((social) => {
    const Icon = social.icon;
    return {
      icon: (
        <div className="w-9 h-9">
          <Icon />
        </div>
      ),
      label: social.label,
      onClick: () => window.open(social.url, "_blank"),
      className: "bg-white",
    };
  });

  // GSAP animation using style from first SocialLinks component
  useEffect(() => {
    // Set initial states - similar to the first SocialLinks component
    gsap.set(headingRef.current, { opacity: 0, y: 30 });
    gsap.set(dockRef.current, { opacity: 0, y: 60 });

    // Get all dock icons (if we want to animate them individually)
    if (!dockRef.current) return;
    const dockIcons = dockRef.current.querySelectorAll(".w-9");
    gsap.set(dockIcons, { scale: 0, opacity: 0 });

    // Create timeline for sequential animation
    const tl = gsap.timeline({
      delay: 1.5, // Using the same delay as the first component
    });

    // Animate heading first
    tl.to(headingRef.current, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: "expo.inOut",
    });

    // Then animate dock container
    tl.to(
      dockRef.current,
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "expo.inOut",
      },
      "-=0.3"
    );

    // Then animate each icon with stagger (from the first component)
    tl.to(
      dockIcons,
      {
        scale: 1,
        opacity: 1,
        stagger: 0.1,
        duration: 1.2,
        ease: "elastic.out(1,0.4)",
      },
      "-=0.5"
    );

    // Clean up
    return () => {
      tl.kill();
    };
  }, []);

  return (
    <div className="max-w-[400px] w-full mx-auto mt-3">
      <h4
        ref={headingRef}
        className="text-[26px] text-black text-center mb-3 font-alata opacity-0"
      >
        Follow Us
      </h4>
      <div
        ref={dockRef}
        className="h-[68px] flex items-center justify-center relative opacity-0"
      >
        <Dock
          items={dockItems}
          panelHeight={68}
          baseItemSize={38}
          magnification={50}
          distance={100}
          dockHeight={68}
          className="w-9"
        />
      </div>
    </div>
  );
};

export default SocialLinks;
