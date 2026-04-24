'use client'

import { motion, type Variants } from 'framer-motion'
import React from 'react'

interface TextEffectProps {
  children: string
  per?: 'word' | 'char' | 'line'
  as?: keyof React.JSX.IntrinsicElements
  variants?: { container?: Variants; item?: Variants }
  className?: string
  style?: React.CSSProperties
  preset?: 'blur' | 'fade-in-blur' | 'scale' | 'fade' | 'slide'
  delay?: number
  trigger?: boolean
  speedSegment?: number
  onAnimationComplete?: () => void
}

const presetVariants: Record<string, { container: Variants; item: Variants }> = {
  'fade-in-blur': {
    container: {
      hidden: { opacity: 0 },
      visible: { opacity: 1, transition: { staggerChildren: 0.06 } },
    },
    item: {
      hidden: { opacity: 0, filter: 'blur(12px)', y: 8 },
      visible: {
        opacity: 1,
        filter: 'blur(0px)',
        y: 0,
        transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
      },
    },
  },
  blur: {
    container: {
      hidden: {},
      visible: { transition: { staggerChildren: 0.03 } },
    },
    item: {
      hidden: { opacity: 0, filter: 'blur(8px)' },
      visible: { opacity: 1, filter: 'blur(0px)', transition: { duration: 0.3 } },
    },
  },
  fade: {
    container: {
      hidden: { opacity: 0 },
      visible: { opacity: 1, transition: { staggerChildren: 0.04 } },
    },
    item: {
      hidden: { opacity: 0 },
      visible: { opacity: 1, transition: { duration: 0.35 } },
    },
  },
  slide: {
    container: {
      hidden: {},
      visible: { transition: { staggerChildren: 0.05 } },
    },
    item: {
      hidden: { opacity: 0, y: 20 },
      visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] } },
    },
  },
  scale: {
    container: {
      hidden: {},
      visible: { transition: { staggerChildren: 0.04 } },
    },
    item: {
      hidden: { opacity: 0, scale: 0.85 },
      visible: { opacity: 1, scale: 1, transition: { duration: 0.35 } },
    },
  },
}

export function TextEffect({
  children,
  per = 'word',
  as = 'p',
  variants,
  className,
  style,
  preset,
  delay = 0,
  trigger = true,
  onAnimationComplete,
}: TextEffectProps) {
  const selected = preset ? presetVariants[preset] : presetVariants['fade']
  const containerVariants: Variants = variants?.container ?? {
    ...selected.container,
    visible: {
      ...(selected.container.visible as object),
      transition: {
        ...(typeof (selected.container.visible as { transition?: object })?.transition === 'object'
          ? (selected.container.visible as { transition: object }).transition
          : {}),
        delayChildren: delay,
      },
    },
  }
  const itemVariants = variants?.item ?? selected.item

  let segments: string[]
  if (per === 'line') {
    segments = children.split('\n')
  } else if (per === 'char') {
    segments = children.split('')
  } else {
    segments = children.split(' ')
  }

  const MotionTag = motion[as as 'p'] as React.ElementType

  return (
    <MotionTag
      className={className}
      style={style}
      variants={containerVariants}
      initial="hidden"
      animate={trigger ? 'visible' : 'hidden'}
      onAnimationComplete={onAnimationComplete}
    >
      {segments.map((seg, i) => (
        <motion.span key={i} variants={itemVariants} className="inline-block whitespace-pre">
          {seg}
          {per === 'word' && i < segments.length - 1 ? ' ' : ''}
        </motion.span>
      ))}
    </MotionTag>
  )
}
