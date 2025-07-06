import { Suspense } from 'react'
import GetStarted from '@/components/marketing/GetStarted'
import RequestaCallForm from '@/components/request-a-call/RequestaCallForm'
import { Metadata } from 'next'

export const metadata: Metadata = {
  metadataBase: new URL('https://innovaft.com'),
  title: 'Request a Call - Get Your Project Quote | Innovaft',
  description:
    "Request a Call - Get Your Project Quote at Innovaft's Hisar center and experience expert-led training in Web Development, UI/UX Design, and Full Stack. Start your tech journey today.",
  keywords:
    'Free demo tech course Hisar, Web development demo, UI UX demo Hisar, Full stack course demo, Innovaft demo session, Hisar IT training demo, coding bootcamp Hisar, Innovaft registration',
  icons: {
    icon: '/images/favicon.ico',
  },
  openGraph: {
    title: 'Request a Call - Get Your Project Quote | Innovaft',
    description:
      'Join a free demo at Innovaft to explore real-world training in Full Stack, Web Development, and UI/UX. Limited seats available – book now!',
    url: 'https://innovaft.com/book-demo',
    siteName: 'Innovaft',
    images: [
      {
        url: '/images/innovaft-demo-banner.webp',
        width: 1200,
        height: 630,
        alt: 'Request a Call - Get Your Project Quote | Innovaft',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Book a Free Demo | Innovaft – Web, UI/UX & Full Stack Courses',
    description:
      'Reserve your spot for a free demo at Innovaft. Learn from expert mentors and build real-world projects in Web, UI/UX, and Full Stack.',
    images: ['/images/innovaft-demo-banner.webp'],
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
    canonical: 'https://innovaft.com/book-demo',
  },
  authors: [{ name: 'Innovaft Team' }],
  category: 'Information Technology',
  other: {
    'geo.region': 'IN-HR',
    'geo.placename': 'Hisar',
  },
}

function RequestCallFormLoading() {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-4 py-12">
      <div className="max-w-xl w-full lg:max-w-2xl">
        <h2 className="text-2xl md:text-[34px] font-bold text-center text-black mb-2">
          Get a project quote
        </h2>
        <p className="text-center text-[#6F6C90] mt-3 text-base md:text-lg">
          Please fill the form below to receive a quote for your project.
          <br className="hidden md:block" />
          Feel free to add as much detail as needed.
        </p>

        <div
          style={{ boxShadow: '0px 5px 16px 0px rgba(8, 15, 52, 0.06)' }}
          className="bg-white rounded-[34px] p-6 md:p-10 mt-10 h-[400px] flex items-center justify-center"
        >
          <div className="text-center">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-[#3A5AFF]"></div>
            <p className="mt-4 text-[#6F6C90]">Loading form...</p>
          </div>
        </div>
      </div>
    </div>
  )
}

function RequestACallPage() {
  return (
    <>
      <Suspense fallback={<RequestCallFormLoading />}>
        <RequestaCallForm />
      </Suspense>
      <GetStarted />
    </>
  )
}

export default RequestACallPage

// export const metadata = {
//   title: "Request a Call - Get Your Project Quote | Innovaft",
//   description:
//     "Fill out our form to receive a custom quote for your project. Get in touch with our team for web development, UI/UX design, and more.",
//   keywords:
//     "request quote, project quote, web development quote, UI/UX design quote, Innovaft",
//   openGraph: {
//     title: "Request a Call - Innovaft",
//     description: "Get a custom quote for your next project",
//     url: "https://innovaft.com/request-a-call",
//     siteName: "Innovaft",
//     images: [
//       {
//         url: "https://innovaft.com/images/og-image.png",
//         width: 1200,
//         height: 630,
//       },
//     ],
//     locale: "en_US",
//     type: "website",
//   },
// };
