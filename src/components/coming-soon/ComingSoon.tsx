"use client";
import {
  FacebookIcon,
  InnovaftIcon,
  SquareIcon,
  SquareIcon2,
  SquareIcon3,
  SquareIcon4,
  SquareIcon5,
  SquareIcon6,
  SquareIcon7,
} from "@/components/common/Icons";
import Logo from "@/components/common/Logo";
import PrimaryButton from "@/components/common/PrimaryButton";
import React, { useEffect, useRef, useState } from "react";
import GetEarlyAccessPopup from "./GetEarlyAccessPopup";
import gsap from "gsap";
import { Dialog, DialogTrigger } from "../ui/dialog";
import SocialLinks from "../common/SocialLinks";
import Dock from "../hover-ui/Dock";

const ComingSoon = () => {
  const items = [
    {
      icon: <FacebookIcon />,
      label: "Home",
      onClick: () => alert("Home!"),
    },
    {
      icon: <FacebookIcon />,
      label: "Archive",
      onClick: () => alert("Archive!"),
    },
    {
      icon: <FacebookIcon />,
      label: "Profile",
      onClick: () => alert("Profile!"),
    },
    {
      icon: <FacebookIcon />,
      label: "Settings",
      onClick: () => alert("Settings!"),
    },
  ];
  const logoRef = useRef<HTMLImageElement | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  // This will be called when the form submission is successful
  const handleFormSuccess = () => {
    // Only close the dialog - don't prevent it from reopening
    setIsDialogOpen(false);
  };

  useEffect(() => {
    const tl = gsap.timeline();

    tl.fromTo(
      logoRef.current,
      {
        y: 100,
        opacity: 0,
        scale: 0.6,
      },
      {
        y: 0,
        scale: 1,
        opacity: 1,
        duration: 1,
        ease: "expo.inOut",
      }
    )
      .fromTo(
        ".text_wrapper",
        {
          y: 100,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          stagger: 0.1,
          delay: -1,
          duration: 1.5,
          ease: "expo.inOut",
        },
        "same"
      )
      .to(
        ".shapes",
        {
          scale: 1,
          delay: -0.5,
          duration: 2.5,
          ease: "elastic.out(1,0.4)",
        },
        "same"
      )
      .to(".center_line", {
        scaleX: 1,
        duration: 2.5,
        delay: -2,
        ease: "elastic.out(1,0.2)",
      });
  }, []);

  return (
    <section className="sm:h-dvh text-center w-full overflow-hidden relative">
      {/* Animated background shapes */}
      <div className="shapes origin-top-left scale-0 absolute top-0 left-0 transform xl:max-w-[289px] lg:max-w-[255px] md:max-w-[200px] max-w-[120px] w-full opacity-100 translate-y-0 !!-z-10 pointer-events-none">
        <SquareIcon />
      </div>
      <div className="shapes origin-top scale-0 absolute top-0 xl:max-w-[284px] lg:max-w-[250px] md:max-w-[200px] sm:max-w-[150px] max-w-[124px] w-full lg:right-[41.5%] right-[3%] opacity-100 translate-y-0 !!-z-10 pointer-events-none 4xl:block hidden">
        <SquareIcon2 />
      </div>
      <div className="shapes origin-top scale-0 absolute xl:max-w-[158px] max-w-[140px] w-full top-0 right-[15.5%] opacity-100 translate-y-0 !-z-10 pointer-events-none lg:block hidden ">
        <SquareIcon3 />
      </div>
      <div className="shapes origin-bottom scale-0 absolute xl:max-w-[303px] lg:max-w-[250px] md:max-w-[200px] max-w-[190px] w-full sm:left-1/12 opacity-100 sm:translate-x-0 translate-x-1/2 translate-y-0 bottom-0 !-z-10 pointer-events-none">
        <SquareIcon4 />
      </div>
      <div className="shapes origin-bottom-right scale-0 absolute lg:max-w-[121px] md:max-w-[110px] max-w-[74px] w-full  opacity-100 translate-y-0 right-0 bottom-0 !-z-10 pointer-events-none">
        <SquareIcon5 />
      </div>
      <div className="shapes origin-left scale-0 absolute lg:max-w-[100px] md:max-w-[110px] max-w-[74px] w-full  opacity-100 translate-y-0 left-0 bottom-1/4 !-z-10 pointer-events-none 4xl:block hidden">
        <SquareIcon6 />
      </div>
      <div className="shapes origin-right scale-0 absolute lg:max-w-[110px] max-w-[74px] w-full  opacity-100 translate-y-0 right-0 bottom-1/2 !-z-10 pointer-events-none 4xl:block hidden">
        <SquareIcon7 />
      </div>
      <div className="grid h-full w-full max-w-[1100px] mx-auto place-content-center px-4 relative z-50 sm:py-6 py-24">
        <div className="grid text-center w-full grow no-scrollbar overflow-auto place-items-center">
          {/* Logo with animation */}
          <div ref={logoRef} className="opacity-0 z-50 relative font-">
            <Logo />
          </div>
          {/* Heading with animation */}
          <h1 className="text_wrapper opacity-0  sm:my-5 mb-2.5 mt-3 page-heading relative">
            We are launching {""}
            <div className="w-fit mx-auto relative">
              soon in Hisar!
              <span className="absolute scale-x-0 center_line bottom-1 pointer-events-none bg-primary h-2 rounded-full w-full !-z-10 left-0 md:h-2.5"></span>
            </div>
            <InnovaftIcon className="absolute md:top-7 top-0 pointer-events-none transition-all duration-700 transform" />
          </h1>
          {/* Subheading with animation */}
          <h2 className="text_wrapper opacity-0 page-subheading">
            Innovaft is a growing IT company launching soon in Hisar! <br />
            We build powerful tech solutions and help students learn Full Stack
            Development and UI/UX Design. <br /> Want to start your tech
            journey? <br />
            Click below to register your interest!
          </h2>
          <div className="text_wrapper opacity-0">
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <PrimaryButton className="mt-5 w-fit" type="button">
                  Get Early Access
                </PrimaryButton>
              </DialogTrigger>
              <GetEarlyAccessPopup onSuccess={handleFormSuccess} />
            </Dialog>
          </div>
          <SocialLinks />
        </div>
      </div>
    </section>
  );
};

export default ComingSoon;
