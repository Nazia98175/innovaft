"use client";
import EnrollForm from "@/components/enroll/EnrollForm";
import Header from "@/components/enroll/Header";
import InfoCard from "@/components/enroll/InfoCard";

const EnrollNow = () => (
  <>
    <Header />
    <div className="bg-white flex flex-col items-center py-10 mb-10 pr-4 md:pr-2 xl:pr-0 font-poppins ">
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-[40px] xl:gap-[50px] max-w-[1440px] w-full items-center">
        <InfoCard />
        <EnrollForm />
      </div>
    </div>
  </>
);

export default EnrollNow;
