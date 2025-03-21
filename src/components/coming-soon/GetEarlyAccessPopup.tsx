import React, { useState, useEffect } from "react";
import ModalLayout from "../Common/ModalLayout";
import PrimaryButton from "../Common/PrimaryButton";
import { parsePhoneNumber, isValidPhoneNumber } from "libphonenumber-js";

type GetEarlyAccessPopupProps = {
  isModalOpen: boolean;
  handleCloseModal: () => void;
};

const GetEarlyAccessPopup: React.FC<GetEarlyAccessPopupProps> = ({
  isModalOpen,
  handleCloseModal,
}) => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phoneNumber: "",
    message: "",
  });

  const [errors, setErrors] = useState({
    phoneNumber: "",
  });

  const [phoneStatus, setPhoneStatus] = useState<"idle" | "valid" | "invalid">(
    "idle"
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<null | "success" | "error">(
    null
  );

  // Real-time validation effect
  useEffect(() => {
    // Don't validate empty phone numbers or very short inputs
    if (!formData.phoneNumber || formData.phoneNumber.length < 3) {
      setPhoneStatus("idle");
      return;
    }

    // Add debounce for better user experience
    const timer = setTimeout(() => {
      isValidPhone(formData.phoneNumber);
    }, 400);

    return () => clearTimeout(timer);
  }, [formData.phoneNumber]);

  // Phone validation function for Indian numbers
  const isValidPhone = (phone: string): boolean => {
    if (!phone) {
      setErrors((prev) => ({
        ...prev,
        phoneNumber: "Phone number is required",
      }));
      setPhoneStatus("invalid");
      return false;
    }

    try {
      // If the number doesn't start with '+', assume it's an Indian number and add +91
      const phoneWithCountryCode = phone.startsWith("+")
        ? phone
        : `+91${phone}`;

      // Validate the number using libphonenumber-js
      if (!isValidPhoneNumber(phoneWithCountryCode)) {
        setErrors((prev) => ({
          ...prev,
          phoneNumber: "Please enter a valid phone number",
        }));
        setPhoneStatus("invalid");
        return false;
      }

      // Get more information about the number
      const parsedNumber = parsePhoneNumber(phoneWithCountryCode);

      // For Indian numbers, ensure they have 10 digits
      if (
        parsedNumber.country === "IN" &&
        parsedNumber.nationalNumber.length !== 10
      ) {
        setErrors((prev) => ({
          ...prev,
          phoneNumber: "Indian mobile numbers must have 10 digits",
        }));
        setPhoneStatus("invalid");
        return false;
      }

      setErrors((prev) => ({ ...prev, phoneNumber: "" }));
      setPhoneStatus("valid");
      return true;
    } catch (error) {
      setErrors((prev) => ({
        ...prev,
        phoneNumber: "Unable to validate phone number",
      }));
      setPhoneStatus("invalid");
      return false;
    }
  };

  // Format phone number (optional)
  const formatPhoneNumber = (value: string): string => {
    // Only keep digits (and + at the beginning if present)
    if (value.startsWith("+")) {
      return "+" + value.substring(1).replace(/\D/g, "");
    } else {
      return value.replace(/\D/g, "");
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { id, value } = e.target;

    if (id === "phoneNumber") {
      // Clear previous error when the user starts typing again
      setErrors((prev) => ({ ...prev, phoneNumber: "" }));

      // Store formatted value - only digits allowed
      setFormData((prev) => ({ ...prev, [id]: formatPhoneNumber(value) }));
    } else {
      setFormData((prev) => ({ ...prev, [id]: value }));
    }
  };

  const validateForm = (): boolean => {
    let isValid = true;

    // Validate phone number
    if (!isValidPhone(formData.phoneNumber)) {
      isValid = false;
    }

    return isValid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validate form before submission
    if (!validateForm()) {
      return;
    }

    // Make sure we're sending the phone with country code
    const phoneToSend = formData.phoneNumber.startsWith("+")
      ? formData.phoneNumber
      : `+91${formData.phoneNumber}`;

    // Prepare data to send
    const dataToSend = {
      ...formData,
      phoneNumber: phoneToSend,
    };

    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const response = await fetch("/api/send-email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(dataToSend),
      });

      const responseText = await response.text();

      if (!response.ok) {
        throw new Error(
          `Network response was not ok (${response.status}): ${responseText}`
        );
      }

      // Try to parse response as JSON
      let data;
      try {
        data = JSON.parse(responseText);
      } catch (e) {
        console.log("Response is not JSON:", responseText);
      }

      setSubmitStatus("success");
      setFormData({
        firstName: "",
        lastName: "",
        phoneNumber: "",
        message: "",
      });

      // Close modal after successful submission
      setTimeout(() => {
        handleCloseModal();
        setSubmitStatus(null);
      }, 2000);
    } catch (error) {
      console.error("Submission error:", error);
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <ModalLayout
      isOpen={isModalOpen}
      onClose={handleCloseModal}
      title="Get Early Access"
      dialogPanelClassName="max-w-[650px] w-full"
    >
      {submitStatus === "success" ? (
        <div className="text-center py-8">
          <div className="text-green-500 text-xl mb-4">
            Thank you for your interest!
          </div>
          <div>
            We've received your request for early access and will be in touch
            soon.
          </div>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-2 gap-y-6 gap-x-4"
        >
          {/* First name and last name fields remain the same */}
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
              value={formData.firstName}
              onChange={handleChange}
              required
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
              value={formData.lastName}
              onChange={handleChange}
              required
            />
          </div>

          {/* Phone number field with improved validation */}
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
              placeholder="Enter your 10 digit number (e.g., 9876543210)"
              className={`common-input ${
                phoneStatus === "invalid"
                  ? "border-red-500"
                  : phoneStatus === "valid"
                  ? "border-green-500"
                  : ""
              }`}
              value={formData.phoneNumber}
              onChange={handleChange}
              required
            />
            {/* Validation icons */}
            {phoneStatus === "valid" && (
              <div className="absolute right-3 top-1/2 -translate-y-1/2 text-green-500">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
            )}

            {phoneStatus === "invalid" && (
              <div className="absolute right-3 top-1/2 -translate-y-1/2 text-red-500">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
            )}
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
              className="text-base text-glaze leading-[150%] absolute -top-3 bg-white px-[6px] left-4"
            >
              Message
            </label>
            <textarea
              id="message"
              placeholder="Enter your message"
              className="pt-4 px-4 text-molten text-base leading-[150%] outline-0 rounded-lg border border-inputBorder focus:border-primary h-24 w-full"
              value={formData.message}
              onChange={handleChange}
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
      )}
    </ModalLayout>
  );
};

export default GetEarlyAccessPopup;
