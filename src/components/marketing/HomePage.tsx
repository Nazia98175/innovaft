'use client'
import { useState, useEffect } from 'react'
import MarketingShowcases from '@/components/common/MarketingShowcases'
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
import { Project, MarketingProject } from '@/components/common/types'

interface HomePageProps {
  projects: Project[]
  projectsError: string | null
  marketingProjects: MarketingProject[]
  marketingProjectsError: string | null
}

const HomePage = ({
  projects,
  projectsError,
  marketingProjects,
  marketingProjectsError,
}: HomePageProps) => {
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
      '/images/svg/tailwind-css.scvg',
    ]

    preloadImages.forEach((src) => {
      const img = new Image()
      img.src = src
    })
  }, [])

  const handleLoaderComplete = () => {
    setIsLoaderComplete(true)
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

        {/* Marketing Showcases with Strapi data */}
        {marketingProjectsError ? (
          <div className="relative overflow-visible">
            <section className="py-12 md:py-16 px-4 max-w-[1184px] mx-auto z-10 font-poppins relative overflow-visible">
              <div className="flex justify-center items-center h-64">
                <p className="text-red-500">
                  Error loading marketing projects: {marketingProjectsError}
                </p>
              </div>
            </section>
          </div>
        ) : (
          <MarketingShowcases projects={marketingProjects} />
        )}

        <WhatWeOffer />
        <Feedback />

        {/* Projects Section with server-side fetched data */}
        {projectsError ? (
          <div className="relative overflow-visible">
            <section className="py-12 md:py-16 px-4 max-w-[1184px] mx-auto z-10 font-poppins relative overflow-visible">
              <div className="flex justify-center items-center h-64">
                <p className="text-red-500">
                  Error loading projects: {projectsError}
                </p>
              </div>
            </section>
          </div>
        ) : (
          <ProjectCarousel projects={projects} />
        )}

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
