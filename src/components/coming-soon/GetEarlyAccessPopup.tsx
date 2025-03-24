import React, { useEffect, useState } from "react";
import ModalLayout from "../common/ModalLayout";
import PrimaryButton from "../common/PrimaryButton";
import SubmissionSuccessful from "./SubmissionSuccessful";
import CommonInput from "./CommonInput";
import useEarlyAccess from "@/hooks/useEarlyAccess";

interface GetEarlyAccessPopupProps {
  onClose?: () => void;
  onSuccess?: () => void;
  autoHideDelay?: number; // Time in ms to auto-hide success modal
}

const GetEarlyAccessPopup: React.FC<GetEarlyAccessPopupProps> = ({
  onClose,
  onSuccess,
  autoHideDelay = 3000, // Default to 3 seconds
}) => {
  const {
    formData,
    errors,
    phoneStatus,
    isSubmitting,
    submitStatus,
    handleChange,
    handleKeyPress,
    handleSubmit,
  } = useEarlyAccess({ onSuccess });

  // State to control modal visibility
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  // Effect to handle auto-hiding the success modal
  useEffect(() => {
    // When submitStatus changes to success, show the success modal
    if (submitStatus === "success") {
      setShowSuccessModal(true);

      // Set a timer to auto-hide the success modal
      const timer = setTimeout(() => {
        setShowSuccessModal(false);

        // Call onClose to fully close the modal
        if (onClose) {
          onClose();
        }
      }, autoHideDelay);

      // Clean up timer if component unmounts
      return () => clearTimeout(timer);
    }
  }, [submitStatus, autoHideDelay, onClose]);

  const handleBackToHomepage = () => {
    // Hide the success modal
    setShowSuccessModal(false);

    // Close the modal
    if (onClose) {
      onClose();
    }

    // Optionally redirect to homepage
    window.location.href = "/";
  };

  // When success modal is hidden but form was successfully submitted, consider the whole process complete
  if (submitStatus === "success" && !showSuccessModal) {
    return null;
  }

  return (
    <>
      {submitStatus === "success" && showSuccessModal ? (
        <ModalLayout title={""} dialogPanelClassName="max-w-[690px] w-full">
          <div className="flex flex-col items-center text-center relative">
            <SubmissionSuccessful onClose={handleBackToHomepage} />
          </div>
        </ModalLayout>
      ) : (
        <ModalLayout
          titleClassName="text-start"
          title="Get Early Access"
          dialogPanelClassName="max-w-[624px] w-full"
        >
          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-2 gap-y-6 gap-x-4 mt-8"
          >
            {/* First name field only */}
            <div className="col-span-2 relative w-full">
              <CommonInput
                label="Full Name"
                type="text"
                id="firstName"
                placeholder="Enter your full name"
                value={formData.firstName}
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
                placeholder="Enter your 10 digit number (e.g., 9876543210)"
                className={` ${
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

            {/* Message field remains the same */}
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
              className="w-full col-span-2 mt-2"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Submitting..." : "Submit"}
            </PrimaryButton>
          </form>
        </ModalLayout>
      )}
    </>
  );
};

export default GetEarlyAccessPopup;
