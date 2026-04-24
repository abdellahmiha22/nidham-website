'use client'

import { motion, type Variants } from 'framer-motion'
import React from 'react'

interface AnimatedGroupProps {
  children: React.ReactNode
  className?: string
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  variants?: Record<string, any>
  as?: keyof React.JSX.IntrinsicElements
}

export function AnimatedGroup({
  children,
  className,
  variants,
  as = 'div',
}: AnimatedGroupProps) {
  const MotionTag = motion[as as 'div'] as React.ElementType
  const containerVariants = variants?.container ?? {
    hidden: {},
    visible: { transition: { staggerChildren: 0.1 } },
  }
  const itemVariants = variants?.item ?? {
    hidden: { opacity: 0, y: 12 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  }

  return (
    <MotionTag
      className={className}
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {React.Children.map(children, (child, i) =>
        child != null ? (
          <motion.div key={i} variants={itemVariants}>
            {child}
          </motion.div>
        ) : null
      )}
    </MotionTag>
  )
}
