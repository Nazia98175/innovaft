import Image from 'next/image'
import React from 'react'
import leftellipse from '/public/images/hero-left-ellipse.png'
import rightellipse from '/public/images/hero-right-ellipse.png'
import Link from 'next/link'
import { HeadingIcon } from '../common/AppIcons'
import CommonButton from '../common/CommonButton'
import herocss from '/public/images/svg/hero-css.svg'
import herofigma from '/public/images/svg/hero-figma.svg'
import herojs from '/public/images/svg/hero-js.svg'

const Hero = () => {
  return (
    <section className="relative overflow-visible px-4 sm:px-6 lg:px-8 pt-20">
      {/* Background Ellipses */}
      <div className="max-w-[1138px] w-full mx-auto relative">
        <Image
          className="absolute left-[5%] -top-18 md:left-[0%] md:top-20 sm:left-[5%] sm:top-16 w-[30px] md:w-[85.35px] h-[30px] md:h-[85.35px]"
          src={herocss}
          alt="CSS3 - Learn web styling at Innovaft Hisar"
          width={85.35}
          height={85.35}
        />

        <Image
          className="absolute z-11 right-[5%] -top-18 md:right-[5%] md:top-40 sm:right-[5%] sm:top-[20%] w-[30px] md:w-[78px] h-[30px] md:h-[78px]"
          src={herofigma}
          alt="Figma - UI/UX design course in Hisar"
          width={78}
          height={78}
        />

        <Image
          className="absolute right-[40%] -top-14 md:right-[20%] md:-top-16 sm:right-[10%] sm:-top-12 w-[30px] md:w-[78px] h-[30px] md:h-[78px]"
          src={herojs}
          alt="JavaScript - Learn coding in Hisar"
          width={78}
          height={78}
        />
      </div>

      <Image
        className="absolute left-0 top-1/4 w-24 sm:w-32 md:w-40 blur-md"
        src={leftellipse}
        alt="Background decoration"
      />
      <Image
        className="absolute right-0 top-1/2 w-24 sm:w-32 md:w-40 blur-md"
        src={rightellipse}
        alt="Background decoration"
      />

      {/* Text Content */}
      <div className="max-w-[800px] mx-auto text-center z-10 relative">
        <p className="text-mattBlack text-sm md:text-lg font-medium mb-2">
          Learn. Design. Develop.
        </p>

        {/* Animated Highlight Lines */}
        <div className="inline-block relative">
          <h1 className="text-4xl sm:text-[56px] md:text-[70px] lg:text-[84px] font-semibold leading-[100%] text-mattBlack relative">
            Build{' '}
            <span className="bg-gradient-to-t from-darkprimary to-primary bg-clip-text text-transparent">
              Your
            </span>
            <br />
            <span className="bg-gradient-to-t from-darkprimary to-primary bg-clip-text text-transparent">
              Future
            </span>{' '}
            <span className="text-[#151515]">in Tech</span>
            <span className="absolute left-[22px] sm:left-10 md:left-12 lg:left-16 -top-[24px] sm:-top-[20px] md:-top-[22px] lg:-top-[20px] text-primary text-2xl">
              <HeadingIcon />
            </span>
          </h1>
        </div>

        {/* Updated Subtitle - No Price */}
        <p className="text-base md:text-lg text-gray-700 mt-4 mb-6 max-w-2xl mx-auto">
          Join Hisar's <strong>best coding institute</strong> offering 6-month
          job-ready programs in{' '}
          <strong>Full Stack Development, Frontend, Backend,</strong> and{' '}
          <strong>UI/UX Design</strong>. Learn from industry experts with 20+
          live projects.
        </p>

        {/* CTA Button */}
        <Link
          href="/book-a-free-demo"
          aria-label="Book free demo for coding classes in Hisar"
        >
          <CommonButton
            text="Book Free Demo"
            className="mx-auto mt-4 md:mt-6"
          />
        </Link>
      </div>
    </section>
  )
}

export default Hero
