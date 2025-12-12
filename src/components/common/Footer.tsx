"use client";

import React from "react";
import { usePathname } from "next/navigation";
import RainEffect from "./RainEffect";
import { AllFooterLinks } from "./AllFooterLinks";

const Footer = () => {
  const pathname = usePathname();
  const isLearnPage = pathname === "/learn";

  return (
    <footer className="bg-[url('/images/png/footer-bg.png')] h-[650px] overflow-hidden relative pt-10 xs:pt-20">
      <RainEffect lineCount={44} beamColorClass="cyan-400" />
      <AllFooterLinks />
    </footer>
  );
};

export default Footer;
