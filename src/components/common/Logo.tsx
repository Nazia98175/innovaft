import Link from "next/link";
import React from "react";
import { LogoIcon } from "./Icons";

const Logo = () => {
  return (
    <Link className="flex gap-2 items-center mt-2" href={"/"}>
      <LogoIcon />
    </Link>
  );
};

export default Logo;
