'use client'

import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import Logo from './Logo'

gsap.registerPlugin(useGSAP)

interface PageLoaderProps {
  onComplete?: () => void
}

const PageLoader = ({ onComplete }: PageLoaderProps) => {
  const loaderRef = useRef(null)
  const logoRef = useRef(null)

  useGSAP(
    () => {
      const tl = gsap.timeline({
        onComplete: () => {
          if (onComplete) onComplete()
        },
      })

      // Set initial state - logo starts visible to avoid blank screen
      gsap.set(logoRef.current, {
        opacity: 0.3,
      })

      // Quick fade in
      tl.to(logoRef.current, {
        opacity: 1,
        duration: 0.4,
        ease: 'power2.out',
      })

      // Very short hold
      tl.to({}, { duration: 0.3 })

      // Quick fade out
      tl.to(logoRef.current, {
        opacity: 0,
        duration: 0.3,
        ease: 'power2.in',
      })

      // Fade out entire loader
      tl.to(
        loaderRef.current,
        {
          opacity: 0,
          duration: 0.2,
          ease: 'power2.inOut',
          onComplete: () => {
            gsap.set(loaderRef.current, { display: 'none' })
          },
        },
        '-=0.1',
      )
    },
    { scope: loaderRef },
  )

  return (
    <div
      ref={loaderRef}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-white"
    >
      <div ref={logoRef} className="opacity-0">
        <Logo />
      </div>
    </div>
  )
}

export default PageLoader
