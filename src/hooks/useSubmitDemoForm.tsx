import { useState } from 'react'
import axios, { AxiosError } from 'axios'

interface DemoFormData {
  firstname: string
  email: string
  course: string
  time_slot_choice: string
  custom_date: string
}

interface SubmitResponse {
  id: number
  attributes: any
}

interface SubmitDemoFormHook {
  submitForm: (formData: DemoFormData) => Promise<void>
  loading: boolean
  error: string | null
  successData: SubmitResponse | null
}

const useSubmitDemoForm = (): SubmitDemoFormHook => {
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<string | null>(null)
  const [successData, setSuccessData] = useState<SubmitResponse | null>(null)

  const submitForm = async (formData: DemoFormData): Promise<void> => {
    setLoading(true)
    setError(null)
    setSuccessData(null)

    const payload = {
      data: formData,
    }

    try {
      const res = await axios.post<SubmitResponse>(
        `${process.env.NEXT_PUBLIC_STRAPI_URL}/demo-forms`,
        payload,
        {
          headers: {
            'Content-Type': 'application/json',
            ...(process.env.NEXT_PUBLIC_API_TOKEN && {
              Authorization: `Bearer ${process.env.NEXT_PUBLIC_API_TOKEN}`,
            }),
          },
        },
      )
      setSuccessData(res.data)
    } catch (err) {
      const axiosError = err as AxiosError
      const message =
        axiosError.response?.data &&
        typeof axiosError.response.data === 'object'
          ? JSON.stringify(axiosError.response.data)
          : axiosError.message

      setError(message)
    } finally {
      setLoading(false)
    }
  }

  return { submitForm, loading, error, successData }
}

export default useSubmitDemoForm
