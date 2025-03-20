import Link from "next/link";
import React from "react";
import { LogoIcon } from "./Icons";

const Logo = () => {
  return (
    <Link className="flex gap-2 items-center" href={"/"}>
      <LogoIcon />
      <span className="logo">innovaft</span>
    </Link>
  );
};

export default Logo;
