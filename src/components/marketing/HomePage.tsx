'use client'
import MarketingShowcases from '@/components/common/MarketingShowcases'
import PageLoader from '@/components/common/PageLoader'
import { MarketingProject, Project } from '@/components/common/types'
import Feedback from '@/components/marketing/Feedback'
import ProjectCarousel from '@/components/marketing/ProjectCarousel'
import TechSection from '@/components/marketing/TechSection'
import WhatWeOffer from '@/components/marketing/WhatWeOffer'
import { useEffect, useState } from 'react'
import dynamic from 'next/dynamic'
const WhyChooseUs = dynamic(() => import('@/components/marketing/WhyChooseUs'))
const FindUs = dynamic(() => import('@/components/marketing/FindUs'))
const GetStarted = dynamic(() => import('@/components/marketing/WhyChooseUs'))
const InterestedLearning = dynamic(() =>
  import('@/components/marketing/InterestedLearning'),
)
const FAQSection = dynamic(() => import('@/components/marketing/FAQSection'))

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
          transition: 'opacity 0.1s ease',
        }}
      >
        <TechSection isLoaderComplete={isLoaderComplete} />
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
      </div>
    </>
  )
}

export default HomePage
