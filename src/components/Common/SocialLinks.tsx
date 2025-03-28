"use client";
import Link from "next/link";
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
      icon: <FacebookIcon />,
      label: "Visit us on Facebook",
      onClick: () =>
        window.open(
          "https://www.facebook.com/profile.php?id=61572956934556",
          "_blank"
        ),
      className: "bg-white",
    },
    {
      icon: <InstagramIcon />,
      label: "Follow us on Instagram",
      onClick: () =>
        window.open("https://www.instagram.com/innovaft.co/", "_blank"),
      className: "bg-white",
    },
    {
      icon: <LinkdhinIcon />,
      label: "Connect with us on LinkedIn",
      onClick: () =>
        window.open("https://www.linkedin.com/company/innovaft", "_blank"),
      className: "bg-white",
    },
    {
      icon: <TwitterIcon />,
      label: "Follow us on Twitter",
      onClick: () => window.open("https://x.com/InnovaftCo", "_blank"),
      className: "bg-white",
    },
    {
      icon: <YoutubeIcon />,
      label: "Subscribe to our YouTube channel",
      onClick: () =>
        window.open(
          "https://youtube.com/@innovaft?si=1xZ7PIJpeCXPVmX8",
          "_blank"
        ),
      className: "bg-white",
    },
    {
      icon: <WhatappIcon />,
      label: "Chat with us on WhatsApp",
      onClick: () => window.open("https://wa.me/919512844000", "_blank"),
      className: "bg-white",
    },
  ];

  return (
    <div className="max-w-[400px] w-full mx-auto mt-5">
      <h4 className="text-[26px] text-black text-center mb-5 font-alata">
        Follow Us
      </h4>

      <Dock
        items={items}
        panelHeight={68}
        baseItemSize={50}
        magnification={70}
      />
    </div>
  );
};

export default SocialLinks;
