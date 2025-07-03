'use client'
import { useState } from 'react'
import axios, { AxiosError } from 'axios'

type FormData = {
  name: string
  mobile: string
  email: string
  message: string
}

type FormErrors = {
  name: string
  mobile: string
  email: string
  message: string
}

interface StrapiResponse {
  data: {
    id: number
    attributes: FormData & {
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

const useContactUsForm = () => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    mobile: '',
    email: '',
    message: '',
  })

  const [errors, setErrors] = useState<FormErrors>({
    name: '',
    mobile: '',
    email: '',
    message: '',
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [apiError, setApiError] = useState<string | null>(null)

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target

    if (name === 'mobile') {
      const numericValue = value.replace(/\D/g, '').slice(0, 10)
      setFormData((prev) => ({ ...prev, [name]: numericValue }))

      if (errors.mobile) {
        setErrors((prev) => ({ ...prev, mobile: '' }))
      }
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }))

      if (errors[name as keyof FormErrors]) {
        setErrors((prev) => ({ ...prev, [name]: '' }))
      }
    }
  }

  const validateForm = (): boolean => {
    let isValid = true
    const newErrors: FormErrors = {
      name: '',
      mobile: '',
      email: '',
      message: '',
    }

    // Name validation
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required'
      isValid = false
    }

    // Mobile validation
    if (!formData.mobile.trim()) {
      newErrors.mobile = 'Mobile number is required'
      isValid = false
    } else if (formData.mobile.length !== 10) {
      newErrors.mobile = 'Mobile number must be 10 digits'
      isValid = false
    }

    // Email validation
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
      isValid = false
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email format'
      isValid = false
    }

    // Message validation (optional but recommended)
    if (!formData.message.trim()) {
      newErrors.message = 'Message is required'
      isValid = false
    }

    setErrors(newErrors)
    return isValid
  }

  const submitToStrapi = async () => {
    try {
      // Prepare payload for Strapi
      // Note: The field name in Strapi is 'phone_number' but the form uses 'mobile'
      const payload = {
        data: {
          name: formData.name,
          mobile: parseInt(formData.mobile), // Convert to number as per Strapi schema
          email: formData.email,
          message: formData.message, // Map 'message' to 'description' as per Strapi schema
        },
      }

      console.log('Submitting to Strapi:', payload)

      const response = await axios.post<StrapiResponse>(
        `${process.env.NEXT_PUBLIC_STRAPI_URL}/api/contact-uses`, // Note: plural form for Strapi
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

        // Set user-friendly error message
        if (strapiError.message.includes('phone_number')) {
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    const isValid = validateForm()
    if (!isValid) return

    setIsSubmitting(true)
    setApiError(null)

    try {
      await submitToStrapi()

      // Success! Reset form and show success message
      setFormData({ name: '', mobile: '', email: '', message: '' })
      setErrors({ name: '', mobile: '', email: '', message: '' })
      setIsSuccess(true)

      // Auto-hide success message after 5 seconds
      setTimeout(() => {
        setIsSuccess(false)
      }, 5000)
    } catch (error) {
      console.error('Submission error:', error)
      setApiError(
        error instanceof Error ? error.message : 'Failed to submit form',
      )

      // Show error alert
      if (error instanceof Error) {
        alert(`Error: ${error.message}`)
      }
    } finally {
      setIsSubmitting(false)
    }
  }

  const resetForm = () => {
    setFormData({ name: '', mobile: '', email: '', message: '' })
    setErrors({ name: '', mobile: '', email: '', message: '' })
    setIsSuccess(false)
    setApiError(null)
  }

  return {
    formData,
    errors,
    isSubmitting,
    isSuccess,
    apiError,
    handleChange,
    handleSubmit,
    resetForm,
  }
}

export default useContactUsForm
