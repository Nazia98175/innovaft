"use client";
import { LogoIcon } from "@/components/Common/Icons";
import Logo from "@/components/Common/Logo";
import PrimaryButton from "@/components/Common/PrimaryButton";
import SecondaryButton from "@/components/Common/SecondaryButton";
import Link from "next/link";
import React from "react";

const ComminSoonPage = () => {
  const handleClick = () => {
    alert("Button clicked!");
  };
  return (
    <section className="h-dvh text-center w-full">
      <div className="grid h-full w-full max-w-[1035px] mx-auto place-items-center place-content-center px-4">
        <Logo />
        <h1 className="mb-[15px] mt-[26px] page-heading">
          We are launching soon in Hisar!
        </h1>
        <h2 className="page-subheading">
          A short paragraph introducing InnovaFT and its vision as an innovative
          IT company.
        </h2>
        <div className="flex gap-5 items-center mt-10">
          <SecondaryButton onClick={handleClick}>Join Our Team</SecondaryButton>
          <PrimaryButton onClick={handleClick}>Get Early Access </PrimaryButton>
        </div>
      </div>
    </section>
  );
};

export default ComminSoonPage;
