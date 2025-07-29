import BookaDemoForm from '@/components/enroll/BookaDemoForm'
import InfoCard from '@/components/enroll/InfoCard'
import 'react-toastify/dist/ReactToastify.css'
import { ToastContainer } from 'react-toastify'
import { Metadata } from 'next'
import GetStarted from '@/components/marketing/GetStarted'

export const metadata: Metadata = {
  metadataBase: new URL('https://innovaft.com'),
  title: 'Book a Free Demo | Innovaft – Learn Web, UI/UX & Full Stack in Hisar',
  description:
    "Book a free demo at Innovaft's Hisar center and experience expert-led training in Web Development, UI/UX Design, and Full Stack. Start your tech journey today.",
  keywords:
    'Free demo tech course Hisar, Web development demo, UI UX demo Hisar, Full stack course demo, Innovaft demo session, Hisar IT training demo, coding bootcamp Hisar, Innovaft registration',
  icons: {
    icon: '/images/favicon.ico',
  },
  openGraph: {
    title: "Book a Free Demo | Innovaft – Hisar's Best IT Training Institute",
    description:
      'Join a free demo at Innovaft to explore real-world training in Full Stack, Web Development, and UI/UX. Limited seats available – book now!',
    url: 'https://innovaft.com/book-demo',
    siteName: 'Innovaft',
    images: [
      {
        url: '/images/innovaft-demo-banner.webp',
        width: 1200,
        height: 630,
        alt: 'Book a Free Demo – Innovaft',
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

const BookAFreeDemoPage = () => (
  <>
    <div className="bg-white px-4 sm:px-6 lg:px-8 xl:!pl-0 flex flex-col items-center pb-14 lg:pb-16 xl:pb-[88px] font-poppins ">
      <div className="max-w-[800px] lg:max-w-[950px] xl:max-w-[1440px] w-full mx-auto mt-10">
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-2 xs:gap-10 xl:gap-12 items-end">
          <InfoCard />
          <BookaDemoForm />
        </div>
      </div>
    </div>
    <GetStarted />
    <ToastContainer position="top-right" autoClose={3000} />
  </>
)

export default BookAFreeDemoPage
