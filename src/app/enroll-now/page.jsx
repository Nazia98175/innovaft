"use client";
import EnrollForm from "@/components/enroll/EnrollForm";
import Header from "@/components/enroll/Header";
import InfoCard from "@/components/enroll/InfoCard";
import React from "react";

const EnrollNow = () => (
  <>
    <Header />
    <div className="min-h-screen bg-white flex flex-col items-center py-10 mb-40 pr-0 md:pr-4">
      <div className="w-full grid grid-cols-1 xl:grid-cols-2 gap-[20px] xl:gap-[100px]">
        <InfoCard />
        <div className="p-2 md:p-0">
          <EnrollForm />
        </div>
      </div>
    </div>
  </>
);

export default EnrollNow;
