const LearningPath = () => {
  const paths = [
    {
      level: 'Beginner',
      title: 'Start from Zero',
      description:
        'Never coded before? No problem! Start with basics and build strong foundations.',
      courses: [
        'HTML & CSS Basics',
        'JavaScript Fundamentals',
        'Python Basics',
        'Programming Logic',
      ],
      duration: '2-3 Months',
      color: 'from-green-500 to-emerald-500',
    },
    {
      level: 'Intermediate',
      title: 'Build Real Projects',
      description:
        'Learn frameworks and tools to build professional websites and applications.',
      courses: [
        'React.js Development',
        'Node.js & APIs',
        'Database Management',
        'Git & Version Control',
      ],
      duration: '5-6 Months',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      level: 'Advanced',
      title: 'Become Job-Ready',
      description:
        'Master full stack development and create portfolio projects that get you hired.',
      courses: [
        'Full Stack Projects',
        'Interview Preparation',
        'Portfolio Building',
        'Deployment & Hosting',
      ],
      duration: '2-3 Months',
      color: 'from-purple-500 to-pink-500',
    },
  ]

  return (
    <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-[1140px] mx-auto px-4">
        <div className="text-center mb-12">
          <div className="inline-block p-[1px] rounded-xl bg-gradient-to-r from-[#181819] to-primary/90 mb-4">
            <span className="block px-4 py-2 text-sm md:text-base font-medium bg-white rounded-xl text-mattBlack">
              Learning Roadmap
            </span>
          </div>
          <h2 className="heading-title">
            Your <span className="gradient-text">Learning Path</span>
          </h2>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            We guide you step-by-step from complete beginner to job-ready
            developer in Hisar
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {paths.map((path, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div
                className={`bg-gradient-to-br from-darkprimary to-[#3A5AFF] text-white px-4 py-2 rounded-full inline-block mb-4 text-sm font-semibold`}
              >
                {path.level}
              </div>
              <h3 className="text-2xl font-bold mb-3 text-mattBlack">
                {path.title}
              </h3>
              <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                {path.description}
              </p>

              <div className="mb-4">
                <p className="text-sm font-semibold text-gray-700 mb-3">
                  What you'll learn:
                </p>
                <ul className="space-y-2">
                  {path.courses.map((course, j) => (
                    <li key={j} className="flex items-start gap-2">
                      <svg
                        className="w-5 h-5 text-primary mt-0.5 flex-shrink-0"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                          clipRule="evenodd"
                        />
                      </svg>
                      <span className="text-sm text-gray-700">{course}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-gray-100">
                <span className="text-sm text-gray-600 font-medium">
                  Duration: {path.duration}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default LearningPath
