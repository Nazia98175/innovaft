"use client";
import EnrollForm from "@/components/enroll/EnrollForm";
import Header from "@/components/enroll/Header";
import InfoCard from "@/components/enroll/InfoCard";
import "react-toastify/dist/ReactToastify.css";
import { ToastContainer } from "react-toastify";

const EnrollNow = () => (
  <>
    <Header />
    <div className="bg-white px-4 sm:px-6 lg:px-8 xl:!pl-0 flex flex-col items-center pb-14 lg:pb-16 xl:pb-[88px] font-poppins ">
      <div className="max-w-[800px] lg:max-w-[950px] xl:max-w-[1440px] w-full mx-auto">
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-2 xs:gap-10 xl:gap-12 items-end">
          <InfoCard />
          <EnrollForm />
        </div>
      </div>
    </div>
    <ToastContainer position="top-right" autoClose={3000000000000000000000} />
  </>
);

export default EnrollNow;
