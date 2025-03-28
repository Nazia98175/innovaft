import React, { ChangeEvent, KeyboardEvent } from "react";

interface CommonInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  value: string;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
  onKeyPress?: (e: KeyboardEvent<HTMLInputElement>) => void;
  label: string; // Added label prop
}

const CommonInput: React.FC<CommonInputProps> = ({
  type = "text",
  id,
  placeholder,
  className = "",
  value,
  onChange,
  onKeyPress,
  label, // Destructure the label prop
  ...props
}) => {
  return (
    <>
      <label
        className="md:text-base text-sm text-glaze leading-[150%] absolute font-alata -top-3 z-50 bg-white rounded-full px-[6px] left-4"
        htmlFor={id} // Fixed to use the id prop instead of hardcoded "phoneNumber"
      >
        {label}
      </label>
      <input
        type={type}
        id={id}
        placeholder={placeholder}
        className={`common-input ${className}`}
        value={value}
        onChange={onChange}
        onKeyPress={onKeyPress}
        {...props}
      />
    </>
  );
};

export default CommonInput;
