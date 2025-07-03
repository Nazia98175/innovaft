'use client'
import Confirmation from '@/components/request-a-call/Confirmation'
import ContactDetails from '@/components/request-a-call/ContactDetails'
import ProjectInfo from '@/components/request-a-call/ProjectInfo'
import Services from '@/components/request-a-call/Services'
import { useRequestCall } from '@/hooks/useRequestCall'
import { AnimatePresence, motion } from 'framer-motion'
import React from 'react'
import Confetti from 'react-confetti'
import { ToastContainer } from 'react-toastify'
import ProgressIndicator from './ProgressIndicator'

const RequestaCallForm: React.FC = () => {
  const {
    formData,
    errors,
    currentStep,
    isSubmitting,
    handleGoToHome,
    handleSubmit,
    handleReferralChange,
    handleServiceSelect,
    handleChange,
    handleFileChange,
    goToPreviousStep,
    goToNextStep,
    showConfetti,
    windowSize,
  } = useRequestCall()

  const steps = [
    'contact-details',
    'services',
    'project-info',
    'confirmation',
  ] as const
  const currentStepIndex = steps.indexOf(currentStep)

  // Animation variants
  const stepVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
      transition: {
        duration: 0.3,
        ease: 'easeOut',
      },
    },
    exit: (direction: number) => ({
      x: direction > 0 ? -1000 : 1000,
      opacity: 0,
      transition: {
        duration: 0.3,
        ease: 'easeIn',
      },
    }),
  }

  // Track direction for animation
  const [direction, setDirection] = React.useState(1)

  const handleNext = () => {
    setDirection(1)
    goToNextStep()
  }

  const handlePrevious = () => {
    setDirection(-1)
    goToPreviousStep()
  }

  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-4 py-12 relative overflow-hidden">
      {showConfetti && (
        <Confetti
          width={windowSize.width}
          height={windowSize.height}
          recycle={false}
          numberOfPieces={500}
          colors={['#4A3AFF', '#FF00CC', '#00CCFF', '#FFFFFF']}
        />
      )}

      <div className="max-w-xl w-full lg:max-w-2xl">
        <ToastContainer position="top-right" autoClose={3000} />

        <h2 className="text-2xl md:text-[34px] font-bold text-center text-black mb-2">
          Get a project quote
        </h2>
        <p className="text-center text-[#6F6C90] mt-3 text-base md:text-lg">
          Please fill the form below to receive a quote for your project.
          <br className="hidden md:block" />
          Feel free to add as much detail as needed.
        </p>

        <div
          style={{ boxShadow: '0px 5px 16px 0px rgba(8, 15, 52, 0.06)' }}
          className="bg-white rounded-[34px] p-6 md:p-10 mt-10 relative overflow-hidden"
        >
          <ProgressIndicator steps={steps} currentStep={currentStep} />

          <div className="w-full h-[1px] bg-[#D9DBE9]"></div>

          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={currentStep}
              custom={direction}
              variants={stepVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="w-full"
            >
              {currentStep === 'contact-details' && (
                <ContactDetails
                  formData={formData}
                  errors={errors}
                  handleChange={handleChange}
                />
              )}

              {currentStep === 'services' && (
                <Services
                  formData={formData}
                  errors={errors}
                  handleServiceSelect={handleServiceSelect}
                />
              )}

              {currentStep === 'project-info' && (
                <ProjectInfo
                  formData={formData}
                  errors={errors}
                  handleChange={handleChange}
                  handleFileChange={handleFileChange}
                  handleReferralChange={handleReferralChange}
                />
              )}

              {currentStep === 'confirmation' && (
                <Confirmation handleGoToHome={handleGoToHome} />
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex justify-end mt-8 gap-4">
          {currentStepIndex > 0 && currentStepIndex < 3 && (
            <motion.button
              type="button"
              onClick={handlePrevious}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="relative w-[189px] h-14 rounded-full bg-gradient-to-r from-[#0923AD] to-[#3A5AFF] border border-transparent cursor-pointer"
            >
              <span className="flex items-center justify-center w-full h-full bg-white rounded-full">
                <p className="gradient-text font-medium text-sm md:text-base">
                  Previous
                </p>
              </span>
            </motion.button>
          )}

          {currentStepIndex < 3 && (
            <motion.button
              type="button"
              onClick={
                currentStep === 'project-info' ? handleSubmit : handleNext
              }
              disabled={isSubmitting}
              className={`button text-white rounded-full ml-auto cursor-pointer text-sm md:text-base leading-[100%] w-[189px] h-14 ${
                isSubmitting ? 'opacity-70 cursor-not-allowed' : ''
              }`}
              whileHover={{ scale: isSubmitting ? 1 : 1.05 }}
              whileTap={{ scale: isSubmitting ? 1 : 0.95 }}
            >
              {currentStep === 'project-info'
                ? isSubmitting
                  ? 'Submitting...'
                  : 'Submit'
                : 'Next'}
            </motion.button>
          )}
        </div>
      </div>
    </div>
  )
}

export default RequestaCallForm
