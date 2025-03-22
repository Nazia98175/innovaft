import React, { forwardRef } from "react";

interface PrimaryButtonProps {
  className?: string;
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  children: React.ReactNode;
  type?: "submit" | "reset" | "button";
  disabled?: boolean;
}

// Using forwardRef to properly handle the ref
const PrimaryButton = forwardRef<HTMLButtonElement, PrimaryButtonProps>(
  (
    { className = "", children, onClick, type = "button", disabled = false },
    ref
  ) => {
    return (
      <button
        ref={ref}
        onClick={onClick}
        type={type}
        disabled={disabled}
        className={`primary-button ${
          disabled ? "opacity-70 cursor-not-allowed" : ""
        } ${className}`}
      >
        {children}
      </button>
    );
  }
);

// Add display name for debugging
PrimaryButton.displayName = "PrimaryButton";

// Default export
export default PrimaryButton;

// Named export
export { PrimaryButton };
