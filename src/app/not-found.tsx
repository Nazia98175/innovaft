import Link from 'next/link'
import Image from 'next/image'
import CommonButton from '@/components/common/CommonButton'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: '404 - Page Not Found | Innovaft',
  description:
    'The page you are looking for does not exist. Return to Innovaft homepage.',
  robots: {
    index: false,
    follow: true,
  },
}

export default function NotFound() {
  return (
    <div className="min-h-[calc(100vh-200px)] bg-gradient-to-b from-[#F2F4FF] to-white flex items-center justify-center px-4 py-16">
      <div className="max-w-2xl w-full text-center">
        {/* 404 Number with gradient */}
        <div className="relative mb-8">
          <h1 className="text-[120px] sm:text-[180px] md:text-[220px] font-bold leading-none">
            <span className="bg-gradient-to-t from-darkprimary to-primary bg-clip-text text-transparent">
              404
            </span>
          </h1>

          {/* Floating tech icons */}
          <div className="absolute top-0 left-1/4 animate-bounce">
            <svg
              className="w-12 h-12 text-primary opacity-20"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
            </svg>
          </div>
          <div className="absolute bottom-10 right-1/4 animate-bounce delay-150">
            <svg
              className="w-10 h-10 text-primary opacity-20"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M12.316 3.051a1 1 0 01.633 1.265l-4 12a1 1 0 11-1.898-.632l4-12a1 1 0 011.265-.633zM5.707 6.293a1 1 0 010 1.414L3.414 10l2.293 2.293a1 1 0 11-1.414 1.414l-3-3a1 1 0 010-1.414l3-3a1 1 0 011.414 0zm8.586 0a1 1 0 011.414 0l3 3a1 1 0 010 1.414l-3 3a1 1 0 11-1.414-1.414L16.586 10l-2.293-2.293a1 1 0 010-1.414z"
                clipRule="evenodd"
              />
            </svg>
          </div>
        </div>

        {/* Error Message */}
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-mattBlack mb-4">
          Oops! Page Not Found
        </h2>

        <p className="text-base sm:text-lg text-shadeGrey mb-8 max-w-md mx-auto">
          Looks like this page took a coffee break. Let's get you back on track
          to building your future in tech!
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
          <Link href="/learn">
            <CommonButton text="Explore Courses" className="w-full sm:w-auto" />
          </Link>
          <Link
            aria-label="Get a Quote"
            className="inline-block px-8 py-4 rounded-full border border-black text-black font-semibold text-sm md:text-base hover:bg-white/10 transition-all duration-300 ease-in-out hover:scale-105"
            href="/"
          >
            Go to Homepage
          </Link>
        </div>
      </div>
    </div>
  )
}
