import {
  Project,
  MarketingProject,
  StrapiResponse,
  StrapiMarketingProject,
} from '@/components/common/types'
import HomePage from '@/components/marketing/HomePage'

const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337'

// Transform Strapi marketing project data to frontend format with better error handling
function transformStrapiMarketingProject(
  strapiProject: StrapiMarketingProject,
): MarketingProject {
  console.log('Transforming project:', strapiProject) // Debug log

  return {
    id: strapiProject.id,
    title: strapiProject.title || 'Untitled Project',
    description: strapiProject.description || 'No description available',
    date: strapiProject.date || new Date().toLocaleDateString(), // Fallback to current date
    image: strapiProject.image ? `${STRAPI_URL}${strapiProject.image.url}` : '', // Handle missing image
    miniImages:
      strapiProject.miniImages?.map((img) => `${STRAPI_URL}${img.url}`) || [],
    projectUrl: strapiProject.projectUrl,
    isFeatured: strapiProject.isFeatured || false,
    sortOrder: strapiProject.sortOrder || 0,
    category: strapiProject.category || 'Frontend Development', // Updated from status
  }
}

// Server-side data fetching function for regular projects
async function fetchProjects(): Promise<{
  projects: Project[]
  error: string | null
}> {
  try {
    const response = await fetch(
      `${STRAPI_URL}/api/projects?filters[isFeatured][$eq]=true&sort=sortOrder&populate=image`,
      {
        next: { revalidate: 300 }, // Revalidate every 5 minutes
        headers: {
          'Content-Type': 'application/json',
        },
      },
    )

    if (!response.ok) {
      throw new Error(`Failed to fetch projects: ${response.status}`)
    }

    const data = await response.json()
    return {
      projects: data.data || [],
      error: null,
    }
  } catch (err) {
    console.error('Error fetching projects:', err)
    return {
      projects: [],
      error: err instanceof Error ? err.message : 'Failed to load projects',
    }
  }
}

// Server-side data fetching function for marketing projects
async function fetchMarketingProjects(): Promise<{
  marketingProjects: MarketingProject[]
  error: string | null
}> {
  try {
    // Updated API call with proper populate syntax
    const apiUrl = `${STRAPI_URL}/api/marketing-projects?sort=sortOrder:asc&populate=*`
    console.log('Fetching from:', apiUrl) // Debug log

    const response = await fetch(apiUrl, {
      next: { revalidate: 300 }, // Revalidate every 5 minutes
      headers: {
        'Content-Type': 'application/json',
      },
    })

    if (!response.ok) {
      throw new Error(`Failed to fetch marketing projects: ${response.status}`)
    }

    const data: StrapiResponse<StrapiMarketingProject[]> = await response.json()
    console.log('Raw API response:', JSON.stringify(data, null, 2)) // Debug log

    if (!data.data || data.data.length === 0) {
      console.log('No marketing projects found')
      return {
        marketingProjects: [],
        error: null,
      }
    }

    const transformedProjects = data.data.map(transformStrapiMarketingProject)
    console.log('Transformed projects:', transformedProjects) // Debug log

    return {
      marketingProjects: transformedProjects,
      error: null,
    }
  } catch (err) {
    console.error('Error fetching marketing projects:', err)
    return {
      marketingProjects: [],
      error:
        err instanceof Error
          ? err.message
          : 'Failed to load marketing projects',
    }
  }
}

// Server Component (default export)
export default async function Page() {
  // Fetch both regular projects and marketing projects in parallel
  const [
    { projects, error: projectsError },
    { marketingProjects, error: marketingProjectsError },
  ] = await Promise.all([fetchProjects(), fetchMarketingProjects()])

  console.log('Marketing projects in page:', marketingProjects) // Debug log
  console.log('Marketing projects error:', marketingProjectsError) // Debug log

  return (
    <HomePage
      projects={projects}
      projectsError={projectsError}
      marketingProjects={marketingProjects}
      marketingProjectsError={marketingProjectsError}
    />
  )
}
