'use client'

import Link from 'next/link'
import React from 'react'
import { usePathname } from 'next/navigation'
import {
  FacebookFooterIcon,
  FooterDividerIcon,
  FooterLogoIcon,
  InstaFooterIcon,
  TwitterFooterIcon,
  YouTubeFooterIcon,
  LinkedInFooterIcon,
  WhatsAppFooterIcon,
} from './Icons'

const Footer = () => {
  const pathname = usePathname()
  const isLearnPage = pathname === '/learn'

  return (
    <footer className="relative pt-10 md:pt-24 lg:pt-10">
      <img
        className="absolute top-0 left-0 w-full h-full z-[-1]"
        src="/images/webp/footer-bg.webp"
        alt="footer bg"
      />
      <div className="max-w-[1140px] w-full mx-auto px-4">
        {/* Social Icons Row */}
        <div className="hidden sm:flex sm:gap-6 justify-between items-center">
          <div className="flex justify-between max-w-[316px] w-full sm:gap-2 md:gap-0">
            <Link
              className="hover:-translate-y-1 duration-300 ease-in-out"
              href="https://www.linkedin.com/company/innovaft/posts/?feedView=all"
              target="_blank"
            >
              <LinkedInFooterIcon />
            </Link>
            <Link
              className="hover:-translate-y-1 duration-300 ease-in-out"
              href="https://wa.me/919114244000"
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppFooterIcon />
            </Link>
            <Link
              className="hover:-translate-y-1 duration-300 ease-in-out"
              href="https://youtube.com/@innovaft?si=1xZ7PIJpeCXPVmX8"
              target="_blank"
            >
              <YouTubeFooterIcon />
            </Link>
          </div>
          <div className="flex justify-between max-w-[316px] w-full sm:gap-2 md:gap-0">
            <Link
              className="hover:-translate-y-1 duration-300 ease-in-out"
              href="https://www.facebook.com/profile.php?id=61572956934556"
              target="_blank"
              aria-label="Facebook"
            >
              <FacebookFooterIcon />
            </Link>
            <Link
              className="hover:-translate-y-1 duration-300 ease-in-out"
              href="https://www.instagram.com/innovaft.co/"
              target="_blank"
              aria-label="Instagram"
            >
              <InstaFooterIcon />
            </Link>
            <Link
              className="hover:-translate-y-1 duration-300 ease-in-out"
              href="https://x.com/InnovaftCo"
              target="_blank"
              aria-label="Twitter"
            >
              <TwitterFooterIcon />
            </Link>
          </div>
        </div>

        <div className="flex sm:hidden gap-2 max-w-[90%] mx-auto justify-between items-center">
          <Link
            className="hover:-translate-y-1 duration-300 ease-in-out"
            href="https://www.linkedin.com/company/innovaft/posts/?feedView=all"
            target="_blank"
            aria-label="LinkedIn"
          >
            <LinkedInFooterIcon />
          </Link>
          <Link
            className="hover:-translate-y-1 duration-300 ease-in-out"
            href="https://wa.me/919114244000"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
          >
            <WhatsAppFooterIcon />
          </Link>
          <Link
            className="hover:-translate-y-1 duration-300 ease-in-out"
            href="https://youtube.com/@innovaft?si=1xZ7PIJpeCXPVmX8"
            target="_blank"
            aria-label="YouTube"
          >
            <YouTubeFooterIcon />
          </Link>
          <Link
            className="hover:-translate-y-1 duration-300 ease-in-out"
            href="https://www.facebook.com/profile.php?id=61572956934556"
            target="_blank"
            aria-label="Facebook"
          >
            <FacebookFooterIcon />
          </Link>
          <Link
            className="hover:-translate-y-1 duration-300 ease-in-out"
            href="https://www.instagram.com/innovaft.co/"
            target="_blank"
            aria-label="Instagram"
          >
            <InstaFooterIcon />
          </Link>
          <Link
            className="hover:-translate-y-1 duration-300 ease-in-out"
            href="https://x.com/InnovaftCo"
            target="_blank"
            aria-label="Twitter"
          >
            <TwitterFooterIcon />
          </Link>
        </div>
        {/* Navigation Links */}
        <div className="flex justify-center md:justify-between gap-4 md:gap-0 flex-wrap flex-row max-w-[250px] sm:max-w-[756px] w-full text-white text-sm md:text-base lg:text-lg font-normal pt-10 md:pt-20 pb-5 md:pb-10 mx-auto">
          <Link
            href={`${isLearnPage ? '/' : ''}#home`}
            className="hover:text-gray-300 transition"
          >
            Home
          </Link>

          {isLearnPage ? (
            <Link href="#our-skills" className="hover:text-gray-300 transition">
              Our Skills
            </Link>
          ) : (
            <Link href="#portfolio" className="hover:text-gray-300 transition">
              Portfolio
            </Link>
          )}

          <Link
            href={`${isLearnPage ? '/' : ''}#services`}
            className="hover:text-gray-300 transition"
          >
            Services
          </Link>

          <Link href={`/learn`} className="hover:text-gray-300 transition">
            Learn
          </Link>

          <Link
            href={`${isLearnPage ? '/' : ''}#testimonials`}
            className="hover:text-gray-300 transition"
          >
            Testimonials
          </Link>
          <Link
            href={`${isLearnPage ? '/' : ''}#faqs`}
            className="hover:text-gray-300 transition"
          >
            FAQs
          </Link>
        </div>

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

      {/* Bottom Info */}
      <div className="hidden md:flex flex-col sm:flex-row text-center justify-between items-center gap-2 max-w-[1140px] mx-auto px-4 py-4">
        <Link
          href="/terms-and-conditions"
          className="text-sm md:text-base text-white font-poppins opacity-[70%]"
        >
          Terms and Condition
        </Link>
        <h3 className="text-xs md:text-sm text-white font-poppins opacity-[70%]">
          @Innovaft. All Rights Reserved.
        </h3>
        <Link
          href="/privacy-policy"
          className="text-sm md:text-base text-white font-poppins opacity-[70%]"
        >
          Privacy Policy
        </Link>
      </div>
      <div className="flex md:hidden flex-col sm:flex-row text-center justify-between items-center gap-5 max-w-[1140px] mx-auto px-4 py-4">
        <div className="flex justify-between gap-11">
          <Link
            href="/terms-and-conditions"
            className="text-sm md:text-base text-white font-poppins"
          >
            Terms and Condition
          </Link>
          <Link
            href="/privacy-policy"
            className="text-sm md:text-base text-white font-poppins"
          >
            Privacy Policy
          </Link>
        </div>
        <h3 className="text-xs md:text-sm text-white font-poppins">
          @Innovaft. All Rights Reserved.
        </h3>
      </div>
    </footer>
  )
}

export default Footer
