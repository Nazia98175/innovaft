import {
  CommunicationIcon,
  ExecutionIcon,
  ExpertiseIcon,
  FacebookIcon,
  FullStackIcon,
  InstaIcon,
  LinkedinIcon,
  ManagerIcon,
  SupportIcon,
  TwitterIcon,
  WhatsappIcon,
  YoutubeIcon,
} from "./AppIcons";
import { SpecializedIcon } from "./MainIcons";
import bot from "/public/images/webp/bot.webp";
import pixel from "/public/images/webp/pixel.webp";
import projectMember1 from "/public/images/webp/project-member-1.webp";
import projectMember2 from "/public/images/webp/project-member-2.webp";
import projectMember3 from "/public/images/webp/project-member-3.webp";
import projectMember4 from "/public/images/webp/project-member-4.webp";
import quick from "/public/images/webp/quick.webp";
import snap from "/public/images/webp/snap.webp";
import trend from "/public/images/webp/trend.webp";
import {
  DevelopmentIcon,
  HostingIcon,
  LaunchIcon,
  UIIcon,
} from "../common/Icons";

export const policyDataList = [
  {
    title: "1. Information We Collect",
    content: [
      "Personal Information: Name, email, phone number, country, and educational background, payment details (for course purchases or billing).",
      "Technical & Usage Information: IP address, browser type, device info, cookies, user behavior, and analytics.",
    ],
  },
  {
    title: "2. How We Use Your Information",
    list: [
      "Register and manage your account or course enrollment",
      "Provide support and respond to inquiries",
      "Improve our content, services, and user experience",
      "Send you relevant updates, promotions, or newsletters (optional opt-in)",
      "Fulfill legal, tax, or regulatory obligations",
    ],
  },
  {
    title: "3. Data Retention",
    content: [
      "We retain your data for as long as needed to fulfill service purposes or comply with legal requirements. You can request deletion of your personal data at any time.",
    ],
  },
  {
    title: "4. International Users",
    description:
      "Although Innovaft is based in India, our services are accessible globally. If you’re using our site from outside India:",
    list: [
      "Your information may be stored and processed in India",
      "By using our services, you agree to this cross-border data transfer and processing",
      "All data will be handled under Indian data privacy laws",
    ],
  },
  {
    title: "5. For Users in the EU (GDPR)",
    description:
      "If you're located in the European Union, you have the right to:",
    list: [
      "Access, update, or delete your personal data",
      "Withdraw consent at any time",
      "Request restriction or object to certain processing",
      "Lodge a complaint with your local data protection authority",
    ],
    content: [
      "We only process your data with consent or where it's necessary for our legitimate interest in providing services.",
    ],
  },
  {
    title: "6. Cookies",
    description: "We use cookies and similar tracking technologies to:",
    list: [
      "Remember your preferences",
      "Analyze site usage and improve performance",
      "Enhance your browsing experience",
    ],
    content: [
      "You can manage or disable cookies through your browser settings.",
    ],
  },
  {
    title: "7. Data Security",
    description:
      "We implement modern security practices to protect your information:",
    list: [
      "Encrypted form submissions",
      "Secure databases",
      "Access control and monitoring",
    ],
    content: [
      "However, no method of transmission over the Internet is 100% secure.",
    ],
  },
  {
    title: "8. Children’s Privacy",
    content: [
      "Our services are not directed toward children under the age of 13. We do not knowingly collect data from children without verified parental consent.",
    ],
  },
  {
    title: "9. Updates to This Policy",
    content: [
      "We may update this policy periodically. When changes are made, we’ll notify you via the website or email.",
    ],
  },
  {
    title: "10. Contact Us",
    description:
      "For privacy-related concerns, questions, or requests, please contact:",
    list: [
      "Email: contact@innovaft.com",
      "Website: www.innovaft.com",
      "Address: Shop No. 2, 2nd Floor, MC Aria, Railway Road, Hisar, Haryana, India – 125001",
    ],
  },
];
export const termsDataList = [
  {
    title: "1. Acceptance of Terms",
    content: [
      "By using our website or services, you confirm that you are at least 13 years old and that you agree to comply with these Terms & Conditions.",
    ],
  },
  {
    title: "2. Services Provided",
    description: "Innovaft offers the following services:",
    list: [
      "UI/UX design and development services",
      "Frontend and backend web development",
      "Live and recorded online tech courses",
      "Job readiness and portfolio support",
    ],
    content: [
      "We reserve the right to update, suspend, or modify any service at any time without prior notice.",
    ],
  },
  {
    title: "3. Account Registration",
    description: "When you sign up or purchase services:",
    list: [
      "You must provide accurate and current information",
      "You are responsible for maintaining the confidentiality of your login credentials",
      "You agree not to share your access with others unless explicitly permitted",
    ],
  },
  {
    title: "4. Payments & Refunds",
    list: [
      "All prices are listed in INR or USD (as applicable)",
      "Payment must be made upfront before services or courses are delivered",
      "Refunds are subject to our separate [Refund Policy] and will not apply after access to digital materials or project services is granted",
    ],
  },
  {
    title: "5. Intellectual Property",
    content: [
      "All content, visuals, code, course material, and project designs are the property of Innovaft or its partners. You may not copy, resell, distribute, or reproduce any part of our content without written permission.",
    ],
  },
  {
    title: "6. Limitation of Liability",
    description: "Innovaft is not liable for:",
    list: [
      "Any indirect or incidental damages",
      "Data loss or system failures",
      "Third-party services or hosting issues",
    ],
    content: [
      "Our total liability for any claim shall not exceed the amount paid for the specific service in dispute.",
    ],
  },
  {
    title: "7. International Access",
    description:
      "We serve users globally. By accessing our services from outside India, you agree to:",
    list: [
      "Have your data processed under Indian laws",
      "Accept that the governing law for any disputes will be the laws of India",
    ],
  },
  {
    title: "8. Governing Law & Jurisdiction",
    content: [
      "These Terms & Conditions are governed by the laws of India. Any disputes shall be subject to the jurisdiction of the courts of Hisar, Haryana.",
    ],
  },
  {
    title: "9. Termination",
    description:
      "We may suspend or terminate your access without prior notice if:",
    list: [
      "You breach these terms",
      "We detect fraudulent activity",
      "Payment or usage abuse is identified",
    ],
  },
  {
    title: "10. Changes to Terms",
    content: [
      "Innovaft may revise these Terms & Conditions at any time. We will notify you by email or site notice when significant changes are made.",
    ],
  },
  {
    title: "11. Contact Information",
    description: "For any concerns or clarifications, contact us at:",
    list: [
      "Email: contact@innovaft.com",
      "Website: www.innovaft.com",
      "Address: Shop No. 2, 2nd Floor, MC Aria, Railway Road, Hisar, Haryana, India – 125001",
    ],
  },
];
export const demoSocialLinks = [
  {
    href: "https://www.instagram.com/innovaft.co/",
    label: "Follow us on Instagram",
    icon: <InstaIcon />,
  },
  {
    href: "https://youtube.com/@innovaft?si=1xZ7PIJpeCXPVmX8",
    label: "Subscribe to our YouTube channel",
    icon: <YoutubeIcon />,
  },
  {
    href: "https://www.linkedin.com/company/innovaft",
    label: "Connect with us on LinkedIn",
    icon: <LinkedinIcon />,
  },
  {
    href: "https://wa.me/919114244000",
    label: "Chat with us on WhatsApp",
    icon: <WhatsappIcon />,
  },
  {
    href: "https://www.facebook.com/profile.php?id=61572956934556",
    label: "Visit us on Facebook",
    icon: <FacebookIcon />,
  },
  {
    href: "https://x.com/InnovaftCo",
    label: "Follow us on Twitter",
    icon: <TwitterIcon />,
  },
];

