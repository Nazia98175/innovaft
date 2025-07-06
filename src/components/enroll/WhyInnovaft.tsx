'use client'

import Image from 'next/image'
import React from 'react'
import studentimg from '/public/images/why-innovaft-1.png'
import readyflex from '/public/images/why-innovaft-2.png'
import CommonButton from '../common/CommonButton'
import Link from 'next/link'

const WhyInnovaft: React.FC = () => {
  return (
    <section className="w-full flex justify-center pt-8 pb-8 md:pt-24 md:pb-24  bg-white overflow-hidden font-poppins">
      <div className="max-w-[1175px] w-full px-4 gap-2 md:gap-0 flex flex-col-reverse md:flex-row justify-between">
        {/* Left content */}
        <div className="flex flex-col max-w-[611px] w-full">
          <p className="text-sm md:text-base lg:text-lg bg-gradient-to-t from-darkprimary to-[#3A5AFF] bg-clip-text text-transparent font-semibold mb-2">
            Why Choose Us
          </p>
          <h2 className="heading-title mb-4 text-mattBlack">
            Why Choose{' '}
            <span className="bg-gradient-to-t from-darkprimary to-[#3A5AFF] bg-clip-text text-transparent">
              Innovaft?
            </span>
          </h2>
          <p className="text-[#4F4F4F] mb-6 max-w-[611px] w-full text-base font-normal">
            Empowering students to become confident tech professionals—ready for
            the real world. Our practical, industry-driven approach ensures you
            don’t just learn, you build, grow, and thrive.
          </p>

          <ul className="space-y-5 mb-6 text-mattBlack ml-4 md:ml-8 font-medium text-base md:text-[22px] max-w-[320px] md:max-w-[350px] lg:max-w-[400px] xl:max-w-[480px] w-full">
            <li className="flex flex-col items-start">
              <div className="flex items-start">
                <span className="mr-2 font-medium">1.</span> Explore Your
                Potential
              </div>
              <p className="text-sm lg:text-base ml-6 text-[#4F4F4F]">
                Discover your strengths with personalized mentorship.
              </p>
            </li>
            <li className="flex flex-col items-start">
              <div className="flex items-start">
                <span className="mr-2 font-medium">2.</span> Build to Impress
              </div>
              <p className="text-sm lg:text-base ml-6 text-[#4F4F4F]">
                Work on real-world projects that make your portfolio shine.
              </p>
            </li>
            <li className="flex flex-col items-start">
              <div className="flex items-start">
                <span className="mr-2 font-medium">3.</span> Get Pro Feedback
              </div>
              <p className="text-sm lg:text-base ml-6 text-[#4F4F4F]">
                Learn directly from industry experts with actionable feedback.
              </p>
            </li>
            <li className="flex flex-col items-start">
              <div className="flex items-start">
                <span className="mr-2 font-medium">4.</span> Launch Your Career
              </div>
              <p className="text-sm lg:text-base ml-6 text-[#4F4F4F]">
                Become job-ready with interview prep, profile building, and
                career guidance.
              </p>
            </li>
          </ul>

          <div className="flex justify-start">
            <Link href="/book-a-free-demo">
              <CommonButton text="Join Our Program" />
            </Link>
          </div>
        </div>

        {/* Right content */}
        <div className="flex justify-start relative overflow-visible">
          <div className="absolute z-10 max-w-full md:max-w-[427px] hidden md:block w-full h-[283px] translate-0 md:-translate-x-1/5 lg:-translate-x-1/2 -bottom-0 md:bottom-30 translate-y-4 md:translate-y-12">
            <Image
              src={readyflex}
              alt="Ready to Flex"
              className="w-full h-full object-contain"
            />
          </div>
          <div className="max-w-full md:max-w-[437.1px] w-full h-auto md:h-[417.86px] relative z-0 mt-0 md:mt-25 ">
            <Image
              src={studentimg}
              alt="Student"
              className="w-full h-fit md:h-full object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default WhyInnovaft
