"use client";
import React from "react";
import ModalLayout from "../Common/ModalLayout";
import PrimaryButton from "../Common/PrimaryButton";

type GetEarlyAccessPopupProps = {
  isModalOpen: boolean;
  handleCloseModal: () => void;
};

const GetEarlyAccessPopup: React.FC<GetEarlyAccessPopupProps> = ({
  isModalOpen,
  handleCloseModal,
}) => {
  return (
    <ModalLayout
      isOpen={isModalOpen}
      onClose={handleCloseModal}
      title="Get Early Access"
      dialogPanelClassName="max-w-[650px] w-full"
    >
      <form
        onSubmit={(e) => e.preventDefault()}
        className="grid grid-cols-2 gap-y-6 gap-x-4"
      >
        <div className="relative w-full">
          <label
            className="text-base text-glaze leading-[150%] absolute -top-3 bg-white px-[6px] left-4"
            htmlFor="firstName"
          >
            First Name
          </label>
          <input
            type="text"
            id="firstName"
            placeholder="Enter your first name"
            className="common-input"
          />
        </div>

        <div className="relative w-full">
          <label
            className="text-base text-glaze leading-[150%] absolute -top-3 bg-white px-[6px] left-4"
            htmlFor="lastName"
          >
            Last Name
          </label>
          <input
            type="text"
            id="lastName"
            placeholder="Enter your last name"
            className="common-input"
          />
        </div>

        <div className="col-span-2 relative w-full">
          <label
            className="text-base text-glaze leading-[150%] absolute -top-3 bg-white px-[6px] left-4"
            htmlFor="phoneNumber"
          >
            Phone Number
          </label>
          <input
            type="tel"
            id="phoneNumber"
            placeholder="Enter your number"
            className="common-input"
          />
        </div>

        <div className="relative col-span-2 w-full">
          <label
            htmlFor="message"
            className="text-base text-glaze leading-[150%] absolute -top-3 bg-white px-[6px] left-4"
          >
            Message
          </label>
          <textarea
            id="message"
            placeholder="Enter your message"
            className="pt-4 px-4 text-molten text-base leading-[150%] outline-0 rounded-lg border border-inputBorder focus:border-primary h-24 w-full"
          ></textarea>
        </div>

        <PrimaryButton type="submit" className="w-full col-span-2 mt-2">
          Submit
        </PrimaryButton>
      </form>
    </ModalLayout>
  );
};

export default GetEarlyAccessPopup;
