const WhyLearnCoding = () => {
  const reasons = [
    {
      title: 'High-Paying Career',
      desc:
        'Software developers earn 3-10 LPA starting salary in India with growth up to 50+ LPA',
      icon: (
        <svg
          className="w-8 h-8 text-white"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      ),
      gradient: 'from-green-500 to-emerald-500',
    },
    {
      title: 'Remote Work Opportunities',
      desc:
        'Work from anywhere in the world with coding skills - complete location freedom',
      icon: (
        <svg
          className="w-8 h-8 text-white"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      ),
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      title: 'Build Your Own Products',
      desc:
        'Create websites, mobile apps, and launch your own startup with coding knowledge',
      icon: (
        <svg
          className="w-8 h-8 text-white"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M13 10V3L4 14h7v7l9-11h-7z"
          />
        </svg>
      ),
      gradient: 'from-purple-500 to-pink-500',
    },
    {
      title: 'Future-Proof Skill',
      desc:
        'Coding is the most in-demand skill for the next decade - AI, ML, blockchain all need coders',
      icon: (
        <svg
          className="w-8 h-8 text-white"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
          />
        </svg>
      ),
      gradient: 'from-orange-500 to-red-500',
    },
  ]

  return (
    <section className="py-16 bg-white">
      <div className="max-w-[1140px] mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="heading-title">
            Why <span className="gradient-text">Learn Coding?</span>
          </h2>
          <p className="text-gray-600 mt-4">
            Transform your career with the most valuable skill of the digital
            age
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {reasons.map((reason, i) => (
            <div
              key={i}
              className="flex items-start gap-4 p-6 bg-gradient-to-br from-gray-50 to-white rounded-2xl border border-gray-100 hover:shadow-lg transition-all duration-300"
            >
              <div
                className={`bg-gradient-to-br from-darkprimary to-[#3A5AFF] w-16 h-16 rounded-xl flex items-center justify-center flex-shrink-0 shadow-md`}
              >
                {reason.icon}
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2 text-mattBlack">
                  {reason.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {reason.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
export default WhyLearnCoding
