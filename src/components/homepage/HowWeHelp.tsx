// components/HowWeHelp.tsx
import React from "react";
import CommonButton from "../common/CommonButton";
import RippleLoader from "../lightswind/RippleLoader";
import WeHelpCard from "../common/WeHelpCard";


const HowWeHelp: React.FC = () => {
   const cardBaseClasses =
     "group relative bg-[#141226] max-w-[500px] md:max-w-[800px] mx-auto md:mx-0 backdrop-blur-sm rounded-2xl border border-[#211E3E] transition-all duration-500 flex flex-col justify-between hover:border-blue-500/50 hover:shadow-2xl hover:shadow-blue-500/10 hover:-translate-y-2 overflow-hidden";
  return (
    <section
      className="
        relative 
        bg-[url('/images/new-home/how-we-help-bg.webp')] 
        bg-cover bg-top bg-center bg-no-repeat overflow-hidden pb-14 md:pb-16 xl:pb-20.5"
    >
      <div className="custom-container relative z-10">
        {/* Header */}
        <div className="text-center mb-10 xl:mb-14 mt-[130px]">
          <div className="max-w-fit relative m-auto">
            <RippleLoader size={160} duration={2} />
            <div className="absolute top-1/2 left-1/2 -translate-1/2  ">
              <img
                className="z-50"
                src="/images/new-home/logoIcon_Container.png"
                alt="logo"
                style={{
                  objectFit: "contain",
                  width: "82px",
                  height: "82px",
                }}
              />
            </div>
          </div>
          <h2 className="section-heading text-white mb-4 mt-10">
            How We Help You Grow
          </h2>
          <p className="paragraph-text !text-palladium text-center">
            We build custom solutions that drive your business forward
          </p>
        </div>

        {/* Grid */}
        <div className=" grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-3 xl:gap-6 ">
          {/* UI/UX Design */}
          <WeHelpCard
            img="/images/new-home/ui-ux-img.webp"
            heading="UI/UX"
            subHeading="  Design modern, intuitive interfaces that elevate user engagement.
          Focused on usability, brand alignment, and seamless experience."
            maxwidth="max-w-[152px]"
          />

          {/* Frontend Development */}
          <WeHelpCard
            img="/images/new-home/frontent-develoment.webp"
            heading="Frontend Development"
            subHeading=" Build fast, responsive UIs optimized for all devices and
                browsers. We follow clean coding practices and scalable design
                systems."
            maxwidth="max-w-[280px]"
          />
          {/* Backend Development */}
          <WeHelpCard
            img="/images/new-home/backend-development.webp"
            heading="Backend Development"
            subHeading="Create secure APIs and scalable databases for robust
                functionality. Optimized for performance, flexibility, and data
                integrity."
            maxwidth="max-w-[280px]"
          />

          {/* Launch & Deployment */}
          <article className={`${cardBaseClasses} lg:col-span-3`}>
            <div className="relative -mb-10">
              <img
                src="/images/new-home/git.webp"
                alt="Launch"
                className="w-full h-auto object-cover"
              />
            </div>

            <div className="  -mt-11 relative z-10 w-full py-[29px] px-[23px]  ">
              <h3 className="text-xl font-quickSand font-semibold text-white mb-1.5">
                Launch & Deployment
              </h3>
              <p className="paragraph-text text-palladium! leading-[160%]">
                Deploy seamlessly with reliable CI/CD and version control
                systems. We handle end-to-end delivery with zero-downtime
                launches
              </p>
            </div>
          </article>

          {/* Hosting & Maintenance */}
          <article className={`${cardBaseClasses} lg:col-span-3`}>
            <div className="relative">
              <img
                src="/images/new-home/hosting.webp"
                alt="Hosting"
                className="object-cover"
              />
            </div>

            <div className="relative z-10 -mt-11 w-full py-[29px] px-[23px]">
              <h3 className="text-xl font-quickSand font-semibold text-white mb-1.5">
                Hosting & Maintenance
              </h3>
              <p className="paragraph-text text-palladium! leading-[160%]">
                Deliver fast, secure, and scalable hosting with active
                monitoring. Includes regular updates, security patches, and
                uptime checks.
              </p>
            </div>
          </article>
        </div>

        {/* CTA Button */}
        <CommonButton
          text="Book a Free Consultation"
          className="
            mx-auto
            font-semibold 
            text-[12px] sm:text-sm md:text-base 
            px-4 py-2 mt-10.5 sm:px-6 xl:px-8 sm:py-4
          "
        />
      </div>
    </section>
  );
};

export default HowWeHelp;
