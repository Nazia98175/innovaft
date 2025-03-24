"use client";
import Link from "next/link";
import React, { useEffect, useRef } from "react";

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import gsap from "gsap";
import {
  FacebookIcon,
  InstagramIcon,
  LinkdhinIcon,
  TwitterIcon,
  WhatappIcon,
  YoutubeIcon,
} from "./Icons";

const socialMediaLinks = [
  {
    name: "Facebook",
    url: "https://www.facebook.com/profile.php?id=61572956934556",
    icon: FacebookIcon,
    tooltip: "Visit us on Facebook",
  },
  {
    name: "Instagram",
    url: "https://www.instagram.com/innovaft.co/",
    icon: InstagramIcon,
    tooltip: "Follow us on Instagram",
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/company/innovaft",
    icon: LinkdhinIcon,
    tooltip: "Connect with us on LinkedIn",
  },
  {
    name: "Twitter",
    url: "https://x.com/InnovaftCo",
    icon: TwitterIcon,
    tooltip: "Follow us on Twitter",
  },
  {
    name: "YouTube",
    url: "https://youtube.com/@innovaft?si=1xZ7PIJpeCXPVmX8",
    icon: YoutubeIcon,
    tooltip: "Subscribe to our YouTube channel",
  },
  {
    name: "WhatsApp",
    url: "https://wa.me/919512844000",
    icon: WhatappIcon,
    tooltip: "Chat with us on WhatsApp",
  },
];

const SocialLinks = () => {
  const socialContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!socialContainerRef.current) return;

    // Get all social icons inside the container
    const socialIcons =
      socialContainerRef.current.querySelectorAll(".social-icon");

    // Set initial state (hidden)
    gsap.set(socialContainerRef.current, { opacity: 0, y: 60 });
    gsap.set(socialIcons, { scale: 0, opacity: 0 });

    // Create timeline for entry animation
    // Note: This needs to be delayed to come after your main animations
    const tl = gsap.timeline({
      delay: 1.5, // Adjust this to match when you want socials to appear after main content
    });

    // Animate container first
    tl.to(socialContainerRef.current, {
      opacity: 1,
      y: 0,
      duration: 1,
      ease: "expo.inOut",
    });

    // Then animate each icon with stagger
    tl.to(
      socialIcons,
      {
        scale: 1,
        opacity: 1,
        stagger: 0.1,
        duration: 1.2,
        ease: "elastic.out(1,0.4)",
      },
      "-=0.5"
    );

    // Set up hover animations for each icon
    socialIcons.forEach((icon) => {
      icon.addEventListener("mouseenter", () => {
        gsap.to(icon, {
          scale: 1.2,
          duration: 0.4,
          ease: "elastic.out(1.2,0.4)",
        });
      });

      icon.addEventListener("mouseleave", () => {
        gsap.to(icon, {
          scale: 1,
          duration: 0.3,
          ease: "power2.out",
        });
      });
    });

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <div className="max-w-[271px] w-full mx-auto mt-5">
      <h4 className="text-[26px] text-black text-center mb-2 text_wrapper opacity-0 font-alata">
        Follow Us
      </h4>
      <TooltipProvider>
        <div
          ref={socialContainerRef}
          className=" flex items-center justify-center gap-2.5 pb-2 opacity-0"
        >
          {socialMediaLinks.map((social) => {
            const Icon = social.icon;
            return (
              <Tooltip key={social.name}>
                <TooltipTrigger asChild>
                  <div className="social-icon transform-gpu">
                    <Link
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block transition duration-300"
                      aria-label={`Visit our ${social.name} page`}
                    >
                      <Icon />
                    </Link>
                  </div>
                </TooltipTrigger>
                <TooltipContent
                  sideOffset={5}
                  className="bg-primary text-white"
                >
                  <p>{social.tooltip}</p>
                </TooltipContent>
              </Tooltip>
            );
          })}
        </div>
      </TooltipProvider>
    </div>
  );
};

export default SocialLinks;
