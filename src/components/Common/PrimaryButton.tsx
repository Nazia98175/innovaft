import React from "react";

interface PrimaryButtonProps {
  className?: string;
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  children: React.ReactNode;
  type: "submit" | "reset" | "button";
}

const PrimaryButton: React.FC<PrimaryButtonProps> = ({
  className = "",
  children,
  onClick,
  type = "button", // Added default value for type
}) => {
  return (
    <button
      onClick={onClick}
      type={type}
      className={`primary-button ${className}`}
    >
      {children}
    </button>
  );
};

// Named export for selective importing
export { PrimaryButton };

// Default export for traditional importing
export default PrimaryButton;
