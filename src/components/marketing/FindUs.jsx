import {
  CompanyInfoIcon,
  InstaIcon,
  LinkedinIcon,
  WhatsappIcon,
} from "../common/AppIcons";
import { FBIcon, UtubeIcon, XIcon } from "../common/Icons";

export default function FindUs() {
  return (
    <section className="bg-white max-w-[1184px] mx-auto py-8 px-4 lg:my-[80px] sm:my-[100px] md:my-[120px] max-md:py-12">
      <div className=" flex flex-col lg:flex-row gap-6 mx-auto items-center">
        {/* Left Content */}
        <div className="w-full lg:w-1/2">
          <div className="gradient-text font-medium text-base sm:text-lg leading-[100%]">
            Our Office
          </div>
          <h2 className="mt-2.5 font-semibold heading-title leading-tight">
            Find Us <span className="gradient-text">Easily</span>
          </h2>
          <p className="mt-3 md:mt-4 font-normal text-sm sm:text-base text-[#4F4F4F] leading-[150%] max-w-[437px]">
            We’re located in the heart of innovation. Whether you're visiting
            for a collaboration, consultation, or coffee — we’re happy to
            welcome you!
          </p>

          {/* Info Card */}
          <div className="bg-[#EDF0FF] rounded-xl w-full shadow-md relative mt-10 sm:mt-[50px] border border-[#3A5AFF33]">
            <div className="flex flex-wrap justify-between mb-4">
              <span className="font-medium text-base xl:text-lg flex items-center justify-center bg-white rounded-br-[20px] rounded-tl-[20px] py-2.5 px-[18px] shadow-[0px_4px_24.2px_0px_#0000001F]">
                Company Info
              </span>
              <div className="flex space-x-3 space-y-2 text-primary text-xl mt-4 me-4 max-sm:mx-auto flex-wrap justify-center">
                <a
                  aria-label="Instagram"
                  href="https://www.instagram.com/innovaft.co/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transform transition duration-300 hover:scale-110 hover:animate-float cursor-pointer"
                >
                  <InstaIcon />
                </a>
                <a
                  aria-label="YouTube"
                  href="https://youtube.com/@innovaft?si=1xZ7PIJpeCXPVmX8"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transform transition duration-300 hover:scale-110 hover:animate-float cursor-pointer"
                >
                  <UtubeIcon />
                </a>
                <a
                  aria-label="Facebook"
                  href="https://www.facebook.com/profile.php?id=61572956934556"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transform transition duration-300 hover:scale-110 hover:animate-float cursor-pointer"
                >
                  <FBIcon />
                </a>
                <a
                  aria-label="Twitter"
                  href="https://x.com/InnovaftCo"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transform transition duration-300 hover:scale-110 hover:animate-float cursor-pointer"
                >
                  <XIcon />
                </a>
                <a
                  aria-label="LinkedIn"
                  href="https://www.linkedin.com/company/innovaft/posts/?feedView=all"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transform transition duration-300 hover:scale-110 hover:animate-float cursor-pointer"
                >
                  <LinkedinIcon />
                </a>
                <a
                  aria-label="WhatsApp"
                  href="https://wa.me/919114244000"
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
                  <p className="font-medium text-[#4F4F4F] leading-[100%] mb-2">
                    Sunday – Closed
                  </p>
                  <p className="font-medium text-[#4F4F4F] leading-[120%]">
                    Location: 2nd Floor, SCF-2, Red Square Market, Railway Rd,
                    Hisar (125001)
                  </p>
                </div>
              </div>
              <CompanyInfoIcon />
            </div>
          </div>
        </div>

        {/* Right Content - Map */}
        <div className="w-full lg:w-1/2 border-1 border-white md:border-[#EAEAEA] h-[350px] sm:h-[550px] xl:h-[669px] rounded-[20px] shadow-[-1px_-3px_31.8px_0px_#3A5AFF1C] p-3 sm:p-4 xl:p-6">
          <iframe
            title="Innovaft Location"
            className="max-w-full w-full h-full rounded-[12px]"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3484.3001764904852!2d75.71838097570733!3d29.155825360125043!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39123343647f51e3%3A0xc5ac22dd63813211!2sInnovaft%20Private%20Limited!5e0!3m2!1sen!2sin!4v1749196721797!5m2!1sen!2sin"
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </section>
  );
}
