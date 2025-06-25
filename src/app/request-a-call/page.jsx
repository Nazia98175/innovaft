import Navbar from '../../components/common/Navbar'
import Footer from '../../components/common/Navbar'
import GetStarted from '@/components/marketing/GetStarted'
import ProjectQuoteForm from "@/components/common/ProjectQuoteForm"


function page() {
    return (
        <div>
            <Navbar />
            <ProjectQuoteForm />
            <GetStarted />
            <Footer />
        </div>
    )
}

export default page