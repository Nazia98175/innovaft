import Link from "next/link";
import React from "react";
import { FooterLogoIcon } from "./Icons";
import SayHello from "./SayHello";
const foterLinks = [
  "Home",
  "About Us",
  "Portfolio",
  "Blog",
  "Customer Stories",
  "Careers",
];
export const AllFooterLinks = () => {
  return (
    <>
      <div className="custom-container -bottom-[205px] sm:-bottom-46 md:-bottom-42 lg:-bottom-40 absolute left-1/2 -translate-1/2">
        <FooterLogoIcon />
      </div>
      <div className="custom-container grid grid-cols-2 xs:flex-wrap xs:flex xs:justify-between gap-x-3 gap-y-6 xs:gap-x-6 footer-view-on-mobile">
        <ul className="space-y-3 xs:space-y-4">
          <li className="text-white font-quickSand font-semibold text-[20px]">
            Quick Links
          </li>

          {foterLinks.map((item, index) => (
            <li key={index}>
              <Link
                className="text-palladium group relative overflow-hidden hover:text-white transition-all duration-300 ease-in-out text-sm xs:text-base"
                href="#"
              >
                {item}
                <span className="footer-links-underline"></span>
              </Link>
            </li>
          ))}
        </ul>

        <ul className="space-y-3 xs:space-y-4 h-fit hidden xs:block">
          <li className="text-white font-quickSand font-semibold text-[20px]">
            Support
          </li>

          {["Terms and Condition", "Privacy Policy"].map((item, i) => (
            <li key={i}>
              <Link
                className="text-palladium group relative overflow-hidden hover:text-white transition-all duration-300 ease-in-out text-sm xs:text-base"
                href="#"
              >
                {item}
                <span className="footer-links-underline"></span>
              </Link>
            </li>
          ))}
        </ul>

        <ul className="space-y-3 xs:space-y-4 h-fit">
          <li className="text-white font-quickSand font-semibold text-[20px]">
            Websites
          </li>

          {["Learn", "innov,certificate"].map((item, i) => (
            <li key={i}>
              <Link
                className="text-palladium group relative overflow-hidden hover:text-white transition-all duration-300 ease-in-out text-sm xs:text-base"
                href="#"
              >
                {item}
                <span className="footer-links-underline"></span>
              </Link>
            </li>
          ))}
        </ul>

        <ul className="space-y-3 xs:space-y-4 h-fit xs:hidden">
          <li className="text-white font-quickSand font-semibold text-[20px]">
            Support
          </li>

          {["Terms and Condition", "Privacy Policy"].map((item, i) => (
            <li key={i}>
              <Link
                className="text-palladium group relative overflow-hidden hover:text-white transition-all duration-300 ease-in-out text-sm xs:text-base"
                href="#"
              >
                {item}
                <span className="footer-links-underline"></span>
              </Link>
            </li>
          ))}
        </ul>
        <SayHello />
      </div>
    </>
  );
};
