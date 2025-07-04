// app/request-a-call/page.tsx
import { Suspense } from "react";
import GetStarted from "@/components/marketing/GetStarted";
import RequestaCallForm from "@/components/request-a-call/RequestaCallForm";

// Loading component
function RequestCallFormLoading() {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-4 py-12">
      <div className="max-w-xl w-full lg:max-w-2xl">
        <h2 className="text-2xl md:text-[34px] font-bold text-center text-black mb-2">
          Get a project quote
        </h2>
        <p className="text-center text-[#6F6C90] mt-3 text-base md:text-lg">
          Please fill the form below to receive a quote for your project.
          <br className="hidden md:block" />
          Feel free to add as much detail as needed.
        </p>

        <div
          style={{ boxShadow: "0px 5px 16px 0px rgba(8, 15, 52, 0.06)" }}
          className="bg-white rounded-[34px] p-6 md:p-10 mt-10 h-[400px] flex items-center justify-center"
        >
          <div className="text-center">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-[#3A5AFF]"></div>
            <p className="mt-4 text-[#6F6C90]">Loading form...</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function RequestACallPage() {
  return (
    <>
      <Suspense fallback={<RequestCallFormLoading />}>
        <RequestaCallForm />
      </Suspense>
      <GetStarted />
    </>
  );
}

export default RequestACallPage;

// Optional: Add metadata for SEO
export const metadata = {
  title: "Request a Call - Get Your Project Quote | Innovaft",
  description:
    "Fill out our form to receive a custom quote for your project. Get in touch with our team for web development, UI/UX design, and more.",
  keywords:
    "request quote, project quote, web development quote, UI/UX design quote, Innovaft",
  openGraph: {
    title: "Request a Call - Innovaft",
    description: "Get a custom quote for your next project",
    url: "https://innovaft.com/request-a-call",
    siteName: "Innovaft",
    images: [
      {
        url: "https://innovaft.com/images/og-image.png",
        width: 1200,
        height: 630,
      },
    ],
    locale: "en_US",
    type: "website",
  },
};
