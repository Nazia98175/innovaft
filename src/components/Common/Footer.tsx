import Link from "next/link";
import React from "react";
import {
  FacebookFooterIcon,
  FooterDividerIcon,
  FooterLogoIcon,
  InstaFooterIcon,
  TwitterFooterIcon,
  YouTubeFooterIcon,
} from "./Icons";

const Footer = () => {
  return (
    <footer className="relative pt-10">
      <img
        className="absolute top-0 left-0 w-full h-full z-[-1]"
        src="/images/webp/footer-bg.webp"
        alt="footer bg"
      />
      <div className="max-w-[1140px] mx-auto px-4">
        <div className="flex justify-center gap-6 md:justify-between items-center">
          <Link
            className="hover:-translate-y-1 duration-300 ease-in-out"
            href={"https://www.instagram.com/innovaft.co/"}
            target="_blank"
          >
            <InstaFooterIcon />
          </Link>
          <Link
            className="hover:-translate-y-1 duration-300 ease-in-out"
            href={"https://youtube.com/@innovaft?si=1xZ7PIJpeCXPVmX8"}
            target="_blank"
          >
            <YouTubeFooterIcon />
          </Link>
          <div className="hidden md:block"></div>
          <Link
            className="hover:-translate-y-1 duration-300 ease-in-out"
            href={"https://www.facebook.com/profile.php?id=61572956934556"}
            target="_blank"
          >
            <FacebookFooterIcon />
          </Link>
          <Link
            className="hover:-translate-y-1 duration-300 ease-in-out"
            href={"https://x.com/InnovaftCo"}
            target="_blank"
          >
            <TwitterFooterIcon />
          </Link>
        </div>
        <div className="flex justify-center items-center pb-5 pt-10 px-4">
          <FooterLogoIcon />
        </div>
      </div>
      <span className="md:hidden flex bg-white h-[1px] w-full"></span>
      <span className="w-full h-full hidden md:block">
        <FooterDividerIcon />
      </span>
      <div className="flex flex-col sm:flex-row text-center justify-between items-center gap-2 max-w-[1140px] mx-auto px-4 py-4">
        <Link href={"#"} className="text-base text-white font-poppins">
          Terms and Condition
        </Link>
        <h3 className="text-sm text-white font-poppins">
          @Innovaft. All Rights Reserved.
        </h3>
        <Link href={"#"} className="text-base text-white font-poppins">
          Privacy Policy
        </Link>
      </div>
    </footer>
  );
};

export default Footer;
