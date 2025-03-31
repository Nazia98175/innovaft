import './globals.css'
import Script from 'next/script'
import { Metadata } from 'next'

export const metadata: Metadata = {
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
      'Innovaft - We are launching soon in Hisar! | Top IT Company in Hisar | Web Development, Full Stack & UI/UX Training',
    description:
      'Join Innovaft, a fast-growing IT company in Hisar. Learn Full Stack Development, UI/UX Design, and Web Development while working on real-world projects.',
    url: 'https://innovaft.com',
    siteName: 'Innovaft',
    images: [
      {
        url: '/images/innovaft-twitter-image.webp',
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
    images: ['/images/innovaft-twitter-image.webp'],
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
    canonical: 'https://innovaft.com',
  },
  authors: [{ name: 'Innovaft Team' }],
  category: 'Information Technology',
  other: {
    'geo.region': 'IN-HR',
    'geo.placename': 'Hisar',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="bg-white">
        {children}

        {/* Google Analytics */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-PW1KN7V3JE"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-PW1KN7V3JE');
          `}
        </Script>
      </body>
    </html>
  )
}
