'use client'
import React, { useEffect, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { toast } from 'react-toastify'
import axios, { AxiosError } from 'axios'

// Define types for the form data
export interface FormData {
  name: string
  email: string
  phone: string
  company: string
  service: string[]
  description: string
  referral: string[]
  customService: string
  fileName?: string
  fileData?: File
}

export interface Errors {
  name?: string
  email?: string
  phone?: string
  company?: string
  service?: string
  fileName?: string
  [key: string]: string | undefined
}

interface WindowSize {
  width: number
  height: number
}

type FormStep = 'contact-details' | 'services' | 'project-info' | 'confirmation'

interface StrapiResponse {
  data: {
    id: number
    attributes: {
      name: string
      email: string
      phoneNumber: number
      clientType: string
      companyName: string
      projectType: string[]
      projectBrief?: number
      source: string[]
      createdAt: string
      updatedAt: string
      publishedAt: string | null
    }
  }
}

interface StrapiError {
  error: {
    status: number
    name: string
    message: string
    details?: any
  }
}

export const useRequestCall = () => {
  const router = useRouter()
  const searchParams = useSearchParams()

  const urlStep = (searchParams?.get('step') as FormStep) || 'contact-details'
  const [currentStep, setCurrentStep] = useState<FormStep>(urlStep)
  const [showConfetti, setShowConfetti] = useState<boolean>(false)
  const [isNavigating, setIsNavigating] = useState<boolean>(false)
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false)
  const [apiError, setApiError] = useState<string | null>(null)

  const [windowSize, setWindowSize] = useState<WindowSize>({
    width: typeof window !== 'undefined' ? window.innerWidth : 0,
    height: typeof window !== 'undefined' ? window.innerHeight : 0,
  })

  // Initialize form data from sessionStorage if available
  const [formData, setFormData] = useState<FormData>(() => {
    if (typeof window !== 'undefined') {
      const savedData = sessionStorage.getItem('requestCallFormData')
      if (savedData) {
        try {
          const parsed = JSON.parse(savedData)
          // Don't restore file data
          delete parsed.fileData
          return {
            name: parsed.name || '',
            email: parsed.email || '',
            phone: parsed.phone || '',
            company: parsed.company || '',
            service: parsed.service || [],
            description: parsed.description || '',
            referral: parsed.referral || [],
            customService: parsed.customService || '',
            fileName: parsed.fileName || undefined,
          }
        } catch (e) {
          console.error('Error parsing saved form data:', e)
        }
      }
    }

    return {
      name: '',
      email: '',
      phone: '',
      company: '',
      service: [],
      description: '',
      referral: [],
      customService: '',
    }
  })

  const [errors, setErrors] = useState<Errors>({})

  // Save form data to sessionStorage whenever it changes
  useEffect(() => {
    if (typeof window !== 'undefined' && currentStep !== 'confirmation') {
      // Create a copy without file data
      const dataToSave = { ...formData }
      delete dataToSave.fileData
      sessionStorage.setItem('requestCallFormData', JSON.stringify(dataToSave))
    }
  }, [formData, currentStep])

  // Clear sessionStorage
  const clearSavedData = () => {
    if (typeof window !== 'undefined') {
      sessionStorage.removeItem('requestCallFormData')
    }
  }

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const newUrl = new URL(window.location.href)
      newUrl.searchParams.set('step', currentStep)
      router.replace(newUrl.toString(), { scroll: false })
    }
  }, [currentStep, router])

  useEffect(() => {
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      })
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const validateCurrentStep = (): boolean => {
    const newErrors: Errors = {}
    let isValid = true

    if (currentStep === 'contact-details') {
      if (!formData.name) {
        newErrors.name = 'Name is required'
        isValid = false
      }
      if (!formData.email) {
        newErrors.email = 'Email is required'
        isValid = false
      } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
        newErrors.email = 'Invalid email format'
        isValid = false
      }
      if (!formData.phone) {
        newErrors.phone = 'Phone is required'
        isValid = false
      } else if (!/^\d{10}$/.test(formData.phone)) {
        newErrors.phone = 'Phone must be 10 digits'
        isValid = false
      }
      if (!formData.company) {
        newErrors.company = 'Company is required'
        isValid = false
      }
    }

    if (currentStep === 'services') {
      if (formData.service.length === 0) {
        toast.error('Please select at least one service')
        isValid = false
      }
    }

    if (currentStep === 'project-info') {
      if (!formData.fileName && !formData.fileData) {
        toast.error('Please upload a file')
        isValid = false
      }
    }

    setErrors(newErrors)
    return isValid
  }

  const goToNextStep = () => {
    if (!validateCurrentStep()) {
      return
    }

    const steps: FormStep[] = [
      'contact-details',
      'services',
      'project-info',
      'confirmation',
    ]
    const currentIndex = steps.indexOf(currentStep)
    if (currentIndex < steps.length - 1) {
      setCurrentStep(steps[currentIndex + 1])
    }
  }

  const goToPreviousStep = () => {
    const steps: FormStep[] = [
      'contact-details',
      'services',
      'project-info',
      'confirmation',
    ]
    const currentIndex = steps.indexOf(currentStep)

    if (currentIndex > 0) {
      setCurrentStep(steps[currentIndex - 1])
    }
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target

    // Special handling for phone to ensure only numbers
    if (name === 'phone') {
      const numericValue = value.replace(/\D/g, '').slice(0, 10)
      setFormData({
        ...formData,
        [name]: numericValue,
      })
    } else {
      setFormData({
        ...formData,
        [name]: value,
      })
    }

    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: '',
      })
    }
  }

  const handleServiceSelect = (service: string) => {
    // Only allow one service selection since Strapi expects a single string
    setFormData((prev) => ({
      ...prev,
      service: prev.service.includes(service) ? [] : [service],
    }))

    if (errors.service) {
      setErrors((prev) => ({
        ...prev,
        service: '',
      }))
    }
  }

  const handleReferralChange = (source: string) => {
    // Only allow one referral source since Strapi expects a single string
    setFormData({
      ...formData,
      referral: formData.referral.includes(source) ? [] : [source],
    })
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setFormData({
        ...formData,
        fileName: file.name,
        fileData: file,
      })

      if (errors.fileName) {
        setErrors((prev) => ({
          ...prev,
          fileName: '',
        }))
      }
    }
  }

  const uploadFile = async (file: File): Promise<number | null> => {
    try {
      const formData = new FormData()
      formData.append('files', file)

      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_STRAPI_URL}/api/upload`,
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        },
      )

      if (response.data && response.data[0]) {
        return response.data[0].id
      }
      return null
    } catch (error) {
      console.error('File upload error:', error)
      return null
    }
  }

  const submitToStrapi = async () => {
    try {
      // Upload file first if exists
      let fileId = null
      if (formData.fileData) {
        fileId = await uploadFile(formData.fileData)
        if (!fileId) {
          throw new Error('Failed to upload file')
        }
      }

      // Map services to Strapi project types
      const projectTypeMapping: { [key: string]: string } = {
        Development: 'Website Development',
        'Web Design': 'UI/UX Design',
        Marketing: 'Branding',
        Other: 'Not Sure Yet',
      }

      // Get the first selected service and map it
      const selectedProjectType = formData.service[0] || 'Not Sure Yet'
      const mappedProjectType =
        projectTypeMapping[selectedProjectType] || 'Not Sure Yet'

      // Get the first referral source (since Strapi expects a single string)
      const selectedSource = formData.referral[0] || 'Other'

      // Map form data to Strapi schema
      const payload = {
        data: {
          name: formData.name,
          email: formData.email,
          phoneNumber: parseInt(formData.phone), // Convert to number
          clientType: 'Company', // Use 'Company' or 'Individual' based on your logic
          companyName: formData.company,
          projectType: mappedProjectType, // Single string, not array
          projectBrief: fileId, // The uploaded file ID
          source: selectedSource, // Single string, not array
        },
      }

      console.log('Submitting to Strapi:', payload)

      const response = await axios.post<StrapiResponse>(
        `${process.env.NEXT_PUBLIC_STRAPI_URL}/api/request-a-calls`,
        payload,
        {
          headers: {
            'Content-Type': 'application/json',
          },
        },
      )

      console.log('Success response:', response.data)
      return response.data
    } catch (err) {
      const axiosError = err as AxiosError<StrapiError>

      if (axiosError.response?.data?.error) {
        const strapiError = axiosError.response.data.error
        console.error('Strapi Error:', {
          status: strapiError.status,
          name: strapiError.name,
          message: strapiError.message,
          details: strapiError.details,
        })

        // Throw user-friendly error
        if (strapiError.message.includes('phoneNumber')) {
          throw new Error('Invalid phone number format')
        } else if (strapiError.message.includes('email')) {
          throw new Error('Invalid email format')
        } else {
          throw new Error(strapiError.message || 'Failed to submit form')
        }
      } else if (axiosError.message) {
        throw new Error(axiosError.message)
      } else {
        throw new Error('An unexpected error occurred')
      }
    }
  }

  const handleSubmit = async () => {
    if (!validateCurrentStep()) {
      return
    }

    setIsSubmitting(true)
    setApiError(null)

    try {
      await submitToStrapi()

      // Success! Show confetti and move to confirmation
      setShowConfetti(true)
      setCurrentStep('confirmation')

      // Clear saved form data on successful submission
      clearSavedData()

      // Show confetti for 3 seconds
      await new Promise((resolve) => setTimeout(resolve, 3000))

      // Start navigation process
      setIsNavigating(true)

      // Add a slight delay before actual navigation for smooth transition
      await new Promise((resolve) => setTimeout(resolve, 1000))

      // Navigate to home
      router.push('/')

      // Keep confetti visible during the transition
      await new Promise((resolve) => setTimeout(resolve, 500))

      setShowConfetti(false)
      setIsNavigating(false)
    } catch (error) {
      console.error('Submission error:', error)
      setApiError(
        error instanceof Error ? error.message : 'Failed to submit form',
      )
      toast.error(
        error instanceof Error ? error.message : 'Failed to submit form',
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleGoToHome = async () => {
    setIsNavigating(true)
    setShowConfetti(false)

    // Clear saved data when going home from confirmation
    clearSavedData()

    await new Promise((resolve) => setTimeout(resolve, 300))

    router.push('/')
    setIsNavigating(false)
  }

  return {
    formData,
    errors,
    currentStep,
    isSubmitting,
    apiError,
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
    setFormData,
    setShowConfetti,
  }
}
