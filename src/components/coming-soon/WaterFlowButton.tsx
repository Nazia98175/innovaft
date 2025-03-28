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
      className={`water-flow-button group border-2 bg-primary hover:bg-transparent rounded-[8px] relative overflow-hidden duration-300 transition-all ease-in-out  ${
        isSubmitting
          ? "submitting border-transparent pointer-events-none left-0 top-0    "
          : "border-primary cursor-pointer"
      } ${className}`}
      disabled={disabled || isSubmitting}
    >
      {/* Button text */}
      <span className="button-text text-white group-hover:text-primary font-inter font-bold h-[56px] lg:h-12  text-lg flex justify-center items-center duration-300 ease-in-out transition-all z-20 relative">
        {children}
      </span>
    </button>
  );
};

export default WaterFlowButton;
