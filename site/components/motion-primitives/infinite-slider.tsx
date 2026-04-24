'use client'

import { useRef, useState } from 'react'
import { motion, useAnimationFrame, useMotionValue } from 'framer-motion'
import React from 'react'

interface InfiniteSliderProps {
  children: React.ReactNode
  className?: string
  gap?: number
  speed?: number
  speedOnHover?: number
  direction?: 'horizontal' | 'vertical'
  reverse?: boolean
}

export function InfiniteSlider({
  children,
  className,
  gap = 16,
  speed = 40,
  speedOnHover,
  direction = 'horizontal',
  reverse = false,
}: InfiniteSliderProps) {
  const [isHovered, setIsHovered] = useState(false)
  const x = useMotionValue(0)
  const wrapperRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  const currentSpeed = isHovered && speedOnHover != null ? speedOnHover : speed
  const directionMultiplier = reverse ? 1 : -1

  useAnimationFrame((_, delta) => {
    const wrapper = wrapperRef.current
    const content = contentRef.current
    if (!wrapper || !content) return

    const contentSize =
      direction === 'horizontal' ? content.scrollWidth / 2 : content.scrollHeight / 2

    let newVal = x.get() + (directionMultiplier * currentSpeed * delta) / 1000

    if (Math.abs(newVal) >= contentSize) {
      newVal = 0
    }

    x.set(newVal)
  })

  const items = React.Children.toArray(children)

  return (
    <div
      ref={wrapperRef}
      className={`overflow-hidden ${className ?? ''}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <motion.div
        ref={contentRef}
        className="flex"
        style={
          direction === 'horizontal'
            ? { x, gap, width: 'max-content' }
            : { y: x, gap, flexDirection: 'column', height: 'max-content' }
        }
      >
        {/* Render twice for seamless loop */}
        {[...items, ...items].map((child, i) => (
          <div key={i} className="flex-shrink-0">
            {child}
          </div>
        ))}
      </motion.div>
    </div>
  )
}
