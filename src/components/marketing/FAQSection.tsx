'use client'
import React, { useState } from 'react'
import CommonButton from '../common/CommonButton'
import Link from 'next/link'
import { questions } from '../common/Helper'
import FAQItem from './FAQItem'

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const leftColumn = questions.slice(0, 3)
  const rightColumn = questions.slice(3)

  return (
    <section id="faqs">
      <div className="py-8 md:py-16 px-4 max-w-[1184px] mx-auto bg-transparent relative z-10 font-poppins max-md:py-12">
        <div className="text-center max-w-[534px] w-full mx-auto">
          <p className="text-center text-[#3A5AFF] text-lg font-medium">
            FAQ's
          </p>
          <h2 className="heading-title text-mattBlack">
            Frequently{' '}
            <span className="bg-gradient-to-t from-[#0923AD] to-[#3A5AFF] bg-clip-text text-transparent">
              Asked
            </span>{' '}
            Questions
          </h2>
        </div>

        <div className="mt-6 md:mt-10 flex flex-col md:flex-row gap-3 md:gap-6">
          {[leftColumn, rightColumn].map((column, colIdx) => (
            <div
              key={colIdx}
              className="flex flex-col gap-3 md:gap-6 w-full md:w-1/2 cursor-pointer"
            >
              {column.map((q, i) => {
                const actualIndex = colIdx * 3 + i
                return (
                  <FAQItem
                    key={actualIndex}
                    question={q.question}
                    answer={q.answer}
                    isOpen={openIndex === actualIndex}
                    onClick={() =>
                      setOpenIndex(
                        openIndex === actualIndex ? null : actualIndex,
                      )
                    }
                  />
                )
              })}
            </div>
          ))}
        </div>

        <div className="flex justify-center mt-6 md:mt-10">
          <Link href="/book-a-free-demo">
            <CommonButton text="Ask More Questions" />
          </Link>
        </div>
      </div>
    </section>
  )
}
