'use client'

import { motion } from 'framer-motion'
import React from 'react'

interface FadeInProps {
    children: React.ReactNode
    delay?: number
    className?: string
    style?: React.CSSProperties
}

export function FadeIn({ children, delay = 0, className, style }: FadeInProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 28, filter: 'blur(10px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay }}
            className={className}
            style={style}
        >
            {children}
        </motion.div>
    )
}
