'use client'
import Image from 'next/image'
import { useRef, useState } from 'react'
import 'swiper/css'
import { Navigation } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
import { NextChevron, PrevChevron } from '../common/Icons'
import ProjectCard from './ProjectCard'

// Types based on your actual JSON structure
interface ImageFormat {
  ext: string
  url: string
  hash: string
  mime: string
  name: string
  path: string | null
  size: number
  width: number
  height: number
  sizeInBytes: number
}

interface ProjectImage {
  id: number
  documentId: string
  name: string
  alternativeText: string | null
  caption: string | null
  width: number
  height: number
  formats: {
    large?: ImageFormat
    medium?: ImageFormat
    small?: ImageFormat
    thumbnail?: ImageFormat
  }
  hash: string
  ext: string
  mime: string
  size: number
  url: string
  previewUrl: string | null
  provider: string
  provider_metadata: any
  createdAt: string
  updatedAt: string
  publishedAt: string
}

interface Project {
  id: number
  documentId: string
  title: string
  description: string
  technologies: string[]
  deliveryTime: string
  category: string
  isFeatured: boolean
  slug: string
  projectUrl?: string
  sortOrder: number
  createdAt: string
  updatedAt: string
  publishedAt: string
  image: ProjectImage
}

interface ProjectCarouselProps {
  projects: Project[]
}

// Tech icon mapping with better visual icons
const techIconMap: { [key: string]: React.ElementType } = {
  figma: () => (
    <div className="text-purple-500 font-bold text-sm">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M8 2C6.9 2 6 2.9 6 4C6 5.1 6.9 6 8 6H10V2H8Z" />
        <path d="M10 6H12C13.1 6 14 5.1 14 4C14 2.9 13.1 2 12 2H10V6Z" />
        <path d="M10 6V10H8C6.9 10 6 9.1 6 8C6 6.9 6.9 6 8 6H10Z" />
        <path d="M6 12C6 13.1 6.9 14 8 14H10V10H8C6.9 10 6 10.9 6 12Z" />
        <path d="M10 14V18C10 19.1 10.9 20 12 20C13.1 20 14 19.1 14 18V14H10Z" />
        <circle cx="16" cy="8" r="2" />
      </svg>
    </div>
  ),
  css: () => (
    <div className="text-blue-500 font-bold text-sm">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M5 3L6 21L12 22L18 21L19 3H5Z" />
        <path d="M12 4V21L17 20L18 4H12Z" />
      </svg>
    </div>
  ),
  html: () => (
    <div className="text-orange-500 font-bold text-sm">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M5 3L6 21L12 22L18 21L19 3H5Z" />
        <path d="M12 4V21L17 20L18 4H12Z" />
      </svg>
    </div>
  ),
  react: () => (
    <div className="text-blue-400 font-bold text-sm">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <circle cx="12" cy="12" r="2" />
        <path
          d="M12 8C15.866 8 19 9.79 19 12C19 14.21 15.866 16 12 16C8.134 16 5 14.21 5 12C5 9.79 8.134 8 12 8Z"
          stroke="currentColor"
          strokeWidth="2"
          fill="none"
        />
        <path
          d="M8 12C8 15.866 9.79 19 12 19C14.21 19 16 15.866 16 12C16 8.134 14.21 5 12 5C9.79 5 8 8.134 8 12Z"
          stroke="currentColor"
          strokeWidth="2"
          fill="none"
        />
        <path
          d="M16 12C16 8.134 14.21 5 12 5C9.79 5 8 8.134 8 12C8 15.866 9.79 19 12 19C14.21 19 16 15.866 16 12Z"
          stroke="currentColor"
          strokeWidth="2"
          fill="none"
        />
      </svg>
    </div>
  ),
  javascript: () => <div className="text-yellow-500 font-bold text-sm">JS</div>,
  typescript: () => <div className="text-blue-600 font-bold text-sm">TS</div>,
}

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
                  <ProjectCard project={project} techIconMap={techIconMap} />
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
