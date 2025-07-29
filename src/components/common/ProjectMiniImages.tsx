import React from 'react'
import Image from 'next/image'
import { cleanImageUrl } from '@/lib/utils'

interface ProjectMiniImagesProps {
  miniImages: string[]
}

const translateClasses = [
  'translate-none',
  '-translate-x-2',
  '-translate-x-4',
  '-translate-x-6',
]

export const ProjectMiniImages: React.FC<ProjectMiniImagesProps> = ({
  miniImages,
}) => {
  return (
    <div className="flex items-center">
      {miniImages.map((img, idx) => (
        <Image
          unoptimized
          key={idx}
          width={27}
          height={27}
          src={cleanImageUrl(img)}
          alt="mini-image"
          className={`rounded-full border-2 border-solid border-darkGrey object-cover min-w-[27px] min-h-[27px] ${
            translateClasses[idx] || ''
          }`}
        />
      ))}
    </div>
  )
}
