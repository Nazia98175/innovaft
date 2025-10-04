import OurCourses from '@/components/enroll/OurCourses'
import OurSkills from '@/components/enroll/OurSkills'
import StatsSection from '@/components/enroll/StatsSection'
import TestimonialsLists from '@/components/enroll/TestimonialsLists'
import WhyInnovaft from '@/components/enroll/WhyInnovaft'
import LearnCodeHero from '@/components/learn/LearnCodeHero'
import LearningPath from '@/components/learn/LearningPath'
import WhyLearnCoding from '@/components/learn/WhyLearnCoding'
import FAQSection from '@/components/marketing/FAQSection'
import FindUsSection from '@/components/marketing/FindUs'
import GetStarted from '@/components/marketing/GetStarted'
import { Metadata } from 'next'

export const metadata: Metadata = {
  metadataBase: new URL('https://innovaft.com'),
  title: 'Learn Code in Hisar | Coding Classes for Beginners & Professionals',
  description:
    'Want to learn code in Hisar? Join Innovaft for beginner-friendly coding classes. Learn Python, JavaScript, web development, app development from scratch. Expert mentors, hands-on projects, flexible timings. Best place to learn coding in Hisar with job placement support.',
  keywords:
    'learn code hisar, learn coding hisar, coding classes hisar, learn programming hisar, coding course hisar, how to learn coding hisar, best place to learn coding hisar, coding training hisar, learn to code hisar, programming course hisar, software development course hisar',
  openGraph: {
    title: 'Learn Code in Hisar | Start Your Coding Journey Today',
    description:
      'Learn coding from scratch in Hisar. Beginner to advanced courses. Python, JavaScript, web dev. Expert mentors, live projects. Join 500+ students!',
    url: 'https://innovaft.com/learn-code-hisar',
    siteName: 'Innovaft',
    images: [
      {
        url: '/images/open-graph-innovaft.png',
        width: 1200,
        height: 630,
        alt: 'Learn Code in Hisar - Innovaft',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Learn Code in Hisar | Beginner to Advanced',
    description:
      'Start coding from scratch. Python, JavaScript, web development. Expert training in Hisar.',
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
    canonical: 'https://innovaft.com/learn-code-hisar',
  },
  authors: [{ name: 'Innovaft Team' }],
  category: 'Information Technology',
  other: {
    'geo.region': 'IN-HR',
    'geo.placename': 'Hisar',
    'geo.position': '29.1492;75.7217',
  },
}

const LocalBusinessSchema = () => {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'EducationalOrganization',
    name: 'Innovaft - Learn Code in Hisar',
    description:
      'Learn coding from scratch in Hisar with beginner-friendly courses in Python, JavaScript, and web development',
    url: 'https://innovaft.com/learn-code-hisar',
    logo: 'https://innovaft.com/images/logo.png',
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
    },
    areaServed: {
      '@type': 'City',
      name: 'Hisar',
    },
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}

export default function LearnCodeHisarPage() {
  return (
    <>
      <LocalBusinessSchema />
      <div className="bg-[#F2F4FF]">
        <LearnCodeHero />
        <StatsSection />
      </div>
      <LearningPath />
      <WhyLearnCoding />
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
