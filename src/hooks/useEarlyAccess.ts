import { useState, useEffect } from "react";
import { parsePhoneNumber, isValidPhoneNumber } from "libphonenumber-js";

interface FormData {
  fullName: string;
  phoneNumber: string;
  message: string;
}

interface FormErrors {
  phoneNumber: string;
}

interface UseEarlyAccessProps {
  onSuccess?: () => void;
}

interface UseEarlyAccessReturn {
  formData: FormData;
  errors: FormErrors;
  phoneStatus: "idle" | "valid" | "invalid";
  isSubmitting: boolean;
  submitStatus: null | "success" | "error";
  handleChange: (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => void;
  handleKeyPress: (e: React.KeyboardEvent) => void;
  handleSubmit: (e: React.FormEvent) => Promise<void>;
  validateForm: () => boolean;
  resetSubmitStatus: () => void; // New function to reset the submit status
}

const useEarlyAccess = ({
  onSuccess,
}: UseEarlyAccessProps = {}): UseEarlyAccessReturn => {
  const [formData, setFormData] = useState<FormData>({
    fullName: "",
    phoneNumber: "",
    message: "",
  });

  const [errors, setErrors] = useState<FormErrors>({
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
    if (!formData.phoneNumber || formData.phoneNumber.length < 3) {
      setPhoneStatus("idle");
      return;
    }

    const timer = setTimeout(() => {
      isValidPhone(formData.phoneNumber);
    }, 400);

    return () => clearTimeout(timer);
  }, [formData.phoneNumber]);

  // Reset submit status function
  const resetSubmitStatus = () => {
    setSubmitStatus(null);
  };

  // Reset form fields
  const resetForm = () => {
    setFormData({
      fullName: "",
      phoneNumber: "",
      message: "",
    });
    setErrors({ phoneNumber: "" });
    setPhoneStatus("idle");
  };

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

  // Handle key press for Enter key submission
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      const form = e.currentTarget.closest("form");
      if (form) {
        e.preventDefault();
        form.requestSubmit();
      }
    }
  };

  const validateForm = (): boolean => {
    let isValid = true;

    // Validate phone number
    if (!isValidPhone(formData.phoneNumber)) {
      isValid = false;
    }

    if (!formData.fullName.trim()) {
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
      fullName: formData.fullName,
      phoneNumber: phoneToSend,
      message: formData.message,
    };

    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      // Send form data to the server endpoint
      const response = await fetch("/api/send-email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(dataToSend),
      });
      //  delay of 5 seconds
      await new Promise((resolve) => setTimeout(resolve, 5000));

      // response text from the server
      const responseText = await response.text();

      // Check the response was successful
      if (!response.ok) {
        throw new Error(
          `Network response was not ok (${response.status}): ${responseText}`
        );
      }
      //  data is valid or not
      try {
        JSON.parse(responseText);
      } catch (e) {
        // Log but don't fail if response isn't valid JSON
        console.log("Response is not JSON:", responseText);
      }
      setSubmitStatus("success");
      resetForm();
      if (onSuccess) {
        onSuccess();
      }
    } catch (error) {
      // Handle any errors that occurred during submission
      console.error("Submission error:", error);
      setSubmitStatus("error");
    } finally {
      // Always set isSubmitting to false when done, regardless of success/failure
      setIsSubmitting(false);
    }
  };

  return {
    formData,
    errors,
    phoneStatus,
    isSubmitting,
    submitStatus,
    handleChange,
    handleKeyPress,
    handleSubmit,
    validateForm,
    resetSubmitStatus, // Export the new reset function
  };
};

export default useEarlyAccess;