export const trustedSolutionsDataList = [
  {
    icons: <FullStackIcon />,
    // icons: <SpecializedIcon />,
    title: "Full Stack Development",
    desc: "We deliver complete end-to-end solutions, seamlessly managing both frontend and backend — ensuring high performance, scalability, and a consistent user experience",
  },
  {
    icons: <ExpertiseIcon />,
    title: "Specialized Expertise",
    desc: "Our team consists of experts highly proficient in modern programming languages, frameworks, and scalable database systems — ensuring advanced technical solutions for your needs.",
  },
  {
    icons: <ManagerIcon />,
    title: "Committed Manager",
    desc: "Every project is assigned a dedicated manager who partners with you throughout the journey — from planning and design to development and deployment.",
  },

  {
    icons: <ExecutionIcon />,
    title: "Efficient Execution",
    desc: "We turn ideas into reality with speed and precision. Our UI/UX design strategies focus on boosting user engagement and maximizing conversions.",
  },
  {
    icons: <CommunicationIcon />,
    title: "Effective Communication",
    desc: "We ensure transparent, timely communication throughout the project. Our process is built on trust and collaboration for smooth execution and quality delivery.",
  },
  {
    icons: <SupportIcon />,
    title: "Trusted Support",
    desc: "We provide reliable, ongoing support to keep your systems running smoothly — whether it's regular updates, new feature rollouts, or technical maintenance.",
  },
];
export interface ChatMessage {
  type: "user" | "support";
  text: string;
  time: string;
  userName: string;
  delay: number;
  typingDuration: number;
  showCTA?: boolean;
}

export const chatMessages: ChatMessage[] = [
  {
    type: "user",
    userName: "Rakesh Olla",
    text: "Hi! I'm interested in your frontend course. Can you tell me how it works?",
    time: "10:01 AM",
    delay: 1000,
    typingDuration: 1500,
  },
  {
    type: "support",
    userName: "Innovaft",
    text: "Hi there! Absolutely. Our course includes HTML, CSS, JavaScript, React, live projects, and job prep.",
    time: "10:02 AM",
    delay: 2000,
    typingDuration: 1000,
  },
  {
    type: "support",
    userName: "Innovaft",
    text: "You'll also get internship + certification!",
    time: "10:02 AM",
    delay: 500,
    typingDuration: 800,
  },
  {
    type: "user",
    userName: "Rakesh Olla",
    text: "Wow, sounds great! How can I enroll?",
    time: "10:03 AM",
    delay: 1500,
    typingDuration: 1000,
  },
  {
    type: "support",
    userName: "Innovaft",
    text: "You can join directly by clicking the button below 👇",
    time: "10:03 AM",
    delay: 1000,
    typingDuration: 800,
    showCTA: true,
  },
];

