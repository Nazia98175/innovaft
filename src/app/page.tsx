'use client'

import { useState, useEffect } from 'react'
import ProjectsCarousel from '@/components/common/ProjectsCarousel'
import FAQSection from '@/components/marketing/FAQSection'
import Feedback from '@/components/marketing/Feedback'
import FindUs from '@/components/marketing/FindUs'
import GetStarted from '@/components/marketing/GetStarted'
import InterestedLearning from '@/components/marketing/InterestedLearning'
import ProjectCarousel from '@/components/marketing/ProjectCarousel'
import TechSection from '@/components/marketing/TechSection'
import WhatWeOffer from '@/components/marketing/WhatWeOffer'
import WhyChooseUs from '@/components/marketing/WhyChooseUs'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import PageLoader from '@/components/common/PageLoader'

const HomePage = () => {
  const [isLoading, setIsLoading] = useState(true)
  const [isLoaderComplete, setIsLoaderComplete] = useState(false)
  const domain = process.env.NEXT_PUBLIC_WEBSITE_URL || 'https://innovaft.com'
  const logoUrl = `${domain}/images/logo.png`

  useEffect(() => {
    // Preload critical resources
    const preloadImages = [
      '/images/left-vector.png',
      '/images/right-vector.png',
      '/images/svg/js-icon.svg',
      '/images/svg/tailwind-css.svg',
    ]

    preloadImages.forEach((src) => {
      const img = new Image()
      img.src = src
    })
  }, [])

  const handleLoaderComplete = () => {
    setIsLoaderComplete(true)
    // Immediate transition
    setIsLoading(false)
  }

  return (
    <>
      {isLoading && <PageLoader onComplete={handleLoaderComplete} />}

      <div
        style={{
          opacity: isLoading ? 0 : 1,
          visibility: isLoading ? 'hidden' : 'visible',
          transition: 'opacity 0.2s ease',
        }}
      >
        <TechSection isLoaderComplete={isLoaderComplete} />
        <ProjectsCarousel />
        <WhatWeOffer />
        <Feedback />
        <ProjectCarousel />
        <InterestedLearning />
        <FAQSection />
        <WhyChooseUs />
        <FindUs />
        <GetStarted />
        <ToastContainer />
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Organization',
            name: 'Innovaft',
            url: 'https://innovaft.com',
            logo: logoUrl,
            description:
              'Innovaft is a leading IT company in Hisar offering powerful tech solutions and hands-on training in Full Stack Development, UI/UX Design, Web Development, and more. Join our upcoming launch and start your tech journey!',
            address: {
              '@type': 'PostalAddress',
              addressLocality: 'Hisar',
              addressRegion: 'Haryana',
              addressCountry: 'India',
            },
            sameAs: [
              'https://x.com/InnovaftCo',
              'https://www.facebook.com/profile.php?id=61572956934556',
              'https://www.linkedin.com/company/innovaft',
            ],
          }),
        }}
      />
    </>
  )
}

export default HomePage
