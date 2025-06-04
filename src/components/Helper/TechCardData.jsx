import efforless from "../../../public/images/efforless.png";
import creative from "../../../public/images/creative.png";
import tech from "../../../public/images/tech.png";
import monday from "../../../public/images/monday blues.png";
import future from "../../../public/images/prepare future.png";
import {
  DevelopmentIcon,
  HostingIcon,
  LaunchIcon,
  UIIcon,
} from "../common/Icons";

export const projects = [
  {
    id: 1,
    status: "FINAL",
    title: "Quick Cart",
    description: "Seamless shopping cart UX",
    date: "15 Jan 2023",
    image: future,
  },
  {
    id: 2,
    status: "ON GOING",
    title: "Snap Serve",
    description: "Fast backend API development",
    date: "15 Jan 2023",
    image: creative,
  },
  {
    id: 3,
    status: "FINAL",
    title: "Trend Sync",
    description: "Real-time data syncing tool",
    date: "15 Jan 2023",
    image: efforless,
  },
  {
    id: 4,
    status: "ON GOING",
    title: "Snap Serve",
    description: "Fast backend API development",
    date: "15 Jan 2023",
    image: tech,
  },
  {
    id: 5,
    status: "FINAL",
    title: "Trend Sync",
    description: "Real-time data syncing tool",
    date: "15 Jan 2023",
    image: monday,
  },
  {
    id: 6,
    status: "FINAL",
    title: "Quick Cart",
    description: "Seamless shopping cart UX",
    date: "15 Jan 2023",
    image: future,
  },
];

export const WeOffer = [
  {
    title: "UI/UX Design",
    description: "Intuitive, engaging designs that elevate user experience.",
    tools: ["Figma", "Adobe XD", "Photoshop"],
    icon: UIIcon,
  },
  {
    title: "Development",
    description: "Robust, scalable code built for performance.",
    tools: ["HTML", "CSS", "JS", "React.js", "Node.js"],
    icon: DevelopmentIcon,
  },
  {
    title: "Launch & Deployment",
    description: "Smooth, secure launches with end-to-end support.",
    tools: ["GitHub", "Vercel", "Docker"],
    icon: LaunchIcon,
  },
  {
    title: "Hosting",
    description: "Fast, reliable hosting with ongoing maintenance.",
    tools: ["Vercel", "AWS", "Cloudflare"],
    icon: HostingIcon,
  },
];

export const EnrollWeOffer = [
  {
    title: "Frontend Development",
    description: "Start with pixels, end with perfection—be a frontend pro!",
    tools: [
      "HTML",
      "CSS",
      "JavaScript",
      "React",
      "Tailwind CSS",
      "TypeScript",
      "Next.js",
      "Bootstrap",
    ],
    duration: "6 Months",
    icon: DevelopmentIcon,
  },
  {
    title: "Backend Development",
    description: "Where logic lives—become a backend development expert!",
    tools: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "PostgreSQL",
      "Nest.js",
      "Postman",
    ],
    duration: "6 Months",
    icon: DevelopmentIcon,
  },
  {
    title: "Full Stack Development",
    description: "Go from zero to Full Stack hero—start coding today!",
    tools: [
      "HTML",
      "CSS",
      "JavaScript",
      "React",
      "TypeScript",
      "MongoDB",
      "PostgreSQL",
      "Node.js",
    ],
    duration: "15 Months",
    icon: DevelopmentIcon,
  },
  {
    title: "UI/UX Design",
    description: "Turn creativity into career—learn UI/UX the pro way!",
    tools: ["Figma", "Adobe XD", "Adobe Photoshop", "Adobe Illustrator"],
    duration: "6 Months",
    icon: DevelopmentIcon,
  },
  {
    title: "Mobile App Development",
    description:
      "From concept to app store—launch mobile apps with confidence!",
    tools: ["Flutter", "Dart", "React Native", "Firebase"],
    duration: "6 Months",
    icon: DevelopmentIcon,
  },
  {
    title: "CMS & WordPress",
    description: "Get hands-on with the world’s most popular CMS!",
    tools: ["HTML", "CSS", "JavaScript", "WordPress", "Elementor", "Webflow"],
    duration: "6 Months",
    icon: DevelopmentIcon,
  },
];
