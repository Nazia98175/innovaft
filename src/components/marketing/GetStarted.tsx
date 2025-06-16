"use client";
import { useEffect, useRef } from "react";
import VanillaTilt from "vanilla-tilt";
import { ThoughtIcon, WhatsappBtnIcon } from "../common/Icons";
import AnimatedChat from "./AnimatedChat";
import Image from "next/image";
import getstarted from "/public/images/svg/get-started-arrow.svg";

const GetStarted = () => {
  const tiltRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (tiltRef.current) {
      VanillaTilt.init(tiltRef.current, {
        max: 35,
        speed: 1000,
        glare: true,
        "max-glare": 0.8,
        gyroscope: true,
      });
    }
    return () => {
      if (tiltRef.current && (tiltRef.current as any).vanillaTilt) {
        (tiltRef.current as any).vanillaTilt.destroy();
      }
    };
  }, []);
  return (
    <section className="bg-get-started rounded-t-2xl px-4 lg:rounded-t-[40px] pt-10 lg:pt-[72px] pb-8 md:pb-14 lg:pb-16 relative max-md:py-12">
      <div className="max-w-[1140px] w-full flex flex-col md:flex-row justify-between items-center md:items-start gap-6 mx-auto relative">
        <Image
          className="absolute right-[458px] max-w-[170px] top-32 w-full hidden lg:block"
          src={getstarted}
          alt="get started"
        />
        <div className="max-w-[610px] w-full">
          <h3 className="title-heading text-mattBlack whitespace-nowrap">
            Ready to <span className="text-primary"> Get Started?</span>
          </h3>
          <p className="small-title text-shadeGrey pt-2 pb-3 md:pb-6 xl:max-w-[80%]">
            Innovaft is your gateway to industry-ready IT education and expert
            website development. Join our courses or explore our client services
            — we’re just a message away!{" "}
            <span className="block mt-2"> Instant replies</span>{" "}
            <span className="block"> Personalized guidance</span> Free
            consultation
          </p>
          <div className="flex items-center">
            <a
              href="https://wa.me/919114244000"
              target="_blank"
              rel="noopener noreferrer"
            >
              <button className="whatsapp-btn-style hover:scale-105 duration-300 ">
                <WhatsappBtnIcon />
                Connect On WhatsApp
              </button>
            </a>
          </div>
        </div>
        <AnimatedChat />
        <span
          ref={tiltRef}
          className="hidden md:block rounded-full max-w-[130px] lg:max-w-[240px] w-full absolute bottom-[-130px] lg:bottom-[-173px] left-[50%] transform -translate-x-1/2"
        >
          <ThoughtIcon />
        </span>
      </div>
    </section>
  );
};

export default GetStarted;
