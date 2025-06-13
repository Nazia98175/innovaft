"use client";
import { useEffect, useRef } from "react";
import React from "react";
import { HeadingIcon } from "../common/AppIcons";
import { termsDataList } from "../common/Helper";
import { ThoughtIcon } from "../common/Icons";
import VanillaTilt from "vanilla-tilt";

const TermConditions = () => {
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
    <div className="relative px-4 sm:px-6 lg:px-8 py-10 xs:py-14 sm:py-16 bg-[#F0F7FF]">
      <div className="max-w-[800px] mx-auto text-center">
        <div className="relative inline-block">
          <h1 className="text-4xl xs:text-5xl md:text-6xl lg:text-7xl font-semibold tracking-normal !leading-[110%] text-mattBlack relative text-center">
            Terms <span>&</span>{" "}
            <span className="radial-gradient-text">Conditions</span>
            <span className="absolute -left-5 -top-[24px] sm:-top-[20px] md:-top-[22px] lg:-top-[20px] text-primary text-2xl">
              <HeadingIcon />
            </span>
          </h1>
        </div>
        <p className="text-shadeGrey text-base font-normal md:text-lg max-xs:!leading-[150%] xs:!leading-[160%] text-center pt-4">
          These Terms & Conditions govern your access to and use of the Innovaft
          website and services. By accessing{" "}
          <a
            href="https://www.innovaft.com"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium underline hover:text-primary"
          >
            www.innovaft.com
          </a>{" "}
          or purchasing our services, you agree to be legally bound by these
          terms.
        </p>
      </div>

      <div className="max-w-[800px] mx-auto mt-8 xs:mt-10 sm:mt-12 text-left space-y-10 text-[#333]">
        {termsDataList.map((section, index) => (
          <div key={index}>
            <h2 className="text-xl xs:text-2xl font-semibold leading-normal text-mattBlack tracking-normal mb-3">
              {section.title}
            </h2>
            {section.description && (
              <p className="mb-2 font-normal text-shadeGrey text-base max-sm:!leading-[150%] sm:!leading-[160%] tracking-normal">
                {section.description}
              </p>
            )}

            {section.list && (
              <ul className="list-disc pl-5 space-y-1 mb-16">
                {section.list.map((item, i) => {
                  if (item.toLowerCase().includes("email:")) {
                    const email = item.split("Email:")[1].trim();
                    return (
                      <li key={i}>
                        Email:{" "}
                        <a
                          href={`mailto:${email}`}
                          className="duration-300 ease-linear underline hover:text-primary"
                        >
                          {email}
                        </a>
                      </li>
                    );
                  }

                  if (item.toLowerCase().includes("website:")) {
                    const site = item.split("Website:")[1].trim();
                    return (
                      <li key={i}>
                        Website:{" "}
                        <a
                          href={`https://${site}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="duration-300 ease-linear underline hover:text-primary"
                        >
                          {site}
                        </a>
                      </li>
                    );
                  }

                  return (
                    <li className="text-shadeGrey" key={i}>
                      {item}
                    </li>
                  );
                })}
              </ul>
            )}

            {section.content && (
              <div className="mt-3 space-y-2">
                {section.content.map((paragraph, i) => (
                  <p
                    key={i}
                    className="text-base text-shadeGrey tracking-normal font-normal max-xs:!leading-[150%] xs:!leading-[160%]"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
      <span
        ref={tiltRef}
        className="hidden md:block rounded-full max-w-[130px] lg:max-w-[240px] w-full absolute bottom-[-65px] lg:bottom-[-120px] left-[50%] transform -translate-x-1/2"
      >
        <ThoughtIcon />
      </span>
    </div>
  );
};

export default TermConditions;
