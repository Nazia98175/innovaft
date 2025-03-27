import ComingSoon from '@/components/coming-soon/ComingSoon'

export const metadata = {
  title:
    'Innovaft - Modern IT Company Launching Soon in Hisar | Full Stack & UI/UX Training',
  description:
    'Innovaft is a modern IT company launching soon in Hisar! We offer smart tech solutions and train future professionals in Full Stack Development and UI/UX Design. Want to join the digital future? Register your interest today!',
  keywords:
    'IT company, Hisar, tech solutions, Full Stack Development, UI/UX Design, tech training, professional development, digital future, IT services, web development, InnovaFT launch',
  openGraph: {
    title:
      'Innovaft - Modern IT Company Launching Soon in Hisar | Full Stack & UI/UX Training',
    description:
      'Innovaft is a modern IT company launching soon in Hisar! Join us for smart tech solutions and professional training in Full Stack Development and UI/UX Design.',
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
    title: 'Innovaft - IT Solutions & Training in Hisar',
    description:
      'Modern IT company offering tech solutions and professional training in Full Stack Development and UI/UX Design',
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
