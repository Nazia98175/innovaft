import React from "react";
import PrimaryButton from "../Common/PrimaryButton";
import { SubmissionIcon } from "../Common/Icons";

interface SubmissionSuccessfulProps {
  onClose: () => void;
  onBackToHomepage?: () => void;
}

const SubmissionSuccessful: React.FC<SubmissionSuccessfulProps> = ({
  onClose,
  onBackToHomepage,
}) => {
  const handleBackToHomepage = () => {
    if (onBackToHomepage) {
      onBackToHomepage();
    } else {
      onClose();
    }
  };

  return (
    <div className="bg-white max-w-[690px] w-full relative flex flex-col items-center">
      <div className="max-w-[516px] w-full flex flex-col items-center">
        <div className="mb-2 w-fit">
          <SubmissionIcon />
        </div>
        <h2 className="text-[50px] capitalize leading-[120%] text-black font-bold mb-4">
          Submission Successful!
        </h2>
        <p className="text-xl text-black mb-11">
          Thank you! Your submission has been received. We will review it and
          get back to you shortly.
        </p>
        <PrimaryButton onClick={handleBackToHomepage} className="w-full">
          Back to Homepage
        </PrimaryButton>
      </div>
    </div>
  );
};

export default SubmissionSuccessful;
