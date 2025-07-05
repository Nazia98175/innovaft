'use client'
import Image from 'next/image'
import { useRef, useState } from 'react'
import 'swiper/css'
import { Navigation } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
import { NextChevron, PrevChevron } from '../common/Icons'
import ProjectCard from './ProjectCard'
import { ProjectCarouselProps } from '../common/types'

// Tech icon mapping is now handled in ProjectCard component

const ProjectCarousel: React.FC<ProjectCarouselProps> = ({ projects }) => {
  const swiperRef = useRef<any>(null)
  const [currentIndex, setCurrentIndex] = useState(0)

  console.log('ProjectCarousel received projects:', projects)

  // Filter out any invalid projects
  const validProjects =
    projects?.filter((project) => {
      if (!project || !project.id) {
        console.warn('Invalid project found:', project)
        return false
      }
      return true
    }) || []

  console.log('Valid projects:', validProjects)

  // If no projects, show empty state
  if (validProjects.length === 0) {
    return (
      <div className="relative overflow-visible">
        <section className="py-12 md:py-16 px-4 max-w-[1184px] mx-auto z-10 font-poppins relative overflow-visible">
          <div className="text-center">
            <h2 className="flex flex-col font-semibold text-mattBlack leading-[120%] heading-title mb-4">
              Recent Work
              <span className="bg-gradient-to-t from-[#0923AD] to-[#3A5AFF] bg-clip-text text-transparent">
                We're Proud Of
              </span>
            </h2>
            <p className="text-gray-500">
              No featured projects found. Please add some projects in Strapi.
            </p>
          </div>
        </section>
      </div>
    )
  }

  return (
    <div className="relative overflow-visible">
      <Image
        src="/images/carousel-vector.png"
        alt="vector"
        width={307}
        height={356}
        className="absolute z-0 -top-20 right-0 pointer-events-none"
      />

      <section
        id="portfolio"
        className="py-12 md:py-16 px-4 max-w-[1184px] mx-auto z-10 font-poppins relative overflow-visible"
      >
        {/* Header */}
        <div className="flex justify-between items-center md:mb-8 flex-wrap gap-4">
          <div>
            <h2 className="flex flex-col font-semibold text-mattBlack leading-[120%] heading-title">
              Recent Work
              <span className="bg-gradient-to-t from-[#0923AD] to-[#3A5AFF] bg-clip-text text-transparent">
                We're Proud Of
              </span>
            </h2>
            <p className="text-shadeGrey max-w-[550px] mt-2 text-sm md:text-base">
              Real products. Real clients. Real impact. We build custom
              websites, dashboards, e-commerce stores, SaaS platforms, and more.
            </p>
          </div>
        </div>

        {/* Carousel with Navigation Buttons */}
        <div className="relative w-full max-w-[1148px] overflow-visible">
          {/* Prev Button */}
          <button
            onClick={() => swiperRef.current?.slidePrev()}
            disabled={currentIndex === 0}
            className={`absolute -left-2 top-1/2 -translate-y-1/2 z-10 p-3 rounded-full transition cursor-pointer hover:scale-105 border
              ${
                currentIndex === 0
                  ? 'bg-white border-primary text-primary'
                  : 'bg-[radial-gradient(circle_at_center,_#0923AD,_#3A5AFF)] text-white border-transparent'
              }
            `}
          >
            <PrevChevron isWhite={currentIndex !== 0} />
          </button>

          {/* Next Button */}
          <button
            onClick={() => swiperRef.current?.slideNext()}
            disabled={currentIndex >= validProjects.length - 2}
            className={`absolute -right-2 top-1/2 -translate-y-1/2 z-10 p-3 rounded-full transition cursor-pointer hover:scale-105 border
              ${
                currentIndex >= validProjects.length - 2
                  ? 'bg-white border-primary text-primary'
                  : 'bg-[radial-gradient(circle_at_center,_#0923AD,_#3A5AFF)] text-white border-transparent'
              }
            `}
          >
            <NextChevron isWhite={currentIndex < validProjects.length - 2} />
          </button>

          {/* Swiper Carousel */}
          <Swiper
            onSwiper={(swiper) => {
              swiperRef.current = swiper
            }}
            onSlideChange={(swiper) => setCurrentIndex(swiper.activeIndex)}
            modules={[Navigation]}
            spaceBetween={24}
            loop={false}
            breakpoints={{
              0: { slidesPerView: 1 },
              640: { slidesPerView: 1 },
              768: { slidesPerView: 1 },
              1024: { slidesPerView: 2 },
            }}
            className="w-full"
          >
            {validProjects.map((project, index) => {
              console.log(`Rendering project ${index}:`, project)
              return (
                <SwiperSlide
                  key={project.id}
                  className="w-full !overflow-visible"
                >
                  <ProjectCard project={project} />
                </SwiperSlide>
              )
            })}
          </Swiper>
        </div>
      </section>
    </div>
  )
}

export default ProjectCarousel
