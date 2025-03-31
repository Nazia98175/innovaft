import Link from "next/link";
import React from "react";
import { LogoIcon } from "./Icons";

const Logo = () => {
  return (
    <Link className="flex gap-2 items-center" href={"/"}>
      <LogoIcon className="w-full sm:max-w-[60px] max-w-[40px] lg:max-w-[70px] sm:mt-2" />
      <div>
        <p className="logo">innovaft</p>
        <span className="sm:text-sm text-xs font-alata leading-none text-black">
          Where Innovation Meets Learning
        </span>
      </div>
    </Link>
  );
};

export default Logo;
