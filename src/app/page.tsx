// app/page.tsx
import { Suspense } from 'react'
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
import { getFeaturedProjects } from '@/lib/api'
import ClientSideHomepage from '@/components/marketing/ClientSideHomepage'

// Loading component for Suspense
const ProjectCarouselLoading = () => (
  <div className="relative overflow-visible">
    <section className="py-12 md:py-16 px-4 max-w-[1184px] mx-auto z-10 font-poppins relative overflow-visible">
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    </section>
  </div>
)

const HomePage = async () => {
  const domain = process.env.NEXT_PUBLIC_WEBSITE_URL || 'https://innovaft.com'
  const logoUrl = `${domain}/images/logo.png`

  // Fetch projects on server-side
  const featuredProjects = await getFeaturedProjects()

  return (
    <>
      <ClientSideHomepage />

      <div className="min-h-screen">
        <TechSection />
        <ProjectsCarousel />
        <WhatWeOffer />
        <Feedback />

        {/* Server-side rendered ProjectCarousel */}
        <Suspense fallback={<ProjectCarouselLoading />}>
          <ProjectCarousel projects={featuredProjects} />
        </Suspense>

        <InterestedLearning />
        <FAQSection />
        <WhyChooseUs />
        <FindUs />
        <GetStarted />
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
