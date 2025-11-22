import OurCourses from '@/components/enroll/OurCourses'
import OurSkills from '@/components/enroll/OurSkills'
import StatsSection from '@/components/enroll/StatsSection'
import TestimonialsLists from '@/components/enroll/TestimonialsLists'
import WhyInnovaft from '@/components/enroll/WhyInnovaft'
import FAQSection from '@/components/marketing/FAQSection'
import FindUsSection from '@/components/marketing/FindUs'
import GetStarted from '@/components/marketing/GetStarted'
import { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import CommonButton from '@/components/common/CommonButton'
import BestCodingInstituteHero from '@/components/learn/BestCodingInstituteHero'
import WhyWeBest from '@/components/learn/WhyWeBest'

export const metadata: Metadata = {
  metadataBase: new URL('https://innovaft.com'),

  title: 'Best Coding Institute in Hisar | Top IT Training Center - Innovaft',

  description:
    'Looking for the best coding institute in Hisar? Innovaft offers industry-leading Full Stack Development, Frontend, Backend & UI/UX courses. 100% job placement support, expert mentors, live projects. Rated #1 coding institute in Hisar.',

  keywords:
    'best coding institute in hisar, top coding institute hisar, coding classes hisar, programming institute hisar, IT training center hisar, best computer institute hisar, coding bootcamp hisar, software training hisar, web development institute hisar, best IT institute hisar, coding academy hisar, learn programming hisar, full stack course hisar, computer coaching hisar, tech training hisar',

  icons: {
    icon: '/images/favicon.ico',
  },

  openGraph: {
    title: 'Best Coding Institute in Hisar | #1 IT Training Center - Innovaft',
    description:
      "Hisar's #1 rated coding institute. Learn Full Stack, Frontend, Backend & UI/UX from industry experts. 100% placement support. 500+ students trained. Join the best!",
    url: 'https://innovaft.com/best-coding-institute-hisar',
    siteName: 'Innovaft',
    images: [
      {
        url: '/images/open-graph-innovaft.png',
        width: 1200,
        height: 630,
        alt: 'Best Coding Institute in Hisar - Innovaft',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },

  twitter: {
    card: 'summary_large_image',
    title: 'Best Coding Institute in Hisar | Innovaft',
    description:
      '#1 coding institute in Hisar. Expert-led courses, live projects, 100% placement support. Transform your career in tech.',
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
    canonical: 'https://innovaft.com/best-coding-institute-hisar',
  },

  authors: [{ name: 'Innovaft Team' }],
  category: 'Information Technology',

  other: {
    'geo.region': 'IN-HR',
    'geo.placename': 'Hisar',
    'geo.position': '29.1492;75.7217',
  },
}

// Local SEO Schema Component
const LocalBusinessSchema = () => {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'EducationalOrganization',
    name: 'Innovaft - Best Coding Institute in Hisar',
    description:
      'Top-rated coding institute in Hisar offering Full Stack Development, Frontend, Backend & UI/UX courses with 100% job placement support',
    url: 'https://innovaft.com/best-coding-institute-hisar',
    logo: 'https://innovaft.com/images/logo.png',
    image: 'https://innovaft.com/images/open-graph-innovaft.png',
    telephone: '+919114244000',
    email: 'info@innovaft.com',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '2nd Floor, SCF-2, Red Square Market, Railway Road',
      addressLocality: 'Hisar',
      addressRegion: 'Haryana',
      postalCode: '125001',
      addressCountry: 'IN',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: '29.1492',
      longitude: '75.7217',
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.99',
      reviewCount: '500',
      bestRating: '5',
      worstRating: '1',
    },
    priceRange: '₹₹',
    areaServed: {
      '@type': 'City',
      name: 'Hisar',
    },
    sameAs: [
      'https://www.instagram.com/innovaft.co/',
      'https://www.linkedin.com/company/innovaft',
      'https://www.facebook.com/profile.php?id=61572956934556',
      'https://x.com/InnovaftCo',
    ],
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}

const BestCodingInstitutePage = () => {
  const hero = {
    badge: 'Rated #1 Coding Institute in Hisar',
    topText: 'Best Coding Institute in Hisar',
    mainHeading: {
      part1: "Hisar's",
      highlight: '#1 Rated',
      part2: 'Coding Institute',
    },
    locationText: 'Located in Red Square Market, Railway Road, Hisar',
    description:
      'Join 500+ students who chose Innovaft as their coding institute in Hisar. Get trained by 15+ industry experts through hands-on projects and real-world applications.',
    stats: [
      { label: '100%', sub: 'Job Support' },
      { label: '20+', sub: 'Live Projects' },
      { label: '6 Months', sub: 'Job-Ready' },
      { label: '15+', sub: 'Expert Mentors' },
    ],
  }

  const whywebset = {
    title: 'Why Learn to Code with Innovaft?',
    description:
      'From complete beginner to job-ready developer - we make coding accessible to everyone with practical, step-by-step training.',
    bottomText: "Start your coding journey with Hisar's most trusted institute",
  }
  return (
    <>
      <LocalBusinessSchema />
      <div className="bg-[#F2F4FF]">
        <BestCodingInstituteHero data={hero} />
        <StatsSection />
      </div>
      <WhyWeBest data={whywebset} />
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

export default BestCodingInstitutePage
