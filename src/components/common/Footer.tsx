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
    <footer className="relative pt-10 md:pt-24 lg:pt-10 bg-[linear-gradient(0deg,#110F20,#110F20),linear-gradient(180deg,rgba(17,15,32,0)_37.83%,#110F20_80.36%)]">
      <div className="custom-container flex justify-between">
        <ul className="space-y-4">
          <li className="text-white font-quickSand font-semibold text-[20px]">
            Quick Links
          </li>
          <li>
            <Link className="text-palladium" href="#">
              Home
            </Link>
          </li>
          <li>
            <Link className="text-palladium" href="#">
              About Us
            </Link>
          </li>
          <li>
            <Link className="text-palladium" href="#">
              Portfolio
            </Link>
          </li>
          <li>
            <Link className="text-palladium" href="#">
              Blog
            </Link>
          </li>
          <li>
            <Link className="text-palladium" href="#">
              Customer Stories
            </Link>
          </li>
          <li>
            <Link className="text-palladium" href="#">
              Careers
            </Link>
          </li>
        </ul>
        <ul className="space-y-4">
          <li className="text-white font-quickSand font-semibold text-[20px]">
            Support
          </li>
          <li>
            <Link className="text-palladium" href="#">
              Terms and Condition
            </Link>
          </li>
          <li>
            <Link className="text-palladium" href="#">
              Privacy Policy
            </Link>
          </li>
        </ul>
        <ul className="space-y-4">
          <li className="text-white font-quickSand font-semibold text-[20px]">
            Websites
          </li>
          <li>
            <Link className="text-palladium" href="#">
              Learn
            </Link>
          </li>
          <li>
            <Link className="text-palladium" href="#">
              innov,certificate
            </Link>
          </li>
        </ul>
        <ul className="space-y-4">
          <li className="text-white font-quickSand font-semibold text-[20px]">
            Say Hello!
          </li>
          <li>
            <Link className="w-[180px] h-11" href="#"></Link>
          </li>
        </ul>
      </div>
      <div className="custom-container">
        {/* Logo */}
        <div className="flex justify-center items-center pb-5">
          <FooterLogoIcon />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
