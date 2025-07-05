'use client'
import Image from 'next/image'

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

interface ProjectCardProps {
  project: Project
  techIconMap: { [key: string]: React.ElementType }
}

const TechIcon = ({ Icon }: { Icon: React.ElementType }) => (
  <div
    className="w-[32px] md:w-[48px] h-[32px] md:h-[48px] rounded-full flex items-center justify-center shadow-[0_6px_12px_rgba(0,0,0,0.06)] relative"
    style={{
      background:
        'linear-gradient(315deg, #FEFEFE 13.29%, #FBFBFB 45.11%, #F2F2F2 69.15%, #E7E7E7 84%)',
    }}
  >
    <div className="absolute inset-0 rounded-full border-[6px] border-white z-0" />
    <div className="relative z-10 flex items-center justify-center">
      <Icon />
    </div>
  </div>
)

const ProjectCard: React.FC<ProjectCardProps> = ({ project, techIconMap }) => {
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
    if (!project.image) return '/images/placeholder-project.jpg'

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

  return (
    <div
      className="bg-white rounded-2xl w-full h-auto md:h-[511px] shadow-[0_6px_20px_rgba(0,0,0,0.06)] px-4 py-4 transition cursor-pointer transform hover:scale-102 mt-5 mb-5"
      onClick={handleCardClick}
    >
      {/* Image Section */}
      <div className="w-full sm:h-[361px] bg-gray-100 rounded-[8px] overflow-hidden">
        <Image
          src={imageUrl}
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
          {technologies.map((tech, i) => {
            const IconComponent = techIconMap[tech?.toLowerCase()]
            return IconComponent ? (
              <TechIcon key={i} Icon={IconComponent} />
            ) : null
          })}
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
