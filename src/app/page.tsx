// app/page.tsx - Simplified Client-Side Approach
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
import { Project } from '@/components/common/types'

const HomePage = () => {
  const [isLoading, setIsLoading] = useState(true)
  const [isLoaderComplete, setIsLoaderComplete] = useState(false)
  const [projects, setProjects] = useState<Project[]>([])
  const [projectsLoading, setProjectsLoading] = useState(true)
  const [projectsError, setProjectsError] = useState<string | null>(null)

  const domain = process.env.NEXT_PUBLIC_WEBSITE_URL || 'https://innovaft.com'
  const logoUrl = `${domain}/images/logo.png`

  // Fetch projects
  useEffect(() => {
    const fetchProjects = async () => {
      try {
        setProjectsLoading(true)
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_STRAPI_URL}/api/projects?filters[isFeatured][$eq]=true&sort=sortOrder&populate=image`,
        )

        if (!response.ok) {
          throw new Error(`Failed to fetch projects: ${response.status}`)
        }

        const data = await response.json()
        setProjects(data.data || [])
      } catch (err) {
        console.error('Error fetching projects:', err)
        setProjectsError(
          err instanceof Error ? err.message : 'Failed to load projects',
        )
      } finally {
        setProjectsLoading(false)
      }
    }

    fetchProjects()
  }, [])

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

        {/* Projects Section with proper loading/error states */}
        {projectsLoading ? (
          <div className="relative overflow-visible">
            <section className="py-12 md:py-16 px-4 max-w-[1184px] mx-auto z-10 font-poppins relative overflow-visible">
              <div className="flex justify-center items-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
              </div>
            </section>
          </div>
        ) : projectsError ? (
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
