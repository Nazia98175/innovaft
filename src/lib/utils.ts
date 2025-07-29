import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Cleans and normalizes image URLs, handling malformed concatenated URLs
 * @param url - The raw image URL that might be malformed
 * @returns Clean, properly formatted URL
 */
export const cleanImageUrl = (url: string): string => {
  if (!url) return "";

  // If URL contains both admin.innovaft.com and res.cloudinary.com, extract the Cloudinary part
  if (
    url.includes("admin.innovaft.com") &&
    url.includes("res.cloudinary.com")
  ) {
    const cloudinaryIndex = url.indexOf("https://res.cloudinary.com");
    return url.substring(cloudinaryIndex);
  }

  // If URL starts with admin.innovaft.com, prepend https://
  if (url.startsWith("admin.innovaft.com")) {
    return `https://${url}`;
  }

  return url;
};

/**
 * Cleans an array of image URLs
 * @param urls - Array of image URLs
 * @returns Array of cleaned URLs
 */
export const cleanImageUrls = (urls: string[]): string[] => {
  return urls.map(cleanImageUrl);
};
