'use client'
import React, { useEffect, useRef } from 'react'
import Dock from '../hover-ui/Dock'
import gsap from 'gsap'
import {
  FacebookIcon,
  InstagramIcon,
  LinkdhinIcon,
  TwitterIcon,
  WhatappIcon,
  YoutubeIcon,
} from '@/components/Common/Icons'

const SocialLinks = () => {
  // Create refs for animation
  const headingRef = useRef(null)
  const dockRef = useRef<HTMLDivElement>(null)
  const mobileContainerRef = useRef<HTMLDivElement>(null)

  // Create an array of social media data
  const socialData = [
    {
      name: 'Facebook',
      icon: FacebookIcon,
      url: 'https://www.facebook.com/profile.php?id=61572956934556',
      label: 'Visit us on Facebook',
    },
    {
      name: 'Instagram',
      icon: InstagramIcon,
      url: 'https://www.instagram.com/innovaft.co/',
      label: 'Follow us on Instagram',
    },
    {
      name: 'LinkedIn',
      icon: LinkdhinIcon,
      url: 'https://www.linkedin.com/company/innovaft',
      label: 'Connect with us on LinkedIn',
    },
    {
      name: 'Twitter',
      icon: TwitterIcon,
      url: 'https://x.com/InnovaftCo',
      label: 'Follow us on Twitter',
    },
    {
      name: 'YouTube',
      icon: YoutubeIcon,
      url: 'https://youtube.com/@innovaft?si=1xZ7PIJpeCXPVmX8',
      label: 'Subscribe to our YouTube channel',
    },
    {
      name: 'WhatsApp',
      icon: WhatappIcon,
<<<<<<< HEAD:src/components/common/SocialLinks.tsx
      url: "https://wa.me/919114244000",
      label: "Chat with us on WhatsApp",
=======
      url: 'https://wa.me/919512844000',
      label: 'Chat with us on WhatsApp',
>>>>>>> 2aea82b45835bc64348b1f8b4517730a3320670c:src/components/Common/SocialLinks.tsx
    },
  ]

  // Map the social data to the format expected by the Dock component
  const dockItems = socialData.map((social) => {
    const Icon = social.icon
    return {
      icon: (
        <div className="w-9 h-9">
          <Icon />
        </div>
      ),
      label: social.label,
      onClick: () => window.open(social.url, '_blank'),
      className: 'bg-white',
    }
  })

  // GSAP animation synchronized with ComingSoon component
  useEffect(() => {
    // Set initial states
    gsap.set(headingRef.current, { opacity: 0, y: 30 })
    gsap.set(dockRef.current, { opacity: 0, y: 60 })
    gsap.set(mobileContainerRef.current, { opacity: 0, y: 60 })

    // Get all dock icons (if we want to animate them individually)
    if (!dockRef.current || !mobileContainerRef.current) return
    const dockIcons = dockRef.current.querySelectorAll('.w-9')
    const mobileIcons = mobileContainerRef.current.querySelectorAll(
      '.social-icon',
    )

    gsap.set(dockIcons, { scale: 0, opacity: 0 })
    gsap.set(mobileIcons, { scale: 0, opacity: 0 })

    // Create timeline for sequential animation
    // Using a direct timeline with reduced delay
    const tl = gsap.timeline({
      delay: 0.5, // Significantly reduced delay for quicker appearance
    })

    // Animate heading first
    tl.to(headingRef.current, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: 'expo.inOut',
    })

    // Then animate dock container
    tl.to(
      dockRef.current,
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'expo.inOut',
      },
      '-=0.3',
    )

    // Animate mobile container
    tl.to(
      mobileContainerRef.current,
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'expo.inOut',
      },
      '-=1',
    )

    // Then animate each icon with stagger (from the first component)
    tl.to(
      dockIcons,
      {
        scale: 1,
        opacity: 1,
        stagger: 0.1,
        duration: 1,
        ease: 'elastic.out(1,0.4)',
      },
      '-=0.5',
    )

    // Animate mobile icons
    tl.to(
      mobileIcons,
      {
        scale: 1,
        opacity: 1,
        stagger: 0.1,
        duration: 1.2,
        ease: 'elastic.out(1,0.4)',
      },
      '-=1.2',
    )

    return () => {
      tl.kill()
    }
  }, [])

  return (
    <div className="max-w-[400px] w-full mx-auto mt-5 sm:mt-8">
      <h4
        ref={headingRef}
        className="text-[26px] text-black text-center mb-3 font-alata opacity-0"
      >
        Follow Us
      </h4>

      {/* Desktop version with Dock */}
      <div
        ref={dockRef}
        className="h-[68px] items-center justify-center relative opacity-0 hidden sm:flex"
      >
        <Dock
          items={dockItems}
          panelHeight={68}
          baseItemSize={36}
          magnification={55}
          distance={70}
          dockHeight={68}
          className="w-9"
        />
      </div>

      {/* Mobile version with simple grid */}
      <div
        ref={mobileContainerRef}
        className="flex flex-wrap justify-center gap-4 opacity-0 sm:hidden"
      >
        {socialData.map((social, index) => {
          const Icon = social.icon
          return (
            <div
              key={index}
              className="social-icon"
              onClick={() => window.open(social.url, '_blank')}
            >
              <div className="min-w-9 min-h-9 max-w-9 max-h-9 w-9 h-9 bg-white rounded-full flex items-center justify-center">
                <Icon />
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default SocialLinks
