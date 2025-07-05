export interface ImageFormat {
  ext: string;
  url: string;
  hash: string;
  mime: string;
  name: string;
  path: string | null;
  size: number;
  width: number;
  height: number;
  sizeInBytes: number;
}

export interface ProjectImage {
  id: number;
  documentId: string;
  name: string;
  alternativeText: string | null;
  caption: string | null;
  width: number;
  height: number;
  formats: {
    large?: ImageFormat;
    medium?: ImageFormat;
    small?: ImageFormat;
    thumbnail?: ImageFormat;
  };
  hash: string;
  ext: string;
  mime: string;
  size: number;
  url: string;
  previewUrl: string | null;
  provider: string;
  provider_metadata: any;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
}

export interface Project {
  id: number;
  documentId: string;
  title: string;
  description: string;
  technologies: string[];
  deliveryTime: string;
  category: string;
  isFeatured: boolean;
  slug: string;
  projectUrl?: string;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  image: ProjectImage;
}

export interface MarketingProject {
  id: string | number;
  image: string;
  title: string;
  description: string;
  date: string;
  miniImages?: string[];
  projectUrl?: string;
  isFeatured?: boolean;
  sortOrder?: number;
  category:
    | "Frontend Development"
    | "Full Stack Development"
    | "Mobile Development"
    | "UI/UX Design"
    | "Figma Design"
    | "Backend Development"
    | "DevOps";
}

export interface ProjectCardProps {
  project: Project;
}

export interface ProjectCarouselProps {
  projects: Project[];
}

// Strapi specific types
export interface StrapiImageFormat {
  ext: string;
  url: string;
  hash: string;
  mime: string;
  name: string;
  path: string | null;
  size: number;
  width: number;
  height: number;
  sizeInBytes: number;
}

export interface StrapiImage {
  id: number;
  documentId: string;
  name: string;
  alternativeText: string | null;
  caption: string | null;
  width: number;
  height: number;
  formats: {
    large?: StrapiImageFormat;
    medium?: StrapiImageFormat;
    small?: StrapiImageFormat;
    thumbnail?: StrapiImageFormat;
  };
  hash: string;
  ext: string;
  mime: string;
  size: number;
  url: string;
  previewUrl: string | null;
  provider: string;
  provider_metadata: any;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
}

export interface StrapiMarketingProject {
  id: number;
  documentId: string;
  title: string;
  description: string;
  date: string;
  sortOrder: number;
  isFeatured: boolean;
  projectUrl?: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  image: StrapiImage;
  miniImages: StrapiImage[];
  category:
    | "Frontend Development"
    | "Full Stack Development"
    | "Mobile Development"
    | "UI/UX Design"
    | "Figma Design"
    | "Backend Development"
    | "DevOps";
}

export interface StrapiResponse<T> {
  data: T;
  meta: {
    pagination: {
      page: number;
      pageSize: number;
      pageCount: number;
      total: number;
    };
  };
}
