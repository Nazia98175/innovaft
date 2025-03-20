import Link from "next/link";
import React from "react";
import { LogoIcon } from "./Icons";

const Logo = () => {
  return (
    <Link className="flex gap-2 items-center" href={"/"}>
      <LogoIcon className="w-full lg:max-w-[60px] max-w-[37px] xl:max-w-[76px]" />
      <span className="logo">innovaft</span>
    </Link>
  );
};

export default Logo;
