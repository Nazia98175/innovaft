"use client";

import Link from "next/link";
import React from "react";
import { usePathname } from "next/navigation";
import {
  FacebookFooterIcon,
  FooterDividerIcon,
  FooterLogoIcon,
  InstaFooterIcon,
  TwitterFooterIcon,
  YouTubeFooterIcon,
  LinkedInFooterIcon,
  WhatsAppFooterIcon,
} from "./Icons";

const Footer = () => {
  const pathname = usePathname();
  const isLearnPage = pathname === "/learn";

  return (
    <footer className="relative pt-10 md:pt-24 lg:pt-10 bg-inkblue">
      <div className="max-w-[1140px] w-full mx-auto px-4">
        {/* Logo */}
        <div className="flex justify-center items-center pb-5 px-4">
          <FooterLogoIcon />
        </div>
      </div>

      {/* Divider */}
      <span className="md:hidden flex bg-white h-[1px] w-full opacity-[70%]"></span>
      <span className="w-full h-full hidden md:block opacity-[70%]">
        <FooterDividerIcon />
      </span>
    </footer>
  );
};

export default Footer;
