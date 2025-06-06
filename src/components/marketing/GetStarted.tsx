import React from "react";
import { ThoughtIcon, WhatsappBtnIcon } from "../common/Icons";
import { Space_Mono } from "next/font/google";

const GetStarted = () => {
  return (
    <section className="bg-get-started rounded-t-[40px] md:rounded-t-[80px] pt-[22px] sm:pt-[50px] md:pt-[60px] lg:pt-[72px] pb-8 relative">
      <div className="max-w-[1140px] w-full px-4 flex flex-col-reverse md:flex-row  justify-between items-center md:items-start gap-6 mx-auto relative">
        <img
          className="absolute right-[388px] max-w-[170px] top-26 w-full hidden lg:block"
          src="/images/svg/get-started-arrow.svg"
          alt="get started"
        />
        <div className="max-w-[530px] w-full text-center md:text-start">
          <h3 className="title-heading text-mattBlack">
            Ready to <span className="text-primary">Get Started?</span>
          </h3>
          <p className="small-title text-shadeGrey pt-2 pb-6">
            Innovaft is your gateway to industry-ready IT education and expert
            website development. Join our courses or explore our client
            services.
          </p>
          <div className="flex justify-center md:justify-start items-center">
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
        <div className="max-w-[329px] w-full">
          <img
            className="w-full h-full"
            src="/images/webp/get-started.webp"
            alt="get started"
          />
        </div>
        <span className="hidden md:block max-w-[170px] lg:max-w-[240px] w-full absolute bottom-[-119px] lg:bottom-[-153px] left-[50%] transform -translate-x-1/2">
          <ThoughtIcon />
        </span>
      </div>
    </section>
  );
};

export default GetStarted;
