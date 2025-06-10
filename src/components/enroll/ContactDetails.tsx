import React from 'react'
import { EmailIcon, LocationIcon, PhoneIcon } from "../legal/common/AppIcons";

const ContactDetails = () => (
  <div className="max-w-full bg-white px-2 md:px-4 pt-0 pb-4 md:pb-0 md:pt-8 rounded-br-[20px] flex justify-end items-center">
    <div className="max-w-full xl:max-w-[473px] w-full flex flex-col md:flex-row gap-2 md:gap-4 text-sm text-mattBlack pt-5">
      <div className="flex items-center gap-1">
        <PhoneIcon />
        <span>+91 95128 44000</span>
      </div>
      <div className="flex items-center gap-1">
        <EmailIcon />
        <span>contact@innovaft.com</span>
      </div>
      <div className="flex items-center gap-1">
        <LocationIcon />
        <span>Hisar, HR</span>
      </div>
    </div>
  </div>
)

export default ContactDetails
