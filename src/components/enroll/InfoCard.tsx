import Image from "next/image";
import businessimg from "../../../public/images/svg/business-icon.svg";
import agentImg from "../../../public/images/webp/enroll-agent.webp";
import { EmailIcon, LocationIcon, PhoneIcon } from "../common/AppIcons";
import Link from "next/link";
const InfoCard = () => (
  <div className="flex max-xs:order-2 flex-col items-center w-full max-w-full xl:max-w-[608px] relative ">
    <Image
      src={agentImg}
      alt="Agent"
      className="xs:mb-1 w-full xl:max-w-[608px] h-auto object-top xl:h-[408px] object-cover"
      priority
      height={405}
      width={608}
      unoptimized
    />
    <div className="rounded-b-[20px] xl:rounded-br-[20px] shadow-enroll max-w-full xl:max-w-[608px] w-full bg-white xs:pt-5 md:pt-8 lg:pt-10 xl:pt-[51px]">
      <div className="max-w-full bg-titanWhite py-4 xs:py-[18px] px-3 xs:px-4 md:px-6 xl:pr-[35px] xl:pl-4 flex xl:justify-end">
        <div className="w-full max-w-[500px] xs:max-w-[600px] xl:max-w-[530px] flex justify-between gap-4 md:gap-[30px] items-center">
          <div className=" flex flex-col items-start max-w-[325px] w-full">
            <h4 className="font-medium !leading-[120%] text-mattBlack text-lg md:text-custom-2xl pb-3 md:mb-[18px] tracking-normal">
              Business Hours
            </h4>
            <ul className="text-sm md:text-base text-shadeGrey font-medium !leading-[150%] space-y-1 tracking-normal">
              <li>Monday - Saturday: 9:00 AM to 6:00 PM</li>
              <li>Sunday - Closed</li>
            </ul>
          </div>
          <Image
            className="w-20 h-20 xs:w-[100px] xs:h-[100px] md:w-[123px] md:h-[123px]"
            unoptimized
            width={123}
            height={123}
            src={businessimg}
            alt="clock"
          />
        </div>
      </div>{" "}
      <div className="max-w-full bg-white rounded-b-[20px] xl:rounded-br-[20px] py-4 xs:py-6 md:py-8 px-3 xs:px-4 md:px-6 xl:pt-[50px] xl:pb-[35px] xl:pr-[35px] flex justify-end items-center">
        <div className="max-w-full flex-wrap xl:max-w-[530px] w-full flex flex-col md:flex-row gap-2 md:gap-4 text-sm text-mattBlack">
          <div className="flex items-center gap-1">
            <PhoneIcon className="min-w-6 min-h-6 max-w-6 max-h-6" />
            <Link
              className="font-normal text-sm xs:text-base !leading-[150%] tracking-normal text-mattBlack"
              href="tel:+91 95128 44000"
            >
              +91 91142 44000
            </Link>
          </div>
          <div className="flex items-center gap-1">
            <EmailIcon className="min-w-6 min-h-6 max-w-6 max-h-6" />
            <Link
              className="font-normal text-sm xs:text-base !leading-[150%] tracking-normal text-mattBlack"
              href="mailto:contact@innovaft.com"
            >
              contact@innovaft.com
            </Link>
          </div>
          <div className="flex xs:items-center gap-1">
            <LocationIcon className="min-w-6 min-h-6 max-w-6 max-h-6" />
            <span className="font-normal text-sm xs:text-base !leading-[150%] tracking-normal text-mattBlack">
              2nd Floor, SCF-2, Red Square Market, Railway Rd, Hisar (125001)
            </span>
          </div>
        </div>
      </div>
    </div>
  </div>
);

export default InfoCard;
