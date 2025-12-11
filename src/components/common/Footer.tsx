"use client";

import Link from "next/link";
import React from "react";
import FallingText from "./FallingText";
import { usePathname } from "next/navigation";
import {
  FacebookFooterIcon,
  FooterLogoIcon,
  InstaFooterIcon,
  TwitterFooterIcon,
  LinkedInFooterIcon,
} from "./Icons";
import Image from "next/image";
import RainEffect from "./RainEffect";
const foterLinks = [
  "HOme",
  "About Us",
  "Portfolio",
  "Blog",
  "Customer Stories",
  "Careers",
];
const Footer = () => {
  const pathname = usePathname();
  const isLearnPage = pathname === "/learn";

  return (
    <footer className="bg-[url('/images/png/footer-bg.png')] custom-padding  pt-12 md:pt-20 xs:pb-[160px] sm:pb-[180px] md:pb-[200px] lg:pb-[298px] overflow-hidden relative">
      <RainEffect lineCount={50} beamColorClass=""></RainEffect>
      <div className="custom-container -bottom-48 sm:-bottom-46 md:-bottom-42 lg:-bottom-40 absolute left-1/2 -translate-1/2">
        <FooterLogoIcon />
      </div>
      <div className="custom-container flex-wrap flex justify-between gap-6">
        <ul className="space-y-4">
          <li className="text-white font-quickSand font-semibold text-[20px]">
            Quick Links
          </li>

          {foterLinks.map((item, index) => (
            <li key={index}>
              <Link
                className="text-palladium group relative overflow-hidden hover:text-white transition-all duration-300 ease-in-out"
                href="#"
              >
                {item}
                <span className="footer-links-underline"></span>
              </Link>
            </li>
          ))}
        </ul>

        <ul className="space-y-4 h-fit">
          <li className="text-white font-quickSand font-semibold text-[20px]">
            Support
          </li>

          {["Terms and Condition", "Privacy Policy"].map((item, i) => (
            <li key={i}>
              <Link
                className="text-palladium group relative overflow-hidden hover:text-white transition-all duration-300 ease-in-out"
                href="#"
              >
                {item}
                <span className="footer-links-underline"></span>
              </Link>
            </li>
          ))}
        </ul>

        <ul className="space-y-4 h-fit">
          <li className="text-white font-quickSand font-semibold text-[20px]">
            Websites
          </li>

          {["Learn", "innov,certificate"].map((item, i) => (
            <li key={i}>
              <Link
                className="text-palladium group relative overflow-hidden hover:text-white transition-all duration-300 ease-in-out"
                href="#"
              >
                {item}
                <span className="footer-links-underline"></span>
              </Link>
            </li>
          ))}
        </ul>

        <div>
          <p className="text-white font-quickSand font-semibold text-[20px] mb-4">
            Say Hello!
          </p>
          <div className="lg:space-y-4 flex flex-wrap gap-4 lg:block w-full">
            <Link className="footer-box-links p-2" href="#">
              <InstaFooterIcon />
              <span className="hidden lg:block">@innovaft.com</span>
            </Link>

            <Link className="footer-box-links p-2" href="#">
              <LinkedInFooterIcon />
              <span className="hidden lg:block">@innovaft.com</span>
            </Link>

            <Link className="footer-box-links p-2" href="#">
              <FacebookFooterIcon />
              <span className="hidden lg:block">@innovaft.com</span>
            </Link>

            <Link className="footer-box-links p-2" href="#">
              <TwitterFooterIcon />
              <span className="hidden lg:block">@innovaft.com</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
