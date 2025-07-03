'use client'

import React, { FC, useEffect, useState } from 'react'
import RatingStats from './RatingStats'
import CourseSelect from './CourseSelect'
import PreferredTimeSlot from './PreferredTimeSlot'
import {
  ContactIcon,
  EnvelopIcon,
  NameIcon,
} from '@/components/common/AppIcons'
import DemoSuccessPage from '@/components/common/DemoSuccesspage'
import useSubmitDemoForm from '@/hooks/useSubmitDemoForm'

type FormData = {
  name: string
  phone: string
  email: string
  course: string | null
  date: Date | null
  time: string | null
}

const BookaDemoForm: FC = () => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    phone: '',
    email: '',
    course: null,
    date: null,
    time: null,
  })
  const [errors, setErrors] = useState<{ [key: string]: string }>({})
  const [showSuccess, setShowSuccess] = useState(false)
  const [submittedData, setSubmittedData] = useState<{
    course: string
    datetime: string
  } | null>(null)

  // Use the custom hook for form submission
  const {
    submitForm,
    loading: isLoading,
    error: apiError,
    successData,
    resetState,
  } = useSubmitDemoForm()

  const validate = () => {
    const newErrors: { [key: string]: string } = {}

    if (!formData.name.trim()) newErrors.name = 'Name is required.'

    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required.'
    else if (!/^\d{10}$/.test(formData.phone))
      newErrors.phone = 'Phone number must be 10 digits.'

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email (e.g., name@example.com).'
    }

    if (!formData.course) newErrors.course = 'Please select a course.'
    if (!formData.date) newErrors.date = 'Please select a date.'
    if (!formData.time) newErrors.time = 'Please select a time.'

    return newErrors
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const validationErrors = validate()
    setErrors(validationErrors)

    if (
      Object.keys(validationErrors).length === 0 &&
      formData.course &&
      formData.date &&
      formData.time
    ) {
      try {
        // Format date to YYYY-MM-DD
        const formattedDate = formData.date.toISOString().split('T')[0]

        // Map course names to match Strapi enum values
        const courseMapping: { [key: string]: string } = {
          'FRONTEND DEVELOPMENT': 'Frontend Development',
          'BACKEND DEVELOPMENT': 'Backend Development',
          'FULL STACK DEVELOPMENT': 'Full Stack Development',
          'MOBILE DEVELOPMENT': 'Mobile Development',
          'DATA SCIENCE': 'Data Science',
          'UI/UX DESIGN': 'UI/UX Design',
        }

        const mappedCourse =
          courseMapping[formData.course.toUpperCase()] || formData.course

        // Prepare data for API
        const apiData = {
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          course: mappedCourse,
          preferredDate: formattedDate,
          preferredTime: formData.time,
        }

        console.log('Submitting form data:', apiData)

        // Submit to API
        await submitForm(apiData)

        // Check if submission was successful
        if (!apiError) {
          // Prepare success display data
          const displayDate = formData.date.toLocaleDateString()
          const datetimeString = `${displayDate} / ${formData.time}`

          setSubmittedData({
            course: formData.course,
            datetime: datetimeString,
          })

          setShowSuccess(true)

          // Reset form
          setFormData({
            name: '',
            phone: '',
            email: '',
            course: null,
            date: null,
            time: null,
          })
          setErrors({})
        }
      } catch (error) {
        console.error('Form submission error:', error)
      }
    }
  }

  const handleCloseSuccess = () => {
    setShowSuccess(false)
    setSubmittedData(null)
    resetState()
  }

  // Display API error if any
  useEffect(() => {
    if (apiError) {
      alert(`Error: ${apiError}`)
    }
  }, [apiError])

  // Show success when we get success data
  useEffect(() => {
    if (successData && !showSuccess) {
      const displayDate =
        formData.date?.toLocaleDateString() || new Date().toLocaleDateString()
      const datetimeString = `${displayDate} / ${formData.time || '09:00'}`

      setSubmittedData({
        course: formData.course || 'Frontend Development',
        datetime: datetimeString,
      })
      setShowSuccess(true)
    }
  }, [successData])

  return (
    <>
      <form
        onSubmit={handleSubmit}
        noValidate
        className="bg-white max-md:order-1 relative z-10 max-w-full xl:max-w-[660px] w-full rounded-xl shadow-enroll pt-6 pb-4 px-3 xs:px-4 flex flex-col"
      >
        <RatingStats />

        <div className="grid xs:grid-cols-2 gap-3 xs:gap-3.5 mt-4 xs:mt-8 lg:mt-10">
          {/* Name */}
          <div className="max-xs:col-span-1">
            <div className="flex items-center max-w-full w-full gap-2 bg-white rounded-[50px] px-2 md:px-5 py-2 xs:py-2.5 md:py-3 shadow-enroll justify-between h-14">
              <input
                className="bg-transparent outline-none border-none font-normal text-sm sm:text-base !leading-[150%] tracking-normal text-mattBlack/40 placeholder:text-mattBlack/40"
                type="text"
                placeholder="Enter your Name"
                value={formData.name}
                onChange={(e) => {
                  const value = e.target.value
                  setFormData((prev) => ({ ...prev, name: value }))
                  if (value.trim()) {
                    setErrors((prev) => ({ ...prev, name: '' }))
                  } else {
                    setErrors((prev) => ({
                      ...prev,
                      name: 'Name is required.',
                    }))
                  }
                }}
              />
              <NameIcon className="max-xs:min-h-8 max-xs:min-w-8 max-xs:max-w-8 max-xs:max-h-8 xs:w-9 xs:h-9 lg:w-10 lg:h-10 xl:h-11" />
            </div>
            {errors.name && (
              <p className="text-red-500 text-xs mt-1 ml-2">{errors.name}</p>
            )}
          </div>

          {/* Phone */}
          <div className="max-xs:col-span-1">
            <div className="flex items-center max-w-full w-full gap-2 bg-white rounded-[50px] px-2 md:px-5 py-2 xs:py-2.5 md:py-3 shadow-enroll justify-between h-14">
              <input
                className="bg-transparent outline-none border-none appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none font-normal text-sm sm:text-base !leading-[150%] tracking-normal text-mattBlack/40 placeholder:text-mattBlack/40"
                placeholder="Enter your Phone No."
                type="number"
                min={0}
                value={formData.phone}
                onChange={(e) => {
                  const value = e.target.value.replace(/\D/g, '').slice(0, 10)
                  setFormData((prev) => ({ ...prev, phone: value }))
                  if (!value) {
                    setErrors((prev) => ({
                      ...prev,
                      phone: 'Phone number is required.',
                    }))
                  } else if (!/^\d{10}$/.test(value)) {
                    setErrors((prev) => ({
                      ...prev,
                      phone: 'Phone number must be 10 digits.',
                    }))
                  } else {
                    setErrors((prev) => ({ ...prev, phone: '' }))
                  }
                }}
              />
              <ContactIcon className="max-xs:min-h-8 max-xs:min-w-8 max-xs:max-w-8 max-xs:max-h-8 xs:w-9 xs:h-9 lg:w-10 lg:h-10 xl:h-11" />
            </div>
            {errors.phone && (
              <p className="text-red-500 text-xs mt-1 ml-2">{errors.phone}</p>
            )}
          </div>

          {/* Email */}
          <div className="max-xs:col-span-1 col-span-2 w-full">
            <div className="flex items-center max-w-full w-full gap-2 bg-white rounded-[50px] px-2 md:px-5 py-2 xs:py-2.5 md:py-3 shadow-enroll justify-between md:h-14">
              <input
                className="bg-transparent outline-none border-none font-normal text-sm sm:text-base !leading-[150%] w-full tracking-normal text-mattBlack/40 placeholder:text-mattBlack/40"
                placeholder="Enter your Email"
                type="email"
                value={formData.email}
                onChange={(e) => {
                  const value = e.target.value
                  setFormData((prev) => ({ ...prev, email: value }))
                  if (!value.trim()) {
                    setErrors((prev) => ({
                      ...prev,
                      email: 'Email is required.',
                    }))
                  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
                    setErrors((prev) => ({
                      ...prev,
                      email:
                        'Please enter a valid email (e.g., name@example.com).',
                    }))
                  } else {
                    setErrors((prev) => ({ ...prev, email: '' }))
                  }
                }}
              />
              <EnvelopIcon className="max-xs:min-h-8 max-xs:min-w-8 max-xs:max-w-8 max-xs:max-h-8 xs:w-9 xs:h-9 lg:w-10 lg:h-10 xl:h-11" />
            </div>
            {errors.email && (
              <p className="text-red-500 text-xs mt-1 ml-2">{errors.email}</p>
            )}
          </div>
        </div>

        {/* Course Select */}
        <CourseSelect
          selected={formData.course}
          onSelect={(c) => {
            setFormData((prev) => ({ ...prev, course: c }))
            if (c) setErrors((prev) => ({ ...prev, course: '' }))
            else
              setErrors((prev) => ({
                ...prev,
                course: 'Please select a course.',
              }))
          }}
          error={errors.course}
        />

        {/* Preferred Time Slot */}
        <PreferredTimeSlot
          date={formData.date}
          setDate={(d) => {
            setFormData((prev) => ({ ...prev, date: d }))
            if (d) setErrors((prev) => ({ ...prev, date: '' }))
            else
              setErrors((prev) => ({ ...prev, date: 'Please select a date.' }))
          }}
          time={formData.time}
          setTime={(t) => {
            setFormData((prev) => ({ ...prev, time: t }))
            if (t) setErrors((prev) => ({ ...prev, time: '' }))
            else
              setErrors((prev) => ({ ...prev, time: 'Please select a time.' }))
          }}
          errorDate={errors.date}
          errorTime={errors.time}
        />

        <button
          type="submit"
          className="bg-gradient-blue-button mt-4 xs:mt-[30px] px-4 py-2.5 xs:py-3 md:py-4 hover:scale-95 flex justify-center items-center"
          disabled={isLoading}
        >
          {isLoading ? (
            <div className="w-6 h-6 border-[3.5px] border-t-transparent border-white rounded-full animate-spin"></div>
          ) : (
            'Submit'
          )}
        </button>
      </form>

      {/* Success Popup */}
      {showSuccess && submittedData && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm px-4 animate-fade-in">
          <DemoSuccessPage
            onClose={handleCloseSuccess}
            selectedCourse={submittedData.course}
            selectedDateTime={submittedData.datetime}
          />
        </div>
      )}
    </>
  )
}

export default BookaDemoForm
