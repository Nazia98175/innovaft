'use client'
import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { SplitText } from 'gsap/SplitText'
import { clienttestimonials } from '../common/Helper'
gsap.registerPlugin(useGSAP, SplitText)

type DescHeight = {
  height: number
}

// Function to get initials from name
const getInitials = (name: string): string => {
  const words = name.trim().split(' ')
  if (words.length >= 2) {
    return `${words[0][0]}${words[words.length - 1][0]}`.toUpperCase()
  }
  return name.slice(0, 2).toUpperCase()
}

const Feedback = () => {
  const container = useRef<HTMLParagraphElement | null>(null)

  const [projects, setProjects] = useState(100)
  const [clients, setClients] = useState(500)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [descHeight, setDescheight] = useState<DescHeight[]>([])

  useEffect(() => {
    const interval1 = setInterval(() => {
      setProjects((prev) => prev + 10)
      setClients((prev) => prev + 22)
    }, 5000)

    const testimonialInterval = setInterval(() => {
      setCurrentIndex(
        (prevIndex) => (prevIndex + 1) % clienttestimonials.length,
      )
    }, 5000)

    return () => {
      clearInterval(interval1)
      clearInterval(testimonialInterval)
    }
  }, [])

  const current = clienttestimonials[currentIndex]

  useGSAP(() => {
    const height: any = []
    clienttestimonials.forEach((element, i) => {
      new SplitText(`#desc-text-${i}`, {
        type: 'lines',
        mask: 'lines',
        linesClass: `line-${i}`,
      })
      gsap.set(`#desc-text-${i} .line-${i}`, {
        y: '100%',
      })

      const elementDim = document
        .querySelector(`#desc-text-${i}`)
        ?.getBoundingClientRect()
      height.push({ height: elementDim?.height })
    })
    setDescheight(height)
  })

  useGSAP(
    () => {
      if (currentIndex == clienttestimonials.length - 1) {
        gsap.set('#title-text-wrapper', {
          y: 26,
          duration: 0,
          delay: 0.7,
        })
      }
      gsap.to('#title-text-wrapper', {
        y: -26 * currentIndex,
        duration: 0.7,
      })

      if (currentIndex == clienttestimonials.length - 1) {
        gsap.set('#desc-text-wrapper', {
          y: 37,
          duration: 0,
          delay: 0.4,
        })
      }

      let y = 0
      for (let index = 0; index < descHeight.length; index++) {
        if (index < currentIndex) {
          y = y + descHeight[index]?.height
        }
      }

      gsap.to('#desc-text-wrapper', {
        y: -y,
        duration: 0.4,
      })
      gsap.to('#review-img-box', {
        scale: 0,
        duration: 0.3,
        onComplete: () => {
          gsap.to('#review-img-box', {
            scale: 1,
            duration: 0.6,
          })
        },
      })
      for (let index = 0; index < clienttestimonials.length; index++) {
        if (index == currentIndex) {
          gsap.to(`#desc-text-${index} .line-${index}`, {
            y: '0%',
            delay: 0.3,
            duration: 0.3,
          })
        } else {
          gsap.to(`#desc-text-${index} .line-${index}`, {
            duration: 0.4,
            y: '100%',
          })
        }
      }
    },

    { dependencies: [currentIndex], scope: container },
  )

  return (
    <div id="testimonials" className="relative">
      <Image
        src="/images/testimonial-vector.png"
        alt="vector"
        width={307}
        height={356}
        className="absolute z-0 -top-20"
      />
      <section
        ref={container}
        className="bg-transparent max-md:pb-4 pt-12 md:py-20 px-4 font-poppins relative overflow-visible z-10 max-w-[1184px] mx-auto"
      >
        <div className="flex justify-between gap-3 sm:gap-4 flex-col lg:flex-row">
          {/* Testimonial Card */}
          <div className="bg-white h-[220px] relative shadow-[0px_2px_24px_0px_#00000014] rounded-xl max-w-full lg:max-w-[558px] w-full flex flex-col space-y-3 transition duration-500 ease-in-out">
            <div
              className={`absolute flex flex-col space-y-3 p-3 md:p-6 top-0 left-0 w-full h-full`}
            >
              <div className="flex items-center space-x-3">
                <div
                  id="review-img-box"
                  className="flex justify-center items-center space-y-3"
                >
                  {/* Initial Avatar with Theme Gradient */}
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-darkprimary to-[#3A5AFF] flex items-center justify-center text-white font-semibold text-lg">
                    {getInitials(clienttestimonials[currentIndex].name)}
                  </div>
                </div>
                <div className="text-[22px] font-medium text-mattBlack leading-[120%]">
                  <div className="flex items-center space-x-2">
                    <div
                      className={`h-[26px] flex items-center overflow-hidden`}
                    >
                      <div
                        id="title-text-wrapper"
                        className="flex my-auto gap-0 flex-col"
                      >
                        {clienttestimonials.map((obj, idx) => (
                          <p
                            key={idx}
                            id={`title-text-${idx}`}
                            className={`flex items-center gap-2`}
                          >
                            {obj.name}
                            <Image
                              src="/images/svg/verify-icon.svg"
                              alt="verify-icon"
                              width={16}
                              height={16}
                            />
                          </p>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div
                style={{ minHeight: descHeight[currentIndex]?.height + 'px' }}
                className="overflow-hidden"
              >
                <div id="desc-text-wrapper" className="flex my-auto flex-col">
                  {clienttestimonials.map((obj, idx) => (
                    <p
                      key={idx}
                      id={`desc-text-${idx}`}
                      className={`text-sm md:text-base text-shadeGrey font-normal leading-[1.5]`}
                    >
                      {obj.quote}
                    </p>
                  ))}
                </div>
              </div>

              <div className="flex text-yellow-500 space-x-1">
                {Array.from({ length: current.rating }).map((_, i) => (
                  <Image
                    key={i}
                    src="/images/svg/star-icon.svg"
                    alt="star"
                    width={16}
                    height={16}
                  />
                ))}
              </div>
            </div>
          </div>
          <div className="flex gap-3 sm:gap-4 w-full">
            {/* Stats: Projects Delivered */}
            <div className="bg-white shadow-[0px_2px_24px_0px_#00000014] rounded-xl p-3 sm:p-6 max-w-full w-full flex flex-col justify-center items-center text-center">
              <h3 className="text-3xl sm:text-[32px] md:text-[40px] italic lg:text-5xl font-semibold text-mattBlack leading-[120%]">
                500+
              </h3>
              <p className="text-shadeGrey text-sm sm:text-lg xl:text-[22px] mt-1 leading-[120%]">
                Projects Delivered
              </p>
            </div>

            {/* Stats: Trusted Client */}
            <div className="bg-white shadow-[0px_2px_24px_0px_#00000014] rounded-xl p-3 sm:p-6 max-w-full w-full flex flex-col justify-center items-center text-center">
              <h3 className="text-3xl sm:text-[32px] md:text-[40px] italic lg:text-5xl font-semibold text-mattBlack leading-[120%]">
                <span className="flex items-center ">250+</span>
              </h3>
              <p className="text-shadeGrey text-sm sm:text-lg xl:text-[22px] mt-1 leading-[120%]">
                Trusted Clients
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Feedback
