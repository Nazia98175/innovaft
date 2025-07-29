'use client'
import React from 'react'
import { MarketingProject } from './types'
import { DragCarousel } from './DragCarousel'
import { ShowcaseCard } from '../marketing/ShowcaseCard'

interface MarketingShowcasesProps {
  projects: MarketingProject[]
  onWebsiteClick?: (project: MarketingProject) => void
  cardWidth?: string
  className?: string
  id?: string
}

const MarketingShowcases: React.FC<MarketingShowcasesProps> = ({
  projects,
  onWebsiteClick,
  cardWidth,
  className,
  id = 'gallery',
}) => {
  if (!projects || projects.length === 0) {
    return (
      <div className="flex items-center justify-center h-64 text-gray-500">
        No projects to display
      </div>
    )
  }

  return (
    <DragCarousel itemsLength={projects.length} className={className} id={id}>
      {projects.map((project) => (
        <ShowcaseCard
          key={project.id}
          project={project}
          onWebsiteClick={onWebsiteClick}
          cardWidth={cardWidth}
        />
      ))}
    </DragCarousel>
  )
}

export default MarketingShowcases
