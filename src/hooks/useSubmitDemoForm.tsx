import { useState, useCallback, useEffect } from 'react'
import axios, { AxiosError } from 'axios'

// Types
export interface FormData {
  name: string
  phone: string
  email: string
  course: string | null
  date: Date | null
  time: string | null
}

interface DemoFormData {
  name: string
  email: string
  phone: string
  course: string
  preferredDate: string
  preferredTime: string
  demostatus?: string
}

interface StrapiResponse {
  data: {
    id: number
    attributes: {
      form: DemoFormData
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

export interface SubmittedData {
  course: string
  datetime: string
}

interface UseSubmitDemoFormReturn {
  // Form state
  formData: FormData
  errors: { [key: string]: string }
  showSuccess: boolean
  submittedData: SubmittedData | null

  // Form actions
  updateField: (field: keyof FormData, value: any) => void
  handleSubmit: (e: React.FormEvent) => Promise<void>
  handleCloseSuccess: () => void

  // API state
  loading: boolean
  apiError: string | null
  successData: StrapiResponse | null
}

// Course mapping constant
const COURSE_MAPPING: { [key: string]: string } = {
  'FRONTEND DEVELOPMENT': 'Frontend Development',
  'BACKEND DEVELOPMENT': 'Backend Development',
  'FULL STACK DEVELOPMENT': 'Full Stack Development',
  'MOBILE DEVELOPMENT': 'Mobile Development',
  'DATA SCIENCE': 'Data Science',
  'UI/UX DESIGN': 'UI/UX Design',
}

const useSubmitDemoForm = (): UseSubmitDemoFormReturn => {
  // Form state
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
  const [submittedData, setSubmittedData] = useState<SubmittedData | null>(null)

  // API state
  const [loading, setLoading] = useState<boolean>(false)
  const [apiError, setApiError] = useState<string | null>(null)
  const [successData, setSuccessData] = useState<StrapiResponse | null>(null)

  // Validation function
  const validate = useCallback((): { [key: string]: string } => {
    const newErrors: { [key: string]: string } = {}

    if (!formData.name.trim()) newErrors.name = 'Name is required.'

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required.'
    } else if (!/^\d{10}$/.test(formData.phone)) {
      newErrors.phone = 'Phone number must be 10 digits.'
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email (e.g., name@example.com).'
    }

    if (!formData.course) newErrors.course = 'Please select a course.'
    if (!formData.date) newErrors.date = 'Please select a date.'
    if (!formData.time) newErrors.time = 'Please select a time.'

    return newErrors
  }, [formData])

  // Update field with validation
  const updateField = useCallback((field: keyof FormData, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }))

    // Real-time validation for the updated field
    setErrors((prev) => {
      const newErrors = { ...prev }

      switch (field) {
        case 'name':
          if (value.trim()) {
            delete newErrors.name
          } else {
            newErrors.name = 'Name is required.'
          }
          break

        case 'phone':
          if (!value) {
            newErrors.phone = 'Phone number is required.'
          } else if (!/^\d{10}$/.test(value)) {
            newErrors.phone = 'Phone number must be 10 digits.'
          } else {
            delete newErrors.phone
          }
          break

        case 'email':
          if (!value.trim()) {
            newErrors.email = 'Email is required.'
          } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
            newErrors.email =
              'Please enter a valid email (e.g., name@example.com).'
          } else {
            delete newErrors.email
          }
          break

        case 'course':
          if (value) {
            delete newErrors.course
          } else {
            newErrors.course = 'Please select a course.'
          }
          break

        case 'date':
          if (value) {
            delete newErrors.date
          } else {
            newErrors.date = 'Please select a date.'
          }
          break

        case 'time':
          if (value) {
            delete newErrors.time
          } else {
            newErrors.time = 'Please select a time.'
          }
          break
      }

      return newErrors
    })
  }, [])

  // Submit form to API
  const submitToAPI = async (apiData: Partial<DemoFormData>): Promise<void> => {
    setLoading(true)
    setApiError(null)
    setSuccessData(null)

    try {
      const payload = {
        data: {
          form: {
            name: apiData.name || '',
            email: apiData.email || '',
            phone: apiData.phone || '',
            course: apiData.course || 'Frontend Development',
            preferredDate:
              apiData.preferredDate || new Date().toISOString().split('T')[0],
            preferredTime: apiData.preferredTime || '09:00',
            demostatus: 'Pending',
          },
        },
      }

      console.log('Sending payload to Strapi:', payload)

      const response = await axios.post<StrapiResponse>(
        `${process.env.NEXT_PUBLIC_STRAPI_URL}/api/demo-requests`,
        payload,
        {
          headers: {
            'Content-Type': 'application/json',
          },
        },
      )

      console.log('Success response:', response.data)
      setSuccessData(response.data)
    } catch (err) {
      const axiosError = err as AxiosError<StrapiError>

      if (axiosError.response?.data?.error) {
        const strapiError = axiosError.response.data.error
        setApiError(
          strapiError.message || 'An error occurred while submitting the form',
        )

        console.error('Strapi Error Details:', {
          status: strapiError.status,
          name: strapiError.name,
          message: strapiError.message,
          details: strapiError.details,
        })

        if (strapiError.details && strapiError.details.errors) {
          console.error('Field errors:', strapiError.details.errors)
        }
      } else if (axiosError.message) {
        setApiError(axiosError.message)
      } else {
        setApiError('An unexpected error occurred')
      }
    } finally {
      setLoading(false)
    }
  }

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent): Promise<void> => {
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

        // Map course name
        const mappedCourse =
          COURSE_MAPPING[formData.course.toUpperCase()] || formData.course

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
        await submitToAPI(apiData)
      } catch (error) {
        console.error('Form submission error:', error)
      }
    }
  }

  // Handle closing success modal
  const handleCloseSuccess = useCallback(() => {
    setShowSuccess(false)
    setSubmittedData(null)
    setApiError(null)
    setSuccessData(null)
  }, [])

  // Effect to handle successful submission
  useEffect(() => {
    if (successData && !apiError) {
      const displayDate =
        formData.date?.toLocaleDateString() || new Date().toLocaleDateString()
      const datetimeString = `${displayDate} / ${formData.time || '09:00'}`

      setSubmittedData({
        course: formData.course || 'Frontend Development',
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
  }, [successData, apiError, formData.date, formData.time, formData.course])

  // Effect to show API errors
  useEffect(() => {
    if (apiError) {
      alert(`Error: ${apiError}`)
    }
  }, [apiError])

  return {
    // Form state
    formData,
    errors,
    showSuccess,
    submittedData,

    // Form actions
    updateField,
    handleSubmit,
    handleCloseSuccess,

    // API state
    loading,
    apiError,
    successData,
  }
}

export default useSubmitDemoForm
