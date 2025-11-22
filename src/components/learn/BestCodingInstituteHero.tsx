// components/learn/BestCodingInstituteHero.tsx
import Image from 'next/image'
import { HeadingIcon } from '@/components/common/AppIcons'
import React from 'react'
import Link from 'next/link'
import CommonButton from '../common/CommonButton'

interface HeroData {
  badge: string
  topText: string
  mainHeading: {
    part1: string
    highlight: string
    part2: string
  }
  locationText: string
  description: string
  stats: Array<{
    label: string
    sub: string
  }>
}

const BestCodingInstituteHero = ({ data }: { data: HeroData }) => {
  return (
    <section className="relative overflow-visible px-4 sm:px-6 lg:px-8 pt-20 pb-10">
      <div className="max-w-[1138px] w-full mx-auto relative">
        <Image
          className="absolute left-[5%] -top-18 md:left-[0%] md:top-20 w-[30px] md:w-[85.35px] h-[30px] md:h-[85.35px]"
          src="/images/svg/hero-css.svg"
          alt="Learn CSS"
          width={85.35}
          height={85.35}
        />

        <Image
          className="absolute z-11 right-[5%] -top-18 md:right-[5%] md:top-40 w-[30px] md:w-[78px] h-[30px] md:h-[78px]"
          src="/images/svg/hero-figma.svg"
          alt="UI/UX Design"
          width={78}
          height={78}
        />

        <Image
          className="absolute right-[40%] -top-14 md:right-[20%] md:-top-16 w-[30px] md:w-[78px] h-[30px] md:h-[78px]"
          src="/images/svg/hero-js.svg"
          alt="JavaScript training"
          width={78}
          height={78}
        />
      </div>

      <div className="max-w-[900px] mx-auto text-center z-10 relative">
        {/* Trust Badge */}
        <div className="inline-flex items-center gap-2 bg-white rounded-full px-4 py-2 shadow-md mb-4">
          <span className="text-yellow-500 text-xl">⭐⭐⭐⭐⭐</span>
          <span className="text-sm font-medium text-gray-700">
            {data.badge}
          </span>
        </div>

        <p className="text-primary text-sm md:text-lg font-semibold mb-3">
          {data.topText}
        </p>

        <div className="inline-block relative">
          <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[110%] text-mattBlack relative">
            {data.mainHeading.part1}{' '}
            <span className="bg-gradient-to-t from-darkprimary to-primary bg-clip-text text-transparent">
              {data.mainHeading.highlight}
            </span>
            <br />
            <span className="text-[#151515]">{data.mainHeading.part2}</span>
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
          <span className="text-sm font-medium">{data.locationText}</span>
        </div>

        <div className="mt-6 space-y-4 max-w-3xl mx-auto">
          <p className="text-base md:text-lg text-gray-700 leading-relaxed">
            {data.description}
          </p>

          {/* Key Highlights */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
            {data.stats.map((item, i) => (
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
      </div>
    </section>
  )
}

export default BestCodingInstituteHero
