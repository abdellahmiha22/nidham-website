'use client'

import React from 'react'

interface ProgressiveBlurProps {
  className?: string
  direction?: 'left' | 'right' | 'top' | 'bottom'
  blurIntensity?: number
}

const gradientMap = {
  left: 'to right',
  right: 'to left',
  top: 'to bottom',
  bottom: 'to top',
}

export function ProgressiveBlur({
  className,
  direction = 'left',
  blurIntensity = 1,
}: ProgressiveBlurProps) {
  const gradient = `linear-gradient(${gradientMap[direction]}, black, transparent)`

  return (
    <div
      className={className}
      style={{
        maskImage: gradient,
        WebkitMaskImage: gradient,
        backdropFilter: `blur(${blurIntensity * 4}px)`,
        pointerEvents: 'none',
      }}
    />
  )
}
