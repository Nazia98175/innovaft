// components/learn/WhyWeBest.tsx
import Link from 'next/link'
import React from 'react'
import CommonButton from '../common/CommonButton'

// ✅ Correct interface definition
interface WhyWeBestData {
  title: string
  description: string
  bottomText?: string
}

// ✅ Fixed props type
interface WhyWeBestProps {
  data: WhyWeBestData
}

const WhyWeBest = ({ data }: WhyWeBestProps) => {
  const features = [
    {
      title: 'Expert Instructors',
      desc:
        '15+ industry professionals with 5-10 years of real-world development experience',
      iconBg: 'bg-gradient-to-br from-darkprimary to-[#3A5AFF]',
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
      iconBg: 'bg-gradient-to-br from-darkprimary to-[#3A5AFF]',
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
      iconBg: 'bg-gradient-to-br from-darkprimary to-[#3A5AFF]',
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
      iconBg: 'bg-gradient-to-br from-darkprimary to-[#3A5AFF]',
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
      iconBg: 'bg-gradient-to-br from-darkprimary to-[#3A5AFF]',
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
      iconBg: 'bg-gradient-to-br from-darkprimary to-[#3A5AFF]',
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
  ]

  return (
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
            {data.title.includes('Best Coding Institute') ? (
              <>
                {data.title.split('Best Coding Institute')[0]}
                <span className="gradient-text">Best Coding Institute</span>
                {data.title.split('Best Coding Institute')[1]}
              </>
            ) : (
              data.title
            )}
          </h2>
          <p className="text-[#4F4F4F] max-w-2xl mx-auto text-sm md:text-base">
            {data.description}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {features.map((item, i) => (
            <div
              key={i}
              className="group relative backdrop-blur-sm p-6 rounded-2xl border border-primary/10 hover:border-primary/30 transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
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
        <div className="text-center mt-12 flex flex-col items-center justify-center">
          <p className="text-mattBlack font-medium mb-4">
            {data.bottomText ||
              "Join hundreds of students who chose Hisar's best coding institute"}
          </p>
          <Link href="/book-a-free-demo">
            <CommonButton text="Start Your Journey Today" />
          </Link>
        </div>
      </div>
    </section>
  )
}

export default WhyWeBest
