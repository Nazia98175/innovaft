'use client'
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";
import { ProjectsWhiteicon } from "../common/Icons";
import { MarketingProject } from "../common/types";
import { ProjectMiniImages } from "../common/ProjectMiniImages";
import { cleanImageUrl } from "@/lib/utils";
import { projectTraceSource } from "next/dist/build/swc/generated-native";

interface ShowcaseCardProps {
  project: MarketingProject;
  onWebsiteClick?: (project: MarketingProject) => void;
  cardWidth?: string;
}

// Category badge component
const CategoryBadge: React.FC<{ category: MarketingProject["category"] }> = ({
  
  category,
}) => {
  const getCategoryColor = (category: MarketingProject["category"]) => {
    switch (category) {
      case "Frontend Development":
        return "bg-blue-100 text-blue-800";
      case "Full Stack Development":
        return "bg-purple-100 text-purple-800";
      case "Mobile Development":
        return "bg-green-100 text-green-800";
      case "UI/UX Design":
        return "bg-pink-100 text-pink-800";
      case "Figma Design":
        return "bg-orange-100 text-orange-800";
      case "Backend Development":
        return "bg-gray-100 text-gray-800";
      case "DevOps":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };
 

  return (
    <span
      className={`text-[10px] font-semibold px-2 py-1 rounded-[25px] ${getCategoryColor(
        category
      )}`}
    >
      {category.toUpperCase()}
    </span>
  );
};

export const ShowcaseCard: React.FC<ShowcaseCardProps> = ({
  project,
  onWebsiteClick,
  cardWidth = "max-sm:w-[85vw] sm:w-[450px] md:w-[500px]",
}) => {
  const handleWebsiteClick = (e: React.MouseEvent) => {
    if (onWebsiteClick) {
      e.preventDefault();
      onWebsiteClick(project);
    }
  };
   const [isExpanded, setIsExpanded] = useState(false);

  return (
    <article
      className={`flex-shrink-0 ${cardWidth} rounded-xl bg-white shadow-light-grey`}
    >
      {/* Project Image Section */}
      <div className="relative rounded-t-2xl">
        <div className="w-full aspect-video relative">
          <Image
            src={cleanImageUrl(project.image)}
            alt={project.title}
            width={500}
            height={300}
            className="w-full h-auto object-contain pointer-events-none rounded-[16px_16px_0_0]"
          />
        </div>

       
      </div>

      {/* Project Details Section */}
      <div className="pt-6 px-4 pb-4">
        {/* Category and Meta Information */}
        <div className="flex items-center gap-2 mb-3 flex-wrap">
          <CategoryBadge category={project.category} />
          <Link
            href={project.projectUrl || "#"}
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
         <h3
      className={`text-xl sm:text-2xl font-semibold text-mattBlack mt-2 ${
        isExpanded ? "whitespace-normal" : "truncate"
      }`}
      onClick={() => setIsExpanded(!isExpanded)}
      style={{ cursor: "pointer" }}
      title="Click to expand"
    >
      {project.title}
    </h3>
        <p className="text-base font-normal text-shadeGrey mt-2">
          {project.description}
        </p>
      </div>
    </article>
  );
};