export const navData = [
  { title: "Home", link: "/", type: "page" },
  { title: "Services", link: "services", type: "section" },
  { title: "Portfolio", link: "portfolio", type: "section" },
  { title: "FAQ", link: "faq", type: "section" },
  { title: "Learn", link: "/learn", type: "page" },
  { title: "Contact", link: "/contact", type: "page" },
];

export const projects = [
  {
    id: 1,
    status: "COMPLETED",
    title: "Pixel Harmony",
    description: "A sleek and balanced visual design project.",
    date: "15 Jan 2023",
    image: pixel,
    miniImages: [
      projectMember1,
      projectMember2,
      projectMember3,
      projectMember4,
    ],
  },
  {
    id: 2,
    status: "FINAL",
    title: "Quick Cart",
    description: "Seamless shopping cart UX",
    date: "15 Jan 2023",
    image: quick,
    miniImages: [
      projectMember1,
      projectMember2,
      projectMember3,
      projectMember4,
    ],
  },
  {
    id: 3,
    status: "ON GOING",
    title: "Snap Serve",
    description: "Fast backend API development",
    date: "15 Jan 2023",
    image: snap,
    miniImages: [
      projectMember1,
      projectMember2,
      projectMember3,
      projectMember4,
    ],
  },
  {
    id: 4,
    status: "FINAL",
    title: "Trend Sync",
    description: "Real-time data syncing tool",
    date: "15 Jan 2023",
    image: trend,
    miniImages: [
      projectMember1,
      projectMember2,
      projectMember3,
      projectMember4,
    ],
  },
  {
    id: 5,
    status: "DRAFT",
    title: "Bot Forge",
    description: "Custom chatbot with AI",
    date: "15 Jan 2023",
    image: bot,
    miniImages: [
      projectMember1,
      projectMember2,
      projectMember3,
      projectMember4,
    ],
  },
  {
    id: 6,
    status: "COMPLETED",
    title: "Pixel Harmony",
    description: "A sleek and balanced visual design project.",
    date: "15 Jan 2023",
    image: pixel,
    miniImages: [
      projectMember1,
      projectMember2,
      projectMember3,
      projectMember4,
    ],
  },
  {
    id: 7,
    status: "FINAL",
    title: "Quick Cart",
    description: "Seamless shopping cart UX",
    date: "15 Jan 2023",
    image: quick,
    miniImages: [
      projectMember1,
      projectMember2,
      projectMember3,
      projectMember4,
    ],
  },
  {
    id: 8,
    status: "ON GOING",
    title: "Snap Serve",
    description: "Fast backend API development",
    date: "15 Jan 2023",
    image: snap,
    miniImages: [
      projectMember1,
      projectMember2,
      projectMember3,
      projectMember4,
    ],
  },
  {
    id: 9,
    status: "FINAL",
    title: "Trend Sync",
    description: "Real-time data syncing tool",
    date: "15 Jan 2023",
    image: trend,
    miniImages: [
      projectMember1,
      projectMember2,
      projectMember3,
      projectMember4,
    ],
  },
  {
    id: 10,
    status: "DRAFT",
    title: "Bot Forge",
    description: "Custom chatbot with AI",
    date: "15 Jan 2023",
    image: bot,
    miniImages: [
      projectMember1,
      projectMember2,
      projectMember3,
      projectMember4,
    ],
  },
];

export const WeOffer = [
  {
    title: "UI/UX Design",
    description:
      "Design modern, intuitive interfaces that elevate user engagement. Focused on usability, brand alignment, and seamless experience.",
    tools: ["Figma", "Adobe XD", "Photoshop"],
    icon: UIIcon,
  },
  {
    title: "Frontend Development",
    description:
      "Build fast, responsive UIs optimized for all devices and browsers. We follow clean coding practices and scalable design systems.",
    tools: ["React.js", "Next.Js", "Tailwind CSS", "HTML", "CSS", "JavaScript"],
    icon: DevelopmentIcon,
  },
  {
    title: "Backend Development",
    description:
      "Create secure APIs and scalable databases for robust functionality. Optimized for performance, flexibility, and data integrity.",
    tools: ["Node.js", "Express.Js", "MongoDB", "Firebase", "Strapi"],
    icon: DevelopmentIcon,
  },
  {
    title: "Launch & Deployment",
    description:
      "Deploy seamlessly with reliable CI/CD and version control systems. We handle end-to-end delivery with zero-downtime launches.",
    tools: ["GitHub", "Vercel", "Docker", "Railway"],
    icon: LaunchIcon,
  },
  {
    title: "Hosting & Maintenance",
    description:
      "eliver fast, secure, and scalable hosting with active monitoring. Includes regular updates, security patches, and uptime checks.",
    tools: ["AWS", "Vercel", "Cloudflare", "Netlify"],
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
