"use client";
import EnrollForm from "@/components/enroll/EnrollForm";
import Header from "@/components/enroll/Header";
import InfoCard from "@/components/enroll/InfoCard";
import Image from "next/image";
import React from "react";
import enrollbg from "../../../public/images/svg/enroll-now-bg.svg";

const EnrollNow = () => (
  <>
    <Header />
    <div className="min-h-screen bg-white flex flex-col items-center py-10 mb-10 pr-4 md:pr-2 xl:pr-0 font-poppins ">
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-[40px] xl:gap-[50px] max-w-[1440px] w-full items-end">
        <InfoCard />

        <div className="pl-4 md:pl-4  p-0 md:p-2 xl:p-0 relative">
          <Image
            src={enrollbg}
            alt=""
            className="z-0 absolute right-0 xl:right-0 2xl:right-10 -bottom-9"
          />
          <EnrollForm />
        </div>
      </div>
    </div>
  </>
);

export default EnrollNow;
