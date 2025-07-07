import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import { ProjectsWhiteicon } from '../common/Icons'
import { MarketingProject } from '../common/types'
import { ProjectMiniImages } from '../common/ProjectMiniImages'

interface ShowcaseCardProps {
  project: MarketingProject
  onWebsiteClick?: (project: MarketingProject) => void
  cardWidth?: string
}

// Category badge component
const CategoryBadge: React.FC<{ category: MarketingProject['category'] }> = ({
  category,
}) => {
  const getCategoryColor = (category: MarketingProject['category']) => {
    switch (category) {
      case 'Frontend Development':
        return 'bg-blue-100 text-blue-800'
      case 'Full Stack Development':
        return 'bg-purple-100 text-purple-800'
      case 'Mobile Development':
        return 'bg-green-100 text-green-800'
      case 'UI/UX Design':
        return 'bg-pink-100 text-pink-800'
      case 'Figma Design':
        return 'bg-orange-100 text-orange-800'
      case 'Backend Development':
        return 'bg-gray-100 text-gray-800'
      case 'DevOps':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <span
      className={`text-[10px] font-semibold px-2 py-1 rounded-[25px] ${getCategoryColor(
        category,
      )}`}
    >
      {category.toUpperCase()}
    </span>
  )
}

export const ShowcaseCard: React.FC<ShowcaseCardProps> = ({
  project,
  onWebsiteClick,
  cardWidth = 'max-sm:w-[85vw] sm:w-[450px] md:w-[500px]',
}) => {
  const handleWebsiteClick = (e: React.MouseEvent) => {
    if (onWebsiteClick) {
      e.preventDefault()
      onWebsiteClick(project)
    }
  }

  return (
    <Link href={project.projectUrl || '#'} target="_blank">
      <div
        className={`flex-shrink-0 ${cardWidth} rounded-[16px] bg-white shadow-light-grey`}
      >
        {/* Project Image Section */}
        <div className="px-4 pt-4 pb-1.5 relative bg-mattBlack rounded-t-2xl">
          <div className="w-full aspect-video relative">
            <Image
              src={project.image}
              alt={project.title}
              fill
              className="object-cover pointer-events-none rounded"
            />
          </div>

          {/* Overlay with Mini Images and Icon */}
          <div className="py-1.5 pl-4 pr-6 bg-white/20 backdrop-blur-lg absolute bottom-0 left-0 w-full flex justify-between">
            {project.miniImages && (
              <ProjectMiniImages miniImages={project.miniImages} />
            )}
            <ProjectsWhiteicon className="w-[27px] h-[27px]" />
          </div>
        </div>

        {/* Project Details Section */}
        <div className="pt-6 px-4 pb-4">
          {/* Category and Meta Information */}
          <div className="flex items-center gap-2 mb-3 flex-wrap">
            <CategoryBadge category={project.category} />
            <Link
              href={project.projectUrl || '#'}
              target="_blank"
              onClick={handleWebsiteClick}
              className="text-[10px] cursor-pointer font-semibold text-shadeGrey bg-lightGrey px-2 py-1 rounded-[25px] hover:bg-gray-200 transition-colors"
            >
              WEBSITE
            </Link>
            <span className="text-[10px] font-semibold text-shadeGrey bg-lightGrey px-2 py-1 rounded-[25px]">
              {project.date}
            </span>
          </div>

          {/* Title and Description */}
          <h3 className="text-xl sm:text-2xl font-semibold text-mattBlack mt-2">
            {project.title}
          </h3>
          <p className="text-base font-normal text-shadeGrey mt-2">
            {project.description}
          </p>
        </div>
      </div>
    </Link>
  )
}
