import React from "react";

type PrimaryButtonProps = {
  className?: string;
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  children: React.ReactNode;
};

const PrimaryButton: React.FC<PrimaryButtonProps> = ({
  className = "",
  onClick,
  children,
}) => {
  return (
    <button onClick={onClick} className={`primary-button ${className}`}>
      {children}
    </button>
  );
};

export default PrimaryButton;
