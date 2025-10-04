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
import { HeadingIcon } from '@/components/common/AppIcons'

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

const BestCodingInstituteHero = () => {
  return (
    <section className="relative overflow-visible px-4 sm:px-6 lg:px-8 pt-20 pb-10">
      <div className="max-w-[1138px] w-full mx-auto relative">
        <Image
          className="absolute left-[5%] -top-18 md:left-[0%] md:top-20 w-[30px] md:w-[85.35px] h-[30px] md:h-[85.35px]"
          src="/images/svg/hero-css.svg"
          alt="Learn CSS at best coding institute Hisar"
          width={85.35}
          height={85.35}
        />

        <Image
          className="absolute z-11 right-[5%] -top-18 md:right-[5%] md:top-40 w-[30px] md:w-[78px] h-[30px] md:h-[78px]"
          src="/images/svg/hero-figma.svg"
          alt="UI/UX Design course Hisar"
          width={78}
          height={78}
        />

        <Image
          className="absolute right-[40%] -top-14 md:right-[20%] md:-top-16 w-[30px] md:w-[78px] h-[30px] md:h-[78px]"
          src="/images/svg/hero-js.svg"
          alt="JavaScript training Hisar"
          width={78}
          height={78}
        />
      </div>

      <div className="max-w-[900px] mx-auto text-center z-10 relative">
        {/* Trust Badge */}
        <div className="inline-flex items-center gap-2 bg-white rounded-full px-4 py-2 shadow-md mb-4">
          <span className="text-yellow-500 text-xl">⭐⭐⭐⭐⭐</span>
          <span className="text-sm font-medium text-gray-700">
            Rated #1 Coding Institute in Hisar
          </span>
        </div>

        <p className="text-primary text-sm md:text-lg font-semibold mb-3">
          Best Coding Institute in Hisar
        </p>

        <div className="inline-block relative">
          <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[110%] text-mattBlack relative">
            Hisar's{' '}
            <span className="bg-gradient-to-t from-darkprimary to-primary bg-clip-text text-transparent">
              #1 Rated
            </span>
            <br />
            <span className="text-[#151515]">Coding Institute</span>
            <span className="absolute left-4 sm:left-8 -top-5 sm:-top-6 text-primary">
              <HeadingIcon />
            </span>
          </h1>
        </div>

        {/* Location Badge */}
        <div className="inline-flex items-center gap-2 mt-4 px-4 py-2 bg-blue-50 rounded-full">
          <svg
            className="w-5 h-5 text-primary"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path
              fillRule="evenodd"
              d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
              clipRule="evenodd"
            />
          </svg>
          <span className="text-sm font-medium">
            Located in Red Square Market, Railway Road, Hisar
          </span>
        </div>

        <div className="mt-6 space-y-4 max-w-3xl mx-auto">
          <p className="text-base md:text-lg text-gray-700 leading-relaxed">
            <strong>Join 500+ students</strong> who chose Innovaft as their
            coding institute in Hisar. Get trained by{' '}
            <strong>15+ industry experts</strong> through{' '}
            <strong>hands-on projects</strong> and real-world applications.
          </p>

          {/* Key Highlights */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
            {[
              { label: '100%', sub: 'Job Support' },
              { label: '20+', sub: 'Live Projects' },
              { label: '6 Months', sub: 'Job-Ready' },
              { label: '15+', sub: 'Expert Mentors' },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-white rounded-lg p-4 shadow-md border border-primary/10"
              >
                <p className="text-2xl font-bold text-primary">{item.label}</p>
                <p className="text-sm text-gray-600">{item.sub}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link href="/book-a-free-demo">
            <CommonButton text="Book Free Demo Class" className="text-lg" />
          </Link>
          <a
            href="tel:+919114244000"
            className="inline-flex items-center gap-2 px-6 py-3 border-2 border-primary text-primary rounded-full font-semibold hover:bg-primary hover:text-white transition"
          >
            📞 Call: +91 91142 44000
          </a>
        </div>

        {/* Trust Indicators */}
        <div className="mt-8 flex flex-wrap justify-center items-center gap-6 text-sm text-gray-600">
          <span className="flex items-center gap-2">
            ✅ Govt. Registered Institute
          </span>
          <span className="flex items-center gap-2">
            ✅ 100% Practical Training
          </span>
          <span className="flex items-center gap-2">
            ✅ Industry Recognized Certificates
          </span>
        </div>
      </div>
    </section>
  )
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
  return (
    <>
      <LocalBusinessSchema />
      <div className="bg-[#F2F4FF]">
        <BestCodingInstituteHero />
        <StatsSection />
      </div>

      {/* Why We're The Best Section */}
      <section className="py-12 md:py-20 bg-white relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-darkprimary rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-[1140px] mx-auto px-4 relative z-10">
          <div className="text-center mb-8 md:mb-16">
            <div className="inline-block p-[1px] rounded-xl bg-gradient-to-r from-[#181819] to-primary/90 mb-4">
              <span className="block px-4 py-2 text-sm md:text-base font-medium bg-white rounded-xl text-mattBlack">
                Why Choose Us
              </span>
            </div>
            <h2 className="heading-title text-mattBlack mb-4">
              Why Innovaft is the{' '}
              <span className="gradient-text">Best Coding Institute</span> in
              Hisar?
            </h2>
            <p className="text-[#4F4F4F] max-w-2xl mx-auto text-sm md:text-base">
              We don't just teach coding — we transform students into job-ready
              professionals through practical, industry-aligned training that
              delivers real results.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {[
              {
                title: 'Expert Instructors',
                desc:
                  '15+ industry professionals with 5-10 years of real-world development experience',
                gradient: 'from-blue-500/10 to-purple-500/10',
                iconBg: 'bg-gradient-to-br from-blue-500 to-purple-500',
                icon: (
                  <svg
                    className="w-6 h-6 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
                    />
                  </svg>
                ),
              },
              {
                title: 'Hands-On Learning',
                desc:
                  '20+ live projects covering real-world scenarios and industry challenges',
                gradient: 'from-green-500/10 to-teal-500/10',
                iconBg: 'bg-gradient-to-br from-green-500 to-teal-500',
                icon: (
                  <svg
                    className="w-6 h-6 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
                    />
                  </svg>
                ),
              },
              {
                title: '100% Job Support',
                desc:
                  'Resume building, interview prep, and direct company connections for placement',
                gradient: 'from-orange-500/10 to-red-500/10',
                iconBg: 'bg-gradient-to-br from-orange-500 to-red-500',
                icon: (
                  <svg
                    className="w-6 h-6 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                ),
              },
              {
                title: 'Small Batch Size',
                desc:
                  'Maximum 15 students per batch ensuring personalized attention and guidance',
                gradient: 'from-pink-500/10 to-rose-500/10',
                iconBg: 'bg-gradient-to-br from-pink-500 to-rose-500',
                icon: (
                  <svg
                    className="w-6 h-6 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                    />
                  </svg>
                ),
              },
              {
                title: 'Latest Curriculum',
                desc:
                  'Updated course content matching 2025 industry requirements and tech trends',
                gradient: 'from-indigo-500/10 to-blue-500/10',
                iconBg: 'bg-gradient-to-br from-indigo-500 to-blue-500',
                icon: (
                  <svg
                    className="w-6 h-6 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                    />
                  </svg>
                ),
              },
              {
                title: 'Flexible Timings',
                desc:
                  'Weekend and weekday batches designed for students and working professionals',
                gradient: 'from-cyan-500/10 to-blue-500/10',
                iconBg: 'bg-gradient-to-br from-cyan-500 to-blue-500',
                icon: (
                  <svg
                    className="w-6 h-6 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                ),
              },
            ].map((item, i) => (
              <div
                key={i}
                className={`group relative bg-gradient-to-br ${item.gradient} backdrop-blur-sm p-6 rounded-2xl border border-primary/10 hover:border-primary/30 transition-all duration-300 hover:shadow-xl hover:-translate-y-1`}
              >
                <div
                  className={`${item.iconBg} w-12 h-12 rounded-xl flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}
                >
                  {item.icon}
                </div>
                <h3 className="text-lg md:text-xl font-semibold mb-2 text-mattBlack">
                  {item.title}
                </h3>
                <p className="text-[#4F4F4F] text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Bottom CTA */}
          <div className="text-center mt-12">
            <p className="text-mattBlack font-medium mb-4">
              Join 500+ students who chose Hisar's best coding institute
            </p>
            <Link href="/book-a-free-demo">
              <CommonButton text="Start Your Journey Today" />
            </Link>
          </div>
        </div>
      </section>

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
