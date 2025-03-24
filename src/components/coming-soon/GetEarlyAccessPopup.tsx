import React, { useEffect, useRef, useState } from "react";
import ModalLayout from "../common/ModalLayout";
import SubmissionSuccessful from "./SubmissionSuccessful";
import CommonInput from "./CommonInput";
import useEarlyAccess from "@/hooks/useEarlyAccess";
import WaterFlowButton from "./WaterFlowButton";
import {
  SquareIcon,
  SquareIcon2,
  SquareIcon3,
  SquareIcon4,
  SquareIcon5,
  SquareIcon6,
  SquareIcon7,
} from "../common/Icons";

interface GetEarlyAccessPopupProps {
  onSuccess?: () => void;
  autoHideDelay?: number; // Time in ms to auto-hide success modal
}

const GetEarlyAccessPopup: React.FC<GetEarlyAccessPopupProps> = ({
  onSuccess,
  autoHideDelay = 5000, // Default to 5 seconds
}) => {
  // Custom hook for form handling
  const {
    formData,
    errors,
    phoneStatus,
    isSubmitting,
    submitStatus,
    handleChange,
    handleKeyPress,
    handleSubmit,
    resetSubmitStatus,
  } = useEarlyAccess({});

  // Use a single state to control which modal is visible
  const [activeModal, setActiveModal] = useState<"form" | "success">("form");

  // Effect to handle when submission is successful
  useEffect(() => {
    if (submitStatus === "success") {
      // Switch from form modal to success modal
      setActiveModal("success");

      // Set timer to auto-close after specified delay
      const timer = setTimeout(() => {
        // Call onSuccess to close the dialog entirely
        if (onSuccess) {
          onSuccess();
        }

        // After a brief delay, reset the active modal back to form
        // This ensures next time dialog opens, it shows the form
        setTimeout(() => {
          setActiveModal("form");
          resetSubmitStatus(); // Reset the submit status to prevent re-triggers
        }, 300);
      }, autoHideDelay);

      // Clean up timer if component unmounts
      return () => clearTimeout(timer);
    }
  }, [submitStatus, autoHideDelay, onSuccess, resetSubmitStatus]);

  // Handler for the "Back to Homepage" button in the success modal
  const handleGoBackToHome = () => {
    // Call onSuccess to close the dialog
    if (onSuccess) {
      onSuccess();
    }

    // Reset back to form state for next opening
    setTimeout(() => {
      setActiveModal("form");
      resetSubmitStatus();
    }, 300);
  };

  return (
    <>
      {activeModal === "form" && (
        <ModalLayout
          headerClassName="max-w-[624px] w-full mx-auto pt-14"
          titleClassName="text-start"
          title="Get Early Access"
          dialogPanelClassName="max-w-[1121px] w-full overflow-hidden"
        >
          <div className="relative pb-14">
            <div className="-top-[42%] -left-6 absolute lg:max-w-[198px] md:max-w-[120px] max-w-20 w-full opacity-100 ">
              <SquareIcon />
            </div>
            <div className="shapes origin-top absolute md:-top-[42%] -top-[36%] lg:max-w-[211px] sm:max-w-[150px] max-w-[124px] w-full lg:right-[41.5%] right-[3%] opacity-100 translate-y-0  pointer-events-none">
              <SquareIcon2 />
            </div>
            <div className="shapes absolute max-w-[118px] w-full -top-[42%] right-[15.5%] opacity-100 translate-y-0 pointer-events-none m:block hidden ">
              <SquareIcon3 />
            </div>
            <div className="shapes absolute md:max-w-[202px] max-w-[190px] w-full sm:left-1/12 opacity-100 sm:translate-x-0 translate-x-1/2 translate-y-0 sm:-bottom-6 -bottom-3 pointer-events-none">
              <SquareIcon4 />
            </div>
            <div className="shapes absolute max-w-[40px] w-full  opacity-100 -right-6 -bottom-6 pointer-events-none sm:block hidden">
              <SquareIcon5 />
            </div>
            <div className="shapes absolute max-w-[70px] w-full  opacity-100 custom-bg-shadow -left-6 bottom-1/4 pointer-events-none lg:block hidden">
              <SquareIcon6 />
            </div>
            <div className="shapes absolute max-w-[100px] w-full opacity-100 custom-bg-shadow -right-6 bottom-1/2 pointer-events-none lg:block hidden">
              <SquareIcon7 />
            </div>
            <form
              onSubmit={handleSubmit}
              className="grid grid-cols-2 gap-y-6 gap-x-4 mt-8 relative max-w-[624px] w-full mx-auto"
            >
              {/* First name field */}
              <div className="col-span-2 relative w-full">
                <CommonInput
                  label="Full Name"
                  type="text"
                  id="fullName"
                  placeholder="Enter your full name"
                  value={formData.fullName}
                  onChange={handleChange}
                  onKeyPress={handleKeyPress}
                  required
                />
              </div>
              {/* Phone number field with improved validation */}
              <div className="col-span-2 relative w-full">
                <CommonInput
                  label="Phone Number"
                  type="tel"
                  id="phoneNumber"
                  placeholder="Enter your 10 digit number"
                  className={`${
                    phoneStatus === "invalid"
                      ? "border-red-500"
                      : phoneStatus === "valid"
                      ? "border-green-500"
                      : ""
                  }`}
                  value={formData.phoneNumber}
                  onChange={handleChange}
                  onKeyPress={handleKeyPress}
                  required
                />

                {errors.phoneNumber && (
                  <div className="text-red-500 text-sm mt-1">
                    {errors.phoneNumber}
                  </div>
                )}
              </div>
              {/* Message field */}
              <div className="relative col-span-2 w-full">
                <label
                  htmlFor="message"
                  className="md:text-base text-sm text-glaze leading-[150%] absolute font-alata -top-3 bg-white px-[6px] left-4"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  placeholder="Enter your message"
                  className="pt-4 resize-none px-4 text-molten text-base leading-[150%] outline-0 rounded-lg border border-inputBorder focus:border-primary h-24 w-full"
                  value={formData.message}
                  onChange={handleChange}
                  onKeyPress={handleKeyPress}
                ></textarea>
              </div>
              {submitStatus === "error" && (
                <div className="col-span-2 text-red-500">
                  Something went wrong. Please try again.
                </div>
              )}

              <WaterFlowButton
                type="submit"
                className="primary-button col-span-2 mt-2"
                isSubmitting={isSubmitting}
              >
                Submit
              </WaterFlowButton>
            </form>
          </div>
        </ModalLayout>
      )}

      {/* Success Modal */}
      {activeModal === "success" && (
        <ModalLayout
          title=""
          dialogPanelClassName="max-w-[690px] w-full"
          popupClose={true}
        >
          <div className="flex flex-col items-center text-center relative">
            <SubmissionSuccessful onClose={handleGoBackToHome} />
          </div>
        </ModalLayout>
      )}
    </>
  );
};

export default GetEarlyAccessPopup;
