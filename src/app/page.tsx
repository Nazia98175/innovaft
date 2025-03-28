import ComingSoon from '@/components/coming-soon/ComingSoon'

export const metadata = {
  title:
    'Innovaft - We are launching soon in Hisar! | Top IT Company in Hisar | Web Development, Full Stack & UI/UX Training',
  description:
    'Innovaft is a leading IT company in Hisar offering powerful tech solutions and hands-on training in Full Stack Development, UI/UX Design, Web Development, and more. Join our upcoming launch and start your tech journey!',
  keywords:
    'IT company in Hisar, Full Stack Development Hisar, UI UX Design Hisar, Web development Hisar, software development Hisar, IT training Hisar, best IT company in Hisar, coding courses Hisar, computer institute Hisar, digital skills training Hisar, Innovaft launch',
  icons: {
    icon: '/images/favicon.ico',
  },
  openGraph: {
    title:
      'Innovaft - Top IT Company in Hisar | Web Development, Full Stack & UI/UX Training',
    description:
      'Join Innovaft, a fast-growing IT company in Hisar. Learn Full Stack Development, UI/UX Design, and Web Development while working on real-world projects.',
    url: 'https://innovaft.com',
    siteName: 'Innovaft',
    images: [
      {
        url: '/innovaft-twitter-image.png',
        width: 1200,
        height: 630,
        alt: 'Innovaft Coming Soon',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Innovaft - Best IT Company in Hisar | Learn Full Stack & UI/UX',
    description:
      'Innovaft provides web development, tech solutions, and training in Full Stack and UI/UX Design in Hisar. Join our upcoming launch!',
    images: ['/innovaft-twitter-image.png'],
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
  authors: [{ name: 'Innovaft Team' }],
  category: 'Information Technology',
  other: {
    'geo.region': 'IN-HR',
    'geo.placename': 'Hisar',
  },
}

const ComingSoonPage = () => {
  return (
    <>
      <ComingSoon />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Organization',
            name: 'Innovaft',
            url: 'https://innovaft.com',
            logo: 'https://innovaft.com/images/logo.png',
            description:
              'Innovaft is a modern IT company launching soon in Hisar! We offer smart tech solutions and train future professionals in Full Stack Development and UI/UX Design.',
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

export default ComingSoonPage
