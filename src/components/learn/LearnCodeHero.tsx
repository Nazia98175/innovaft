import Image from 'next/image'
import { HeadingIcon } from '../common/AppIcons'
import CommonButton from '../common/CommonButton'
import Link from 'next/link'

const LearnCodeHero = () => {
  return (
    <section className="relative overflow-visible px-4 sm:px-6 lg:px-8 pt-20 pb-10">
      <div className="max-w-[1138px] w-full mx-auto relative">
        <Image
          className="absolute left-[5%] md:left-[0%] md:top-20 w-[30px] md:w-[85.35px]"
          src="/images/svg/hero-js.svg"
          alt="Learn coding JavaScript Hisar"
          width={85.35}
          height={85.35}
        />
        <Image
          className="absolute right-[5%] md:right-[5%] md:top-40 w-[30px] md:w-[78px]"
          src="/images/svg/hero-css.svg"
          alt="Learn programming Hisar"
          width={78}
          height={78}
        />
      </div>

      <div className="max-w-[900px] mx-auto text-center z-10 relative">
        <div className="inline-flex items-center gap-2 bg-white rounded-full px-4 py-2 shadow-md mb-4">
          <svg
            className="w-5 h-5 text-green-500"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path
              fillRule="evenodd"
              d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
              clipRule="evenodd"
            />
          </svg>
          <span className="text-sm font-medium text-gray-700">
            Zero to Hero - Learn from Scratch
          </span>
        </div>

        <p className="text-primary text-sm md:text-lg font-semibold mb-3">
          Learn Code in Hisar
        </p>

        <div className="inline-block relative">
          <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[110%] text-mattBlack relative">
            Learn to{' '}
            <span className="bg-gradient-to-t from-darkprimary to-primary bg-clip-text text-transparent">
              Code
            </span>
            <br />
            in Hisar
            <span className="absolute left-4 sm:left-8 -top-5 sm:-top-6 text-primary">
              <HeadingIcon />
            </span>
          </h1>
        </div>

        <p className="text-base md:text-lg text-gray-700 leading-relaxed mt-6 max-w-3xl mx-auto">
          Start your coding journey in Hisar with{' '}
          <strong>beginner-friendly courses</strong>. Whether you're a complete
          beginner or looking to upgrade your skills, we'll teach you{' '}
          <strong>Python, JavaScript, web development,</strong> and more through
          practical, hands-on training.
        </p>

        <div className="flex flex-wrap justify-center gap-4 mt-6">
          {[
            'No Coding Background Needed',
            'Learn by Doing',
            'Expert Mentors',
            'Job-Ready Skills',
          ].map((feature, i) => (
            <span
              key={i}
              className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm border border-primary/10"
            >
              <svg
                className="w-4 h-4 text-green-500"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                  clipRule="evenodd"
                />
              </svg>
              <span className="text-sm font-medium">{feature}</span>
            </span>
          ))}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
          {[
            { label: 'Beginner', sub: 'Friendly' },
            { label: '500+', sub: 'Students' },
            { label: '20+', sub: 'Projects' },
            { label: '100%', sub: 'Job Support' },
          ].map((item, i) => (
            <div
              key={i}
              className="bg-white rounded-lg p-4 shadow-md border border-primary/10"
            >
              <p className="text-2xl font-bold text-primary">{item.label}</p>
              <p className="text-sm text-gray-600">{item.sub}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/book-a-free-demo">
            <CommonButton text="Start Learning - Book Free Demo" />
          </Link>
          <a
            href="tel:+919114244000"
            className="inline-flex items-center gap-2 px-6 py-3 border-2 border-primary text-primary rounded-full font-semibold hover:bg-primary hover:text-white transition"
          >
            Call: +91 91142 44000
          </a>
        </div>

        <p className="mt-6 text-sm text-gray-600">
          Located at Red Square Market, Railway Road, Hisar - Easy to reach from
          anywhere in the city
        </p>
      </div>
    </section>
  )
}

export default LearnCodeHero
