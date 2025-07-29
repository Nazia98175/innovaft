import {
  AbobeiIcon,
  AdobeIcon,
  AdobePsIcon,
  AwsIcon,
  CssIcon,
  DartIcon,
  DockerIcon,
  ElementorIcon,
  FirebaseIcon,
  FlutterIcon,
  GitHubIcon,
  HtmlIcon,
  JsIcon,
  MongoDbIcon,
  NetlifyIcon,
  NextIcon,
  NodeIcon,
  PostGresSql,
  PostmanIcon,
  RailwayIcon,
  ReactJSIcon,
  ReactNativeIcon,
  TailwindIcon,
  TsIcon,
  UiFigmaIcon,
  VercelIcon,
  Cloudflare,
  WordPressIcon,
  Supabase,
  Webflow,
  GSAPIcon,
} from '@/components/common/AppIcons'

export const techIconMap: Record<string, React.ReactNode> = {
  // Exact case matching
  HTML: <HtmlIcon />,
  CSS: <CssIcon />,
  JavaScript: <JsIcon />,
  Nextjs: <NextIcon />,
  TypeScript: <TsIcon />,
  'Tailwind CSS': <TailwindIcon />,
  'Express.js': <JsIcon />,
  'Node.js': <NodeIcon />,
  MongoDB: <MongoDbIcon />,
  PostgreSQL: <PostGresSql />,
  Figma: <UiFigmaIcon />,
  'Adobe XD': <AdobeIcon />,
  'Adobe Photoshop': <AdobePsIcon />,
  'Adobe Illustrator': <AbobeiIcon />,
  Flutter: <FlutterIcon />,
  Dart: <DartIcon />,
  'React Native': <ReactNativeIcon />,
  Firebase: <FirebaseIcon />,
  WordPress: <WordPressIcon />,
  Elementor: <ElementorIcon />,
  React: <ReactNativeIcon />,
  ReactJs: <ReactJSIcon />,
  Postman: <PostmanIcon />,
  Github: <GitHubIcon />,
  Vercel: <VercelIcon />,
  Docker: <DockerIcon />,
  Netlify: <NetlifyIcon />,
  Railway: <RailwayIcon />,
  AWS: <AwsIcon />,
  Cloudflare: <Cloudflare />,
  Supabase: <Supabase />,
  Webflow: <Webflow />,
  GSAP: <GSAPIcon />,

  // Lowercase versions for flexibility
  html: <HtmlIcon />,
  css: <CssIcon />,
  javascript: <JsIcon />,
  js: <JsIcon />,
  nextjs: <NextIcon />,
  typescript: <TsIcon />,
  ts: <TsIcon />,
  'tailwind css': <TailwindIcon />,
  tailwindcss: <TailwindIcon />,
  tailwind: <TailwindIcon />,
  'express.js': <JsIcon />,
  express: <JsIcon />,
  'node.js': <NodeIcon />,
  nodejs: <NodeIcon />,
  node: <NodeIcon />,
  mongodb: <MongoDbIcon />,
  mongo: <MongoDbIcon />,
  postgresql: <PostGresSql />,
  postgres: <PostGresSql />,
  figma: <UiFigmaIcon />,
  'adobe xd': <AdobeIcon />,
  'adobe photoshop': <AdobePsIcon />,
  photoshop: <AdobePsIcon />,
  'adobe illustrator': <AbobeiIcon />,
  illustrator: <AbobeiIcon />,
  flutter: <FlutterIcon />,
  dart: <DartIcon />,
  'react native': <ReactNativeIcon />,
  'react-native': <ReactNativeIcon />,
  firebase: <FirebaseIcon />,
  wordpress: <WordPressIcon />,
  elementor: <ElementorIcon />,
  react: <ReactNativeIcon />,
  reactjs: <ReactJSIcon />,
  postman: <PostmanIcon />,
  github: <GitHubIcon />,
  vercel: <VercelIcon />,
  docker: <DockerIcon />,
  netlify: <NetlifyIcon />,
  railway: <RailwayIcon />,
  aws: <AwsIcon />,
  cloudflare: <Cloudflare />,
  supabase: <Supabase />,
  webflow: <Webflow />,
  gsap: <GSAPIcon />,
}

/**
 * Get tech icon by name with fallback
 * @param techName - The technology name
 * @param fallbackComponent - Optional fallback component
 * @returns React node or fallback
 */
export const getTechIcon = (
  techName: string,
  fallbackComponent?: React.ReactNode,
): React.ReactNode => {
  // Try exact match first
  const exactMatch = techIconMap[techName]
  if (exactMatch) return exactMatch

  // Try lowercase match
  const lowerMatch = techIconMap[techName.toLowerCase()]
  if (lowerMatch) return lowerMatch

  // Try removing special characters and spaces
  const cleanName = techName.toLowerCase().replace(/[^a-z0-9]/g, '')
  const cleanMatch = techIconMap[cleanName]
  if (cleanMatch) return cleanMatch

  // Return fallback or default
  return (
    fallbackComponent || (
      <span className="w-5 h-5 flex items-center justify-center bg-gray-200 rounded-full text-gray-600 font-bold text-xs">
        {techName[0]?.toUpperCase() || '?'}
      </span>
    )
  )
}

/**
 * Get multiple tech icons
 * @param techNames - Array of technology names
 * @param fallbackComponent - Optional fallback component
 * @returns Array of React nodes
 */
export const getTechIcons = (
  techNames: string[],
  fallbackComponent?: React.ReactNode,
): React.ReactNode[] => {
  return techNames.map((techName) => getTechIcon(techName, fallbackComponent))
}

/**
 * Check if a tech icon exists
 * @param techName - The technology name
 * @returns boolean
 */
export const hasTechIcon = (techName: string): boolean => {
  return !!(
    techIconMap[techName] ||
    techIconMap[techName.toLowerCase()] ||
    techIconMap[techName.toLowerCase().replace(/[^a-z0-9]/g, '')]
  )
}

/**
 * Get all available tech names
 * @returns Array of available technology names
 */
export const getAvailableTechNames = (): string[] => {
  return Object.keys(techIconMap)
}
