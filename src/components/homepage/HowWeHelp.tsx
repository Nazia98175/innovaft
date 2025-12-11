// components/HowWeHelp.tsx
import React from "react";
import CommonButton from "../common/CommonButton";
import RippleLoader from "../lightswind/ripple-loader";
import logo from "./images/new-home/logoIcon_Container.png";

const cardBaseClasses =
  "group relative bg-[#141226] max-w-[500px] md:max-w-[800px] mx-auto md:mx-0 backdrop-blur-sm rounded-2xl border border-[#211E3E] transition-all duration-500 flex flex-col justify-between hover:border-blue-500/50 hover:shadow-2xl hover:shadow-blue-500/10 hover:-translate-y-2 overflow-hidden";

const HowWeHelp: React.FC = () => {
  return (
    <section
      className="
        relative 
        bg-[url('/images/new-home/how-we-help-bg.webp')] 
        bg-cover bg-center  bg-no-repeat overflow-hidden pb-14 md:pb-16 xl:pb-20"
    >
      <div className="custom-container relative z-10">
        {/* Header */}
        <div className="text-center mb-10 xl:mb-14 mt-[130px]">
          <div className="max-w-fit m-auto">
            <RippleLoader
              size={100}
              duration={2}
              logoColor="dodgerblue"
            />
          </div>
          <h2 className="section-heading text-white mb-4 mt-10">
            How We Help You Grow
          </h2>
          <p className="paragraph-text !text-palladium text-center">
            We build custom solutions that drive your business forward
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-3 xl:gap-6 mb-10">
          {/* UI/UX Design */}
          <article className={`${cardBaseClasses} lg:col-span-2`}>
            <div className="bg-[url('/images/new-home/how-we-help-card.webp')] bg-cover pt-5 flex justify-center items-center">
              <img
                src="/images/new-home/ui-ux-img.webp"
                alt="UI/UX"
                className="max-w-[174px] object-contain"
              />
            </div>

            <div className="relative z-10 w-full p-6">
              <h3 className="text-xl font-quickSand font-semibold text-white mb-1.5">
                UI/UX Design
              </h3>
              <p className="paragraph-text text-palladium! leading-[160%]">
                Design modern, intuitive interfaces that elevate user
                engagement. Focused on usability, brand alignment, and seamless
                experience.
              </p>
            </div>
          </article>

          {/* Frontend Development */}
          <article className={`${cardBaseClasses} lg:col-span-2`}>
            <div className="bg-[url('/images/new-home/how-we-help-card.webp')] bg-cover pt-5 flex justify-center items-center">
              <img
                src="/images/new-home/frontent-develoment.webp"
                alt="Frontend"
                className="max-w-[300px] object-contain"
              />
            </div>

            <div className="relative z-10 w-full p-6">
              <h3 className="text-xl font-quickSand font-semibold text-white mb-1.5">
                Frontend Development
              </h3>
              <p className="paragraph-text text-palladium! leading-[160%]">
                Build fast, responsive UIs optimized for all devices and
                browsers. We follow clean coding practices and scalable design
                systems.
              </p>
            </div>
          </article>

          {/* Backend Development */}
          <article className={`${cardBaseClasses} lg:col-span-2`}>
            <div className="bg-[url('/images/new-home/how-we-help-card.webp')] bg-cover pt-5 flex justify-center items-center">
              <img
                src="/images/new-home/backend-development.webp"
                alt="Backend"
                className="max-w-[280px] object-contain"
              />
            </div>

            <div className="relative z-10 w-full p-6">
              <h3 className="text-xl font-quickSand font-semibold text-white mb-1.5">
                Backend Development
              </h3>
              <p className="paragraph-text text-palladium! leading-[160%]">
                Create secure APIs and scalable databases for robust
                functionality. Optimized for performance, flexibility, and data
                integrity.
              </p>
            </div>
          </article>

          {/* Launch & Deployment */}
          <article className={`${cardBaseClasses} lg:col-span-3`}>
            <div className="relative">
              <img
                src="/images/new-home/git.webp"
                alt="Launch"
                className="w-full h-auto object-cover"
              />
            </div>

            <div className="relative z-10 w-full p-6">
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

            <div className="relative z-10 w-full p-6">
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
            px-4 py-2 sm:px-6 xl:px-8 sm:py-3
          "
        />
      </div>
    </section>
  );
};

export default HowWeHelp;
