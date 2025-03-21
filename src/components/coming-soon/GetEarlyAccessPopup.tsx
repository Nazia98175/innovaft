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
    >
      <form className="grid gap-4">
        <div className="grid grid-cols-2 gap-2">
          <input
            type="text"
            placeholder="First Name"
            className="border p-2 rounded w-full"
          />
          <input
            type="text"
            placeholder="Last Name"
            className="border p-2 rounded w-full"
          />
        </div>
        <input
          type="tel"
          placeholder="Phone Number"
          className="border p-2 rounded w-full"
        />
        <textarea
          placeholder="Message"
          className="border h-24 p-2 rounded w-full"
        />
        <PrimaryButton type="submit" className="w-full">
          Submit
        </PrimaryButton>
      </form>
    </ModalLayout>
  );
};

export default GetEarlyAccessPopup;
