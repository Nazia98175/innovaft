// components/ui/TechIcon.tsx

import { getTechIcon } from '@/lib/techIconHelper'

interface TechIconProps {
  /**
   * Technology name
   */
  tech: string
  /**
   * Size variant
   */
  size?: 'sm' | 'md' | 'lg'
  /**
   * Custom className
   */
  className?: string
  /**
   * Custom style
   */
  style?: React.CSSProperties
  /**
   * Custom fallback component
   */
  fallback?: React.ReactNode
}

const TechIcon: React.FC<TechIconProps> = ({
  tech,
  size = 'md',
  className = '',
  style,
  fallback,
}) => {
  // Size mapping
  const sizeClasses = {
    sm: 'w-[24px] md:w-[32px] h-[24px] md:h-[32px]',
    md: 'w-[32px] md:w-[48px] h-[32px] md:h-[48px]',
    lg: 'w-[48px] md:w-[64px] h-[48px] md:h-[64px]',
  }

  // Default style
  const defaultStyle = {
    background:
      'linear-gradient(315deg, #FEFEFE 13.29%, #FBFBFB 45.11%, #F2F2F2 69.15%, #E7E7E7 84%)',
    ...style,
  }

  // Get the icon using your helper
  const icon = getTechIcon(tech, fallback)

  return (
    <div
      className={`${sizeClasses[size]} rounded-full flex items-center justify-center shadow-[0_6px_12px_rgba(0,0,0,0.06)] relative ${className}`}
      style={defaultStyle}
    >
      <div className="absolute inset-0 rounded-full border-[6px] border-white z-0" />
      <div className="relative z-10 flex items-center justify-center">
        {icon}
      </div>
    </div>
  )
}

export default TechIcon
