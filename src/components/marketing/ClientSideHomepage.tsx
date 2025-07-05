'use client'
import { useState, useEffect } from 'react'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import PageLoader from '@/components/common/PageLoader'

const ClientSideHomepage = () => {
  const [isLoading, setIsLoading] = useState(true)
  const [isLoaderComplete, setIsLoaderComplete] = useState(false)

  useEffect(() => {
    // Preload critical resources
    const preloadImages = [
      '/images/left-vector.png',
      '/images/right-vector.png',
      '/images/svg/js-icon.svg',
      '/images/svg/tailwind-css.svg',
    ]

    preloadImages.forEach((src) => {
      const img = new Image()
      img.src = src
    })
  }, [])

  const handleLoaderComplete = () => {
    setIsLoaderComplete(true)
    setIsLoading(false)
  }

  return (
    <>
      {isLoading && <PageLoader onComplete={handleLoaderComplete} />}

      <div
        style={{
          opacity: isLoading ? 0 : 1,
          visibility: isLoading ? 'hidden' : 'visible',
          transition: 'opacity 0.2s ease',
        }}
      >
        <ToastContainer />
      </div>
    </>
  )
}

export default ClientSideHomepage
