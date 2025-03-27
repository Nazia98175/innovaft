import ComingSoon from '@/components/coming-soon/ComingSoon'

// Enhanced metadata for better SEO
export const metadata = {
  title:
    'InnovaFT - Modern IT Company Launching Soon in Hisar | Full Stack & UI/UX Training',
  description:
    'InnovaFT is a modern IT company launching soon in Hisar! We offer smart tech solutions and train future professionals in Full Stack Development and UI/UX Design. Want to join the digital future? Register your interest today!',
  keywords:
    'IT company, Hisar, tech solutions, Full Stack Development, UI/UX Design, tech training, professional development, digital future, IT services, web development, InnovaFT launch',
  openGraph: {
    title:
      'InnovaFT - Modern IT Company Launching Soon in Hisar | Full Stack & UI/UX Training',
    description:
      'InnovaFT is a modern IT company launching soon in Hisar! Join us for smart tech solutions and professional training in Full Stack Development and UI/UX Design.',
    url: 'https://innovaft.com',
    siteName: 'InnovaFT',
    images: [
      {
        url: '/images/innovaft-og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'InnovaFT Coming Soon',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'InnovaFT - IT Solutions & Training in Hisar',
    description:
      'Modern IT company offering tech solutions and professional training in Full Stack Development and UI/UX Design',
    images: ['/images/innovaft-twitter-image.jpg'],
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
  canonical: 'https://innovaft.com',
  alternates: {
    canonical: 'https://innovaft.com',
  },
  verification: {
    google: 'your-google-verification-code',
  },
  authors: [{ name: 'InnovaFT Team' }],
  category: 'Information Technology',
  other: {
    'geo.region': 'IN-HR', // India - Haryana
    'geo.placename': 'Hisar',
  },
}

const ComingSoonPage = () => {
  return (
    <>
      <ComingSoon />

      {/* Adding structured data for rich results */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Organization',
            name: 'InnovaFT',
            url: 'https://innovaft.com',
            logo: 'https://innovaft.com/images/logo.png',
            description:
              'InnovaFT is a modern IT company launching soon in Hisar! We offer smart tech solutions and train future professionals in Full Stack Development and UI/UX Design.',
            address: {
              '@type': 'PostalAddress',
              addressLocality: 'Hisar',
              addressRegion: 'Haryana',
              addressCountry: 'India',
            },
            sameAs: [
              'https://twitter.com/innovaft',
              'https://www.facebook.com/innovaft',
              'https://www.linkedin.com/company/innovaft',
            ],
          }),
        }}
      />
    </>
  )
}

export default ComingSoonPage
