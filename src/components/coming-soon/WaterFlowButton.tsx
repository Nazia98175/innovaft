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
      className={`water-flow-button group bg-primary hover:bg-transparent rounded-[8px] ${
        isSubmitting ? "submitting" : ""
      } ${className}`}
      disabled={disabled || isSubmitting}
    >
      {/* Button text */}
      <span className="button-text text-white group-hover:text-primary font-inter font-bold lg:py-3 py-2 text-lg flex justify-center items-center duration-300 ease-in-out transition-all">
        {isSubmitting ? "Submitting..." : children}
      </span>
    </button>
  );
};

export default WaterFlowButton;
