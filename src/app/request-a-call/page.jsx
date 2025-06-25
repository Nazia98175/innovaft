import Navbar from "../../components/common/Navbar";
import Footer from "../../components/common/Navbar";
import GetStarted from "@/components/marketing/GetStarted";
import ProjectQuoteForm from "@/components/common/ProjectQuoteForm";

function RequestACallPage() {
  return (
    <>
      <Navbar />
      <ProjectQuoteForm />
      <GetStarted />
      <Footer />
    </>
  );
}

export default RequestACallPage;
