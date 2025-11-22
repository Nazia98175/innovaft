// app/[slug]/page.tsx
import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getSeoPageBySlug, getAllSeoPageSlugs } from '@/lib/strapi'
import BestCodingInstituteHero from '@/components/learn/BestCodingInstituteHero'
import WhyWeBest from '@/components/learn/WhyWeBest'
import StatsSection from '@/components/enroll/StatsSection'
import OurCourses from '@/components/enroll/OurCourses'
import WhyInnovaft from '@/components/enroll/WhyInnovaft'
import TestimonialsLists from '@/components/enroll/TestimonialsLists'
import OurSkills from '@/components/enroll/OurSkills'
import FAQSection from '@/components/marketing/FAQSection'
import FindUsSection from '@/components/marketing/FindUs'
import GetStarted from '@/components/marketing/GetStarted'

// ✅ FIXED: Type for params in Next.js 15
type PageProps = {
  params: Promise<{ slug: string }> // ✅ Changed to Promise
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}

// Generate static params for all SEO pages
export async function generateStaticParams() {
  const slugs = await getAllSeoPageSlugs()

  return slugs.map((slug) => ({
    slug: slug,
  }))
}

// ✅ FIXED: Await params before using
export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params // ✅ Await params first!

  const data = await getSeoPageBySlug(slug)

  if (!data) {
    return {
      title: 'Page Not Found',
    }
  }

  return {
    metadataBase: new URL('https://innovaft.com'),
    title: data.seo.title,
    description: data.seo.description,
    keywords: data.seo.keywords,
    icons: {
      icon: '/images/favicon.ico',
    },
    openGraph: {
      title: data.seo.ogTitle,
      description: data.seo.ogDescription,
      url: `https://innovaft.com/${slug}`,
      siteName: 'Innovaft',
      images: [
        {
          url: data.seo.ogImage,
          width: 1200,
          height: 630,
          alt: data.seo.ogImageAlt,
        },
      ],
      locale: 'en_US',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: data.seo.twitterTitle,
      description: data.seo.twitterDescription,
      images: [data.seo.ogImage],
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
      canonical: `https://innovaft.com/${slug}`,
    },
    authors: [{ name: 'Innovaft Team' }],
    category: 'Information Technology',
    other: {
      'geo.region': 'IN-HR',
      'geo.placename': 'Hisar',
      'geo.position': '29.1492;75.7217',
    },
  }
}

// Local Business Schema Component
const LocalBusinessSchema = ({ data }: { data: any }) => {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'EducationalOrganization',
    name: data.schema.name,
    description: data.schema.description,
    url: data.schema.url,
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

// ✅ FIXED: Await params before using
export default async function DynamicSeoPage({ params }: PageProps) {
  const { slug } = await params // ✅ Await params first!

  // Fetch data from Strapi
  const data = await getSeoPageBySlug(slug)

  console.log(data, 'data')

  // If no data found, show 404
  if (!data) {
    notFound()
  }

  return (
    <>
      <LocalBusinessSchema data={data} />
      <div className="bg-[#F2F4FF]">
        <BestCodingInstituteHero data={data.hero} />
        <StatsSection />
      </div>
      <WhyWeBest data={data.whyWeBest} />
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
