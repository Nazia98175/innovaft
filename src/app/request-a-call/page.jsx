
import Footer from '@/components/Common/Footer'
import Navbar from '@/components/common/Navbar'
import GetStarted from '@/components/marketing/GetStarted'
import ProjectQuoteForm from "@/components/Common/ProjectQuoteForm"
import React from 'react'

function page() {
    return (
        <div>
            <Navbar />
            <ProjectQuoteForm/>
            <GetStarted />
            <Footer />
        </div>
    )
}

export default page