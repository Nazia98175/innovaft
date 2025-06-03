import React from "react";
import Image from "next/image";
import agentImg from "../../../public/images/agent-enroll.png"; // Replace with your image
import BusinessHours from "./BusinessHours";
import ContactDetails from "./ContactDetails";

const InfoCard = () => (
  <div className="flex flex-col items-center w-full max-w-full xl:max-w-[608px] pr-0 md:pr-2 relative z-10">
    <Image
      src={agentImg}
      alt="Agent"
      className="mb-1 w-full xl:w-[608px] h-auto xl:h-[408px] object-contain"
      priority
      height={405}
    />
    <div className="rounded-br-[20px] shadow-[0px_5.33px_26.67px_0px_#0000001A] max-w-full xl:max-w-[608px] w-full h-[321px] bg-white pt-8">
      <BusinessHours />
      <ContactDetails />
    </div>
  </div>
);

export default InfoCard;
