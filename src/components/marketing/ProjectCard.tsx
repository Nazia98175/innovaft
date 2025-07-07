'use client'
import { cleanImageUrl } from '@/lib/utils'
import Image from 'next/image'
import TechIcon from '../common/TechIcon'
import { Project } from '../common/types'

interface ProjectCardProps {
  project: Project
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  // Early return if project is missing
  if (!project) {
    return (
      <div className="bg-gray-200 rounded-2xl w-full h-auto md:h-[511px] px-4 py-4 mt-5 mb-5 flex items-center justify-center">
        <p className="text-gray-500">Project data unavailable</p>
      </div>
    )
  }

  const handleCardClick = () => {
    if (project.projectUrl) {
      window.open(project.projectUrl, '_blank')
    }
  }

  // Get the best image format (use large if available, fallback to medium, then small, then original)
  const getBestImageUrl = () => {
    if (!project.image) return '/images/project-placeholder.png'

    const { formats, url } = project.image

    // Priority: large -> medium -> small -> original
    if (formats.large)
      return `${process.env.NEXT_PUBLIC_STRAPI_URL}${formats.large.url}`
    if (formats.medium)
      return `${process.env.NEXT_PUBLIC_STRAPI_URL}${formats.medium.url}`
    if (formats.small)
      return `${process.env.NEXT_PUBLIC_STRAPI_URL}${formats.small.url}`
    if (url) return `${process.env.NEXT_PUBLIC_STRAPI_URL}${url}`

    return '/images/placeholder-project.jpg'
  }

  const imageUrl = getBestImageUrl()
  const imageAlt =
    project.image?.alternativeText || project.title || 'Project image'

  // Safe array handling for technologies
  const technologies = Array.isArray(project.technologies)
    ? project.technologies
    : []

  console.log(technologies, 'technologies in ProjectCard')

  return (
    <div
      className="bg-white rounded-2xl w-full h-auto md:h-[511px] shadow-[0_6px_20px_rgba(0,0,0,0.06)] px-4 py-4 transition cursor-pointer transform hover:scale-102 mt-5 mb-5"
      onClick={handleCardClick}
    >
      {/* Image Section */}
      <div className="w-full sm:h-[361px] bg-gray-100 rounded-[8px] overflow-hidden">
        <Image
          src={cleanImageUrl(imageUrl)}
          alt={imageAlt}
          width={800}
          height={600}
          className="rounded-[8px] object-cover w-full h-full"
          priority={false}
        />
      </div>

      {/* Content Section */}
      <div className="flex justify-between mt-4 items-center">
        <h3 className="font-semibold text-base md:text-lg lg:text-[22px] leading-[120%] text-mattBlack">
          {project.title || 'Untitled Project'}
        </h3>
        <div className="flex gap-2 md:gap-4">
          {technologies.map((tech, i) => (
            <TechIcon key={i} tech={tech} />
          ))}
        </div>
      </div>

      {/* Delivery Time Section */}
      <div className="mt-3 inline-flex items-center gap-2 bg-[#F4F4F4] pl-1 pr-3 py-1 rounded-full text-xs md:text-sm lg:text-base text-shadeGrey">
        <span className="bg-[#EAEAEA] rounded-full w-6 h-6 text-center text-xs font-bold leading-6 text-mattBlack">
          3
        </span>
        {project.deliveryTime || 'Delivery time not specified'}
      </div>
    </div>
  )
}

export default ProjectCard
