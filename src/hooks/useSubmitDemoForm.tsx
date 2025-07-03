import { useState } from 'react'
import axios, { AxiosError } from 'axios'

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

interface SubmitDemoFormHook {
  submitForm: (formData: Partial<DemoFormData>) => Promise<void>
  loading: boolean
  error: string | null
  successData: StrapiResponse | null
  resetState: () => void
}

const useSubmitDemoForm = (): SubmitDemoFormHook => {
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<string | null>(null)
  const [successData, setSuccessData] = useState<StrapiResponse | null>(null)

  const resetState = () => {
    setError(null)
    setSuccessData(null)
    setLoading(false)
  }

  const submitForm = async (formData: Partial<DemoFormData>): Promise<void> => {
    setLoading(true)
    setError(null)
    setSuccessData(null)

    try {
      // Prepare the payload according to Strapi v4 format with component
      const payload = {
        data: {
          form: {
            // Nested under 'form' as per your component structure
            name: formData.name || '',
            email: formData.email || '',
            phone: formData.phone || '',
            course: formData.course || 'Frontend Development',
            preferredDate:
              formData.preferredDate || new Date().toISOString().split('T')[0],
            preferredTime: formData.preferredTime || '09:00',
            demostatus: 'Pending', // lowercase as in your schema
          },
        },
      }

      // Log payload for debugging
      console.log('Sending payload to Strapi:', payload)

      const response = await axios.post<StrapiResponse>(
        `${process.env.NEXT_PUBLIC_STRAPI_URL}/api/demo-requests`, // Updated endpoint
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
        setError(
          strapiError.message || 'An error occurred while submitting the form',
        )

        // Log detailed error for debugging
        console.error('Strapi Error Details:', {
          status: strapiError.status,
          name: strapiError.name,
          message: strapiError.message,
          details: strapiError.details,
        })

        // Log field-specific errors if any
        if (strapiError.details && strapiError.details.errors) {
          console.error('Field errors:', strapiError.details.errors)
        }
      } else if (axiosError.message) {
        setError(axiosError.message)
      } else {
        setError('An unexpected error occurred')
      }
    } finally {
      setLoading(false)
    }
  }

  return { submitForm, loading, error, successData, resetState }
}

export default useSubmitDemoForm
