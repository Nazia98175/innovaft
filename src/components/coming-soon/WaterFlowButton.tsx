import React from "react";

interface WaterFlowButtonProps {
  type: "button" | "submit" | "reset";
  className?: string;
  disabled?: boolean;
  isSubmitting: boolean;
  children: React.ReactNode;
}

const WaterFlowButton: React.FC<WaterFlowButtonProps> = ({
  type,
  className = "",
  disabled = false,
  isSubmitting,
  children,
}) => {
  return (
    <button
      type={type}
      className={`water-flow-button ${
        isSubmitting ? "submitting" : ""
      } ${className}`}
      disabled={disabled || isSubmitting}
    >
      {/* Button text */}
      <span className="button-text">
        {isSubmitting ? "Submitting..." : children}
      </span>
    </button>
  );
};

export default WaterFlowButton;
