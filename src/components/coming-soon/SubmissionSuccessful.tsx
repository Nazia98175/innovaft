import React from 'react'
import PrimaryButton from '../Common/PrimaryButton'
import Image from 'next/image'

interface SubmissionSuccessfulProps {
  onClose: () => void
}

const SubmissionSuccessful: React.FC<SubmissionSuccessfulProps> = ({
  onClose,
}) => {
  return (
    <div className="bg-white max-w-[690px] w-full relative flex flex-col items-center">
      <div className="max-w-[516px] w-full flex flex-col items-center">
        <div className="bg-successfull px-6 py-5 rounded-4xl mb-[23px]">
          <Image
            className="object-cover sm:max-w-[93px] max-w-[70px] w-full"
            src={'/images/png/submission.png'}
            width={93}
            height={100}
            alt="submission"
            unoptimized
          />
        </div>
        <div className="mb-4 w-fit xl:text-[50px] lg:text-[40px] md:text-3xl text-2xl font-alata leading-[120%] capitalize text-black">
          Submission Successful!
        </div>
        <p className="lg:text-xl md:text-lg text-base text-black lg:mb-11 mb-7 font-alata">
          🎉 Thank you for reaching out to Innovaft! We’re now officially
          launched in Hisar and excited to help you start your tech journey.{' '}
          <br />
          <br />
          🚀 Our team will contact you shortly to guide you through the
          enrollment process and upcoming batches. <br />
          <br />
          💬 Stay connected with us on social media for updates, offers, and
          student success stories!
        </p>

        <PrimaryButton onClick={onClose} className="w-full">
          Follow Us & Stay Connected
        </PrimaryButton>
      </div>
    </div>
  )
}

export default SubmissionSuccessful
