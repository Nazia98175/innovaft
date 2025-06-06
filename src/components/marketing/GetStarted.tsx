import React from "react";
import { ThoughtIcon, WhatsappBtnIcon } from "../common/Icons";
import AnimatedChat from "./AnimatedChat";
import { Space_Mono } from "next/font/google";

const GetStarted = () => {
  return (
    <section className="bg-get-started rounded-t-2xl lg:rounded-t-[40px] pt-10 lg:pt-[72px] pb-8 xl:pb-10 relative">
      <div className="max-w-[1140px] w-full px-4 flex flex-col md:flex-row  justify-between items-center md:items-start gap-6 mx-auto relative">
        <img
          className="absolute right-[388px] max-w-[170px] top-26 w-full hidden lg:block"
          src="/images/svg/get-started-arrow.svg"
          alt="get started"
        />
        <div className="max-w-[610px] w-full">
          <h3 className="title-heading text-mattBlack whitespace-nowrap">
            {/* Ready to <span className="text-primary">Get Started?</span> */}
            🚀 Ready to <span className="text-primary"> Get Started?</span>
          </h3>
          <p className="small-title text-shadeGrey pt-2 pb-6 xl:max-w-[80%]">
            Innovaft is your gateway to industry-ready IT education and expert
            website development. Join our courses or explore our client services
            — we’re just a message away!{" "}
            <span className="block mt-2">✅ Instant replies</span>{" "}
            <span className="block">✅ Personalized guidance</span> ✅ Free
            consultation [💬 Connect on WhatsApp]
          </p>
          <div className="flex items-center">
            <a
              href="https://wa.me/919114244000"
              target="_blank"
              rel="noopener noreferrer"
            >
              <button className="whatsapp-btn-style">
                <WhatsappBtnIcon />
                Connect On WhatsApp
              </button>
            </a>
          </div>
        </div>
        <div className="max-w-[400px] sm:max-w-[329px] w-full bg-[#FFFFFF4D] backdrop-blur-[33px] p-5 rounded-[20px]">
          {/* <img
            className="w-full h-full"
            src="/images/webp/get-started.webp"
            alt="get started"
          /> */}
          <AnimatedChat />
        </div>
        <span className="hidden md:block max-w-[170px] lg:max-w-[240px] w-full absolute bottom-[-119px] lg:bottom-[-153px] left-[50%] transform -translate-x-1/2">
          <ThoughtIcon />
        </span>
      </div>
    </section>
  );
};

export default GetStarted;
