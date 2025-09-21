import Image from 'next/image'

import Link from 'next/link'
import desktop from '/public/images/display-mockup.webp'
import CommonButton from '../common/CommonButton'

const InterestedLearning = () => {
  return (
    <section className="flex flex-col-reverse md:flex-row items-center justify-between gap-8 py-10 max-w-[1184px] mx-auto px-4 max-md:py-4">
      <div className="w-full md:max-w-[527px]">
        <p className="text-lg font-poppins gradient-text font-medium">
          interested in learning
        </p>

        <h1 className="title-heading text-black pt-4">
          Want to <span className="gradient-text">Build Websites</span> Like
          These?
        </h1>

        <p className="small-title text-shadeGrey  pt-2 sm:pt-4">
          Join our live training program and become a designer or developer in
          just 6 months.
        </p>

        <ul className="space-y-1 pt-5 md:pt-8 text-lg font-poppins text-mattBlack font-medium">
          <li className="flex items-start">
            <span className=" mr-2">•</span>
            <span>Learn UI/UX, HTML, CSS, JavaScript, React, and more</span>
          </li>
          <li className="flex items-start">
            <span className=" mr-2">•</span>
            <span>Work on real world projects</span>
          </li>
          <li className="flex items-start">
            <span className=" mr-2">•</span>
            <span>Get internship + certification</span>
          </li>
        </ul>
        <Link
          href={'/book-a-free-demo'}
          aria-label="Book A Demo"
          className="mt-6 mx-auto md:mx-0 sm:mt-5: md:mt-8 lg:mt-12 font-semibold inline-block w-fit"
        >
          <CommonButton text="Book A Demo" />
        </Link>
      </div>

      <div className="w-full md:w-2/3 lg:w-1/2">
        <div className="relative w-full h-50 md:h-96 lg:h-[450px]">
          <Image
            src={desktop}
            alt="Website mockup on computer screen"
            fill
            className="object-contain"
            priority
          />
        </div>
      </div>
    </section>
  )
}

export default InterestedLearning
