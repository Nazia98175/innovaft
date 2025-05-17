import React from 'react'
import NavbarPage from "@/components/Common/Navbar"
import TechSection from "@/components/ui/TechSection"
import TechCard from "@/components/Common/TechCard"
import WhatWeOffer from "@/components/ui/WhatWeOffer"

const page = () => {
    return (
        <div>
            <NavbarPage />
            <TechSection />
            <TechCard />
            <WhatWeOffer />
        </div>
    )
}

export default page
