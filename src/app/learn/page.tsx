import OurCourses from '@/components/enroll/OurCourses'
import Hero from '@/components/enroll/Hero'
import OurSkills from '@/components/enroll/OurSkills'
import StatsSection from '@/components/enroll/StatsSection'
import TestimonialsLists from '@/components/enroll/TestimonialsLists'
import WhyInnovaft from '@/components/enroll/WhyInnovaft'
import FAQSection from '@/components/marketing/FAQSection'
import FindUsSection from '@/components/marketing/FindUs'
import GetStarted from '@/components/marketing/GetStarted'
import { Metadata } from 'next'

export const metadata: Metadata = {
  metadataBase: new URL('https://innovaft.com'),

  title:
    'Build Your Future in Tech | Best Coding Institute in Hisar - Innovaft',

  description:
    "Join Hisar's best coding institute offering 6-month job-ready programs in Full Stack Development, Frontend, Backend, and UI/UX Design. Learn from industry experts with 10+ live projects.",

  keywords:
    'build your future in tech, best coding institute hisar, learn coding hisar, full stack development hisar, frontend backend course hisar, UI UX design hisar, coding classes hisar, programming training hisar, web development course hisar, computer classes near me hisar, IT training hisar, job ready coding course, 6 month coding program hisar, live project training hisar',

  icons: {
    icon: '/images/favicon.ico',
  },

  openGraph: {
    title: 'Build Your Future in Tech | Best Coding Institute in Hisar',
    description:
      "Join Hisar's best coding institute. 6-month programs in Full Stack, Frontend, Backend & UI/UX. 500+ students placed. 10+ live projects. Industry expert mentors.",
    url: 'https://innovaft.com/learn',
    siteName: 'Innovaft',
    images: [
      {
        url: '/images/open-graph-innovaft.png',
        width: 1200,
        height: 630,
        alt: 'Build Your Future in Tech - Innovaft Coding Institute Hisar',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },

  twitter: {
    card: 'summary_large_image',
    title: 'Build Your Future in Tech | Best Coding Institute Hisar',
    description:
      'Learn Full Stack, Frontend, Backend & UI/UX in 6 months. 10+ live projects, expert mentors, job placement support in Hisar.',
    images: ['/images/open-graph-innovaft.png'],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },

  alternates: {
    canonical: 'https://innovaft.com/learn',
  },

  authors: [{ name: 'Innovaft Team' }],
  category: 'Information Technology',

  other: {
    'geo.region': 'IN-HR',
    'geo.placename': 'Hisar',
  },
}

const LearnPage = () => {
  return (
    <>
      <div className="bg-[#F2F4FF]">
        <Hero />
        <StatsSection />
      </div>
      <OurCourses />
      <WhyInnovaft />
      <TestimonialsLists />
      <OurSkills />
      <FAQSection />
      <FindUsSection />
      <GetStarted />
    </>
  )
}

export default LearnPage
