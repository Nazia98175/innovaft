import React, { useEffect, useState } from "react";
import SubmissionSuccessful from "./SubmissionSuccessful";
import CommonInput from "./CommonInput";
import useEarlyAccess from "@/hooks/useEarlyAccess";
import PrimaryButton from "../common/PrimaryButton";
import Loader from "../Common/Loader";
import ModalLayout from "../Common/ModalLayout";

interface GetEarlyAccessPopupProps {
  onSuccess?: () => void;
}

const GetEarlyAccessPopup: React.FC<GetEarlyAccessPopupProps> = ({
  onSuccess,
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
  } = useEarlyAccess();

  // Use a single state to control which modal is visible
  const [activeModal, setActiveModal] = useState<"form" | "success">("form");

  // Effect to handle when submission is successful
  useEffect(() => {
    if (submitStatus === "success") {
      // Switch from form modal to success modal
      setActiveModal("success");
    }
  }, [submitStatus]);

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

  console.log(isSubmitting, "isSubmitting");

  return (
    <>
      {activeModal === "form" && (
        <ModalLayout
          headerClassName="max-w-[624px] w-full mx-auto "
          titleClassName="text-start"
          title="Get Early Access"
          dialogPanelClassName="max-w-[634px] w-full "
        >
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

            <PrimaryButton
              type="submit"
              className="col-span-2 mt-2 flex items-center justify-center"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <Loader />
                </>
              ) : (
                "Submit"
              )}
            </PrimaryButton>
          </form>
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
