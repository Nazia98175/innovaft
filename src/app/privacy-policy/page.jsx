import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";
import PrivacyPolicy from "@/components/legal/PrivacyPolicy";

const page = () => {
  return (
    <>
      <Navbar />
      <PrivacyPolicy />
      <Footer />
    </>
  );
};

export default page;
