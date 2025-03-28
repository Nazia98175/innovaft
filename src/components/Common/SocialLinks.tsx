"use client";
import React from "react";
import Dock from "../hover-ui/Dock";
import {
  FacebookIcon,
  InstagramIcon,
  LinkdhinIcon,
  TwitterIcon,
  WhatappIcon,
  YoutubeIcon,
} from "./Icons";

const SocialLinks = () => {
  // Define social media links with the correct structure for the Dock component
  const items = [
    {
      icon: (
        <div className="w-9 h-9">
          <FacebookIcon />
        </div>
      ),
      label: "Visit us on Facebook",
      onClick: () =>
        window.open(
          "https://www.facebook.com/profile.php?id=61572956934556",
          "_blank"
        ),
      className: "bg-white",
    },
    {
      icon: (
        <div className="w-9 h-9">
          <InstagramIcon />
        </div>
      ),
      label: "Follow us on Instagram",
      onClick: () =>
        window.open("https://www.instagram.com/innovaft.co/", "_blank"),
      className: "bg-white",
    },
    {
      icon: (
        <div className="w-9 h-9">
          <LinkdhinIcon />
        </div>
      ),
      label: "Connect with us on LinkedIn",
      onClick: () =>
        window.open("https://www.linkedin.com/company/innovaft", "_blank"),
      className: "bg-white",
    },
    {
      icon: (
        <div className="w-9 h-9">
          <TwitterIcon />
        </div>
      ),
      label: "Follow us on Twitter",
      onClick: () => window.open("https://x.com/InnovaftCo", "_blank"),
      className: "bg-white",
    },
    {
      icon: (
        <div className="w-9 h-9">
          <YoutubeIcon />
        </div>
      ),
      label: "Subscribe to our YouTube channel",
      onClick: () =>
        window.open(
          "https://youtube.com/@innovaft?si=1xZ7PIJpeCXPVmX8",
          "_blank"
        ),
      className: "bg-white",
    },
    {
      icon: (
        <div className="w-9 h-9">
          <WhatappIcon />
        </div>
      ),
      label: "Chat with us on WhatsApp",
      onClick: () => window.open("https://wa.me/919512844000", "_blank"),
      className: "bg-white",
    },
  ];

  return (
    <div className="max-w-[400px] w-full mx-auto mt-3">
      <h4 className="text-[26px] text-black text-center mb-3 font-alata">
        Follow Us
      </h4>
      <div className="h-[68px] flex items-center justify-center relative">
        <Dock
          items={items}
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
