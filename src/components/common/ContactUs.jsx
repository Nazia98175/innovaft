"use client";
import Image from "next/image";
import "react-toastify/dist/ReactToastify.css";
import { Email, PhoneIcn } from "./Icons";
import ContactUsForm from "./ContactUsForm";

function ContactUsPage() {
  return (
    <div className="bg-white">
      {/* Background images */}
      <Image
        className="absolute right-0 bottom-0"
        src={"/images/hero-right-ellipse.png"}
        alt="right ellipse"
        height={417}
        width={360}
      />
      <Image
        className="absolute left-0 top-40 hidden md:block"
        src={"/images/hero-left-ellipse.png"}
        alt="left ellipse"
        height={417}
        width={360}
      />

      {/* Contact Form Section */}
      <div className="max-w-[1140px] w-full mx-auto flex flex-col md:flex-row justify-between items-center py-6 px-4 lg:my-[120px] gap-6">
        {/* Left side - Contact info */}
        <div className="w-full md:w-6/12">
          <h2 className="font-semibold text-[40px] text-black">
            Contact <span className="gradient-text">Us</span>
          </h2>
          <p className="text-[#01030A] font-normal text-base mt-4 opacity-[70%] leading-[150%] max-w-[558px]">
            We'd love to hear from you! Whether you have questions about our
            services, need assistance with a project, or simply want to say
            hello, feel free to reach out to us using the contact information
            below.
          </p>
        </div>

        {/* Right side - Form */}
        <ContactUsForm />
      </div>

      {/* Contact Information Section */}
      <div className="max-w-[1140px] w-full mx-auto mt-14 md:mt-0 px-4 md:pb-15">
        <div className="text-left mb-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-10">
          <div className="w-full lg:w-5/12">
            <h2 className="text-[28px] sm:text-[32px] md:text-[30px] lg:text-[40px] font-semibold text-black leading-tight">
              We are always <br className="hidden md:block" />
              happy to assist you
            </h2>
          </div>

          <div className="w-full lg:w-7/12 flex flex-col sm:flex-row md:gap-15">
            {/* Email Card */}
            <div className="bg-white rounded-[12px] py-6 sm:p-8 w-full sm:w-[48%] h-auto ">
              <div className="h-12 w-12 rounded-full button">
                <Email />
              </div>
              <a
                href="mailto:contact@innovaft.com"
                className="block text-lg md:text-[20px] lg:text-[22px] font-semibold text-black md:break-words xl:whitespace-nowrap mt-4 hover:text-primary transition-colors"
              >
                contact@innovaft.com
              </a>
              <p className="text-base sm:text-[18px] text-black font-normal mt-5">
                Assistance hours:
              </p>
              <p className="text-base text-black font-normal">
                Monday - Saturday 9 AM to 6 PM IST
              </p>
            </div>

            {/* Phone Card */}
            <div className="bg-white rounded-[12px] py-6 sm:p-8 w-full sm:w-[48%] h-auto mt-4 sm:mt-0">
              <div className="h-12 w-12 rounded-full button">
                <PhoneIcn />
              </div>
              <a
                href="tel:9114244000"
                className="block text-lg md:text-[20px] lg:text-[22px] font-semibold text-black mt-4 hover:text-primary transition-colors"
              >
                +91 91142 44000
              </a>
              <p className="text-base sm:text-[18px] text-black font-normal mt-5">
                Assistance hours:
              </p>
              <p className="text-base text-black font-normal">
                Monday - Saturday 9 AM to 6 PM IST
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ContactUsPage;
