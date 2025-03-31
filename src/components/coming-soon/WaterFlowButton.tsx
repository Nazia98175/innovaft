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
      className={`water-flow-button group border-2 bg-primary hover:bg-transparent rounded-[8px] relative overflow-hidden ${
        isSubmitting
          ? "submitting border-transparent pointer-events-none"
          : "border-primary cursor-pointer"
      } ${className}`}
      disabled={disabled || isSubmitting}
    >
      {/* Fill animation element - only rendered when submitting */}
      {isSubmitting && <div className="fill-animation"></div>}

      {/* Button text */}
      <div className="button-text text-white group-hover:text-primary font-inter font-bold h-[50px] lg:h-14 text-lg flex justify-center items-center">
        {children}
      </div>
    </button>
  );
};

export default WaterFlowButton;
