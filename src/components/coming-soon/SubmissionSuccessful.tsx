import React from 'react'
import PrimaryButton from '../common/PrimaryButton'
import Image from 'next/image'

interface SubmissionSuccessfulProps {
  onClose: () => void
  onBackToHomepage?: () => void
}

const SubmissionSuccessful: React.FC<SubmissionSuccessfulProps> = ({
  onClose,
  onBackToHomepage,
}) => {
  const handleBackToHomepage = () => {
    if (onBackToHomepage) {
      onBackToHomepage()
    } else {
      onClose()
    }
  }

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
        <div className="mb-4 w-fit xl:text-[50px] lg:text-[40px] md:text-3xl text-2xl  font-alata leading-[120%] capitalize text-black">
          Submission Successful!
        </div>
        <p className="lg:text-xl md:text-lg text-base text-black lg:mb-11 mb-7 font-alata">
          🎉 Thank you for showing interest in Innovaft! We're excited to launch
          soon in Hisar. Our team will contact you with updates and exclusive
          launch details. <br />
          <br />
          🎁 Be one of the first 1000 to follow us on social media and unlock
          early-bird admission offers. <br />
          <br />
          💡 Stay connected — your tech journey starts here!
        </p>

        <PrimaryButton onClick={handleBackToHomepage} className="w-full">
          Follow Us & Stay Updated
        </PrimaryButton>
      </div>
    </div>
  )
}

export default SubmissionSuccessful
