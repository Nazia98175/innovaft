'use client'
import React from 'react'
import { motion } from 'framer-motion'
import { useSliderDimensions } from '@/hooks/useSliderDimensions'

interface DragCarouselProps {
  children: React.ReactNode
  itemsLength: number
  slideMarginRight?: number
  className?: string
  id?: string
}

export const DragCarousel: React.FC<DragCarouselProps> = ({
  children,
  itemsLength,
  slideMarginRight = 15,
  className = '',
  id,
}) => {
  const {
    sliderRef,
    slidesRef,
    sliderWidth,
    slidesWidth,
  } = useSliderDimensions(itemsLength)
  const totalSlidesMarginRight = slideMarginRight * itemsLength

  return (
    <div
      id={id}
      ref={sliderRef}
      className={`slider cursor-grab active:scale-[0.97] scale-100 transition-all duration-200 ease-linear max-w-full overflow-x-hidden ps-4 ${className}`}
    >
      <motion.div
        drag="x"
        dragConstraints={{
          left: -(slidesWidth - sliderWidth + totalSlidesMarginRight),
          right: 0,
        }}
        draggable
        dragElastic={0.2}
        dragTransition={{ bounceDamping: 18 }}
        ref={slidesRef}
        className="slides will-change-transform flex gap-4 sm:gap-6 pt-5 pb-10"
      >
        {children}
      </motion.div>
    </div>
  )
}
