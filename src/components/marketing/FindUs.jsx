import Image from "next/image";
import { FBIcon, InstaIcon, UtubeIcon, XIcon } from "../common/Icons";
import time from "../../../public/images/time.png";
import {
  CompanyInfoIcon,
  LinkedinIcon,
  WhatsappIcon,
} from "../common/AppIcons";

export default function FindUs() {
  return (
    <section className="bg-white max-w-[1184px] mx-auto py-8 px-4 lg:my-[80px] sm:my-[100px] md:my-[120px]">
      <div className=" flex flex-col lg:flex-row gap-6 mx-auto">
        {/* Left Content */}
        <div className="w-full lg:w-1/2">
          <div className="text-[#3A5AFF] font-medium text-base sm:text-[18px] leading-[100%]">
            Our Office
          </div>
          <h2 className="mt-2.5 font-semibold text-3xl sm:text-4xl md:text-[48px] leading-tight">
            Find Us <span className="text-[#3A5AFF]">Easily</span>
          </h2>
          <p className="mt-4 font-normal text-sm sm:text-base text-[#4F4F4F] leading-[150%] max-w-[437px]">
            We’re located in the heart of innovation. Whether you’re visiting us
            for collaboration, consultation, or coffee — we’re easy to find!
          </p>

          {/* Info Card */}
          <div className="bg-[#EDF0FF] rounded-[20px] w-full shadow-md relative mt-10 sm:mt-[50px] md:mt-[70px] border border-[#3A5AFF33]">
            <div className="flex flex-wrap justify-between mb-4">
              <span className="font-medium text-base sm:text-[18px] flex items-center justify-center bg-white rounded-br-[20px] rounded-tl-[20px] py-2.5 px-[18px] shadow-[0px_4px_24.2px_0px_#0000001F]">
                Company Info
              </span>
              <div className="flex space-x-3 space-y-2 text-blue-600 text-xl mt-4 me-4 max-sm:mx-auto flex-wrap justify-center">
                <a
                  href="https://www.instagram.com/innovaft.co/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transform transition duration-300 hover:scale-110 hover:animate-float cursor-pointer"
                >
                  <InstaIcon />
                </a>
                <a
                  href="https://youtube.com/@innovaft?si=1xZ7PIJpeCXPVmX8"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transform transition duration-300 hover:scale-110 hover:animate-float cursor-pointer"
                >
                  <UtubeIcon />
                </a>
                <a
                  href="https://www.facebook.com/profile.php?id=61572956934556"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transform transition duration-300 hover:scale-110 hover:animate-float cursor-pointer"
                >
                  <FBIcon />
                </a>
                <a
                  href="https://x.com/InnovaftCo"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transform transition duration-300 hover:scale-110 hover:animate-float cursor-pointer"
                >
                  <XIcon />
                </a>
                <a
                  href="#"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transform transition duration-300 hover:scale-110 hover:animate-float cursor-pointer"
                >
                  <LinkedinIcon />
                </a>
                <a
                  href="#"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transform transition duration-300 hover:scale-110 hover:animate-float cursor-pointer"
                >
                  <WhatsappIcon />
                </a>
              </div>
            </div>
            <div className="flex flex-row justify-between items-center mx-4 mb-4 mt-10 space-y-4 sm:space-y-0">
              <div className="space-y-2 text-left ">
                <h4 className="text-[#151515] font-medium text-lg sm:text-[22px] leading-[120%]">
                  Business Hours
                </h4>
                <div className="mt-[18px] text-sm sm:text-base">
                  <p className="font-medium text-[#4F4F4F] leading-[120%] mb-2">
                    Monday – Saturday: 9:00 AM to 6:00 PM
                  </p>
                  {/* <p className="font-medium text-[#4F4F4F] leading-[100%] mb-2">
                    Saturday – 9:00 AM to 6:00 PM
                  </p> */}
                  <p className="font-medium text-[#4F4F4F] leading-[100%]">
                    Sunday – Closed
                  </p>
                </div>
              </div>
              {/* <Image
                src={time}
                alt="robot"
                className="w-[120px] sm:w-[152px] h-[120px] sm:h-[152px]"
              /> */}

              <CompanyInfoIcon />
            </div>
          </div>
        </div>

        {/* Right Content - Map */}
        <div className="w-full lg:w-1/2 border-14 md:border-1 border-white md:border-[#EAEAEA] h-auto md:h-[669px] rounded-[20px] shadow-[-1px_-3px_31.8px_0px_#3A5AFF1C]">
          <iframe
            className="max-w-full md:max-w-[680px] lg:max-w-[510px] w-full h-[368px] md:h-[621px] mx-auto mt-0 md:mt-6 rounded-[12px]"
            src="https://www.google.com/maps/embed?pb=!1m16!1m12!1m3!1d437.8055642396256!2d75.72067311566263!3d29.15591507063816!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!2m1!1s2nd%20Floor%2C%20SCF-2%2C%20Red%20Square%20Market%2C%20Railway%20Rd%2C%20Hisar%2C%20Haryana%20125001!5e1!3m2!1sen!2sin!4v1749049648596!5m2!1sen!2sin"
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </section>
  );
}
