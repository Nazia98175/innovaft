import React from "react";
import Image from "next/image";
import agentImg from "../../../public/images/webp/enroll-agent.webp";
import BusinessHours from "./BusinessHours";
import ContactDetails from "./ContactDetails";

const InfoCard = () => (
  <div className="flex flex-col items-center w-full max-w-full xl:max-w-[608px] pr-0 md:pr-2 relative ">
    <Image
      src={agentImg}
      alt="Agent"
      className="mb-1 w-full xl:w-[608px] h-auto xl:h-[408px] object-cover"
      priority
      height={405}
      width={608}
      unoptimized
    />
    <div className="rounded-br-[20px] shadow-enroll max-w-full xl:max-w-[608px] w-full bg-white pt-8">
      <BusinessHours />
      <ContactDetails />
    </div>
  </div>
);

export default InfoCard;
