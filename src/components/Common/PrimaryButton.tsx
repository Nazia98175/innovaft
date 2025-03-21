import React from "react";

interface PrimaryButtonProps {
  className?: string;
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  children: React.ReactNode;
  type?: "submit" | "reset" | "button";
  disabled?: boolean;
}

const PrimaryButton: React.FC<PrimaryButtonProps> = ({
  className = "",
  children,
  onClick,
  type = "button",
  disabled = false,
}) => {
  return (
    <button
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
};

// Named export for selective importing
export { PrimaryButton };

// Default export for traditional importing
export default PrimaryButton;
