import React from "react";

type SecondaryButtonProps = {
  className?: string;
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  children: React.ReactNode;
};

const SecondaryButton: React.FC<SecondaryButtonProps> = ({
  className = "",
  onClick,
  children,
}) => {
  return (
    <button onClick={onClick} className={`secondary-button ${className}`}>
      {children}
    </button>
  );
};

export default SecondaryButton;
