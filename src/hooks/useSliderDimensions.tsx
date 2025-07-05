import { useEffect, useRef, useState } from 'react'

export const useSliderDimensions = (itemsLength: number) => {
  const sliderRef = useRef<HTMLDivElement>(null)
  const slidesRef = useRef<HTMLDivElement>(null)
  const [sliderWidth, setSliderWidth] = useState<number>(0)
  const [slidesWidth, setSlidesWidth] = useState<number>(0)

  useEffect(() => {
    const measureSliderWidth = () => {
      if (sliderRef.current) {
        setSliderWidth(sliderRef.current.clientWidth)
      }
    }

    const measureSlidesWidth = () => {
      if (slidesRef.current) {
        const slidesNode = slidesRef.current.childNodes
        const slidesArr = Array.from(slidesNode) as HTMLDivElement[]
        const slidesSumWidth = slidesArr.reduce(
          (acc, node) => acc + (node as HTMLDivElement).clientWidth,
          0,
        )
        setSlidesWidth(slidesSumWidth)
      }
    }

    measureSliderWidth()
    measureSlidesWidth()

    window.addEventListener('resize', measureSliderWidth)
    window.addEventListener('resize', measureSlidesWidth)

    return () => {
      window.removeEventListener('resize', measureSliderWidth)
      window.removeEventListener('resize', measureSlidesWidth)
    }
  }, [itemsLength])

  return { sliderRef, slidesRef, sliderWidth, slidesWidth }
}
