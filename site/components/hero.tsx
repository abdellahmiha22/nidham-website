'use client'

import React from 'react'
import { Mail, SendHorizonal } from 'lucide-react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { AnimatedGroup } from '@/components/motion-primitives/animated-group'
import { LogoCloud } from '@/components/logo-cloud'

const transitionVariants = {
    item: {
        hidden: {
            opacity: 0,
            filter: 'blur(12px)',
            y: 12,
        },
        visible: {
            opacity: 1,
            filter: 'blur(0px)',
            y: 0,
            transition: {
                type: 'spring' as const,
                bounce: 0.3,
                duration: 1.5,
            },
        },
    },
}

const headlineWords: { text: string; green?: boolean }[] = [
    { text: 'Turn' },
    { text: 'Clinic' },
    { text: 'Visitors' },
    { text: 'Into' },
    { text: 'Booked', green: true },
    { text: 'Patients.' },
    { text: 'Automatically.' },
]

const wordVariant = {
    hidden: { opacity: 0, filter: 'blur(12px)', y: 8 },
    visible: {
        opacity: 1,
        filter: 'blur(0px)',
        y: 0,
        transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const },
    },
}

/* ── App mockup — exact Tailark AppComponent ── */
const AppComponent = () => {
    return (
        <div className="relative space-y-3 rounded-[1rem] p-4" style={{ background: 'rgba(255,255,255,0.04)' }}>
            <div className="flex items-center gap-1.5" style={{ color: '#f97316' }}>
                <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 32 32">
                    <g fill="none">
                        <path fill="#ff6723" d="M26 19.34c0 6.1-5.05 11.005-11.15 10.641c-6.269-.374-10.56-6.403-9.752-12.705c.489-3.833 2.286-7.12 4.242-9.67c.34-.445.689 3.136 1.038 2.742c.35-.405 3.594-6.019 4.722-7.991a.694.694 0 0 1 1.028-.213C18.394 3.854 26 10.277 26 19.34" />
                        <path fill="#ffb02e" d="M23 21.851c0 4.042-3.519 7.291-7.799 7.144c-4.62-.156-7.788-4.384-7.11-8.739C9.07 14.012 15.48 10 15.48 10S23 14.707 23 21.851" />
                    </g>
                </svg>
                <div className="text-sm font-medium" style={{ color: '#ffffff' }}>Bookings</div>
            </div>
            <div className="space-y-3">
                <div
                    className="pb-3 text-sm font-medium"
                    style={{ borderBottom: '1px solid rgba(255,255,255,0.08)', color: '#ffffff' }}
                >
                    This month, your clinic is booking 34% more patients than last month.
                </div>
                <div className="space-y-3">
                    <div className="space-y-1">
                        <div className="space-x-1">
                            <span className="align-baseline text-xl font-medium" style={{ color: '#ffffff' }}>47</span>
                            <span className="text-xs" style={{ color: '#9A9AA8' }}>Leads/week</span>
                        </div>
                        <div
                            className="flex h-5 items-center rounded px-2 text-xs text-white"
                            style={{ background: 'linear-gradient(to left, #36F4A4, #3b82f6)' }}
                        >
                            This month
                        </div>
                    </div>
                    <div className="space-y-1">
                        <div className="space-x-1">
                            <span className="align-baseline text-xl font-medium" style={{ color: '#ffffff' }}>31</span>
                            <span className="text-xs" style={{ color: '#9A9AA8' }}>Leads/week</span>
                        </div>
                        <div
                            className="flex h-5 w-2/3 items-center rounded px-2 text-xs"
                            style={{ background: 'rgba(255,255,255,0.1)', color: '#C8C8D0' }}
                        >
                            Last month
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

/* ── Main Hero — exact Tailark hero-section-3 structure ── */
export default function HeroSection() {
    return (
        <>
            <main
                className="overflow-hidden"
                style={{
                    background: 'transparent',
                    ['--color-primary-foreground' as string]: '#000000',
                    ['--color-primary' as string]: '#36F4A4',
                }}
            >
                <section>
                    <div className="relative mx-auto max-w-6xl px-6 pb-20 pt-32 lg:pt-48">
                        {/* Radial spotlight */}
                        <div
                            className="absolute inset-0 pointer-events-none"
                            style={{
                                background:
                                    'radial-gradient(ellipse 90% 60% at 50% 0%, #102620 0%, transparent 65%)',
                            }}
                        />

                        <div className="relative z-10 mx-auto max-w-4xl text-center">
                            {/* ── Headline — manual word stagger so "Booked" can be green ── */}
                            <motion.h1
                                variants={{
                                    hidden: { opacity: 1 },
                                    visible: { opacity: 1, transition: { staggerChildren: 0.06 } },
                                }}
                                initial="hidden"
                                animate="visible"
                                style={{
                                    fontFamily: 'var(--font-outfit)',
                                    fontWeight: 300,
                                    fontSize: 'clamp(48px, 7vw, 96px)',
                                    lineHeight: 0.96,
                                    fontFeatureSettings: '"ss03"',
                                    textAlign: 'center',
                                }}
                            >
                                {headlineWords.map((word, i) => (
                                    <motion.span
                                        key={i}
                                        variants={wordVariant}
                                        style={{
                                            display: 'inline-block',
                                            marginRight: i < headlineWords.length - 1 ? '0.22em' : 0,
                                            color: word.green ? '#36F4A4' : '#ffffff',
                                            fontStyle: word.green ? 'italic' : 'normal',
                                            fontWeight: word.green ? 500 : 300,
                                        }}
                                    >
                                        {word.text}
                                    </motion.span>
                                ))}
                            </motion.h1>

                            {/* ── Subtitle ── */}
                            <motion.p
                                initial={{ opacity: 0, filter: 'blur(12px)', y: 8 }}
                                animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
                                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
                                className="mx-auto mt-6 max-w-2xl text-center text-pretty"
                                style={{
                                    fontSize: '20px',
                                    fontWeight: 500,
                                    color: '#C8C8D0',
                                    lineHeight: 1.40,
                                    letterSpacing: '0.3px',
                                    fontFamily: 'var(--font-outfit)',
                                    fontFeatureSettings: '"ss03"',
                                }}
                            >
                                Nidham installs a 7-layer AI system that captures, engages, and books patients — while you focus on medicine.
                            </motion.p>

                            {/* ── AnimatedGroup: form + visual cards ── */}
                            <AnimatedGroup
                                variants={{
                                    container: {
                                        visible: {
                                            transition: {
                                                staggerChildren: 0.05,
                                                delayChildren: 0.75,
                                            },
                                        },
                                    },
                                    ...transitionVariants,
                                }}
                                className="mt-12"
                            >
                                {/* CTA row — glowing animated border */}
                                <div className="mx-auto max-w-sm">
                                    <div className="gi-wrap">
                                        {/* Glow layers */}
                                        <div className="gi-layer gi-l1" />
                                        <div className="gi-layer gi-l2" />
                                        <div className="gi-layer gi-l3" />
                                        <div className="gi-layer gi-l4" />
                                        <div className="gi-layer gi-l5" />

                                        {/* Input + button — flex row */}
                                        <div
                                            className="relative flex items-center gap-2 pr-2 w-full"
                                            style={{
                                                background: '#02090A',
                                                borderRadius: 'calc(var(--radius) + 0.5rem)',
                                            }}
                                        >
                                            <Mail
                                                className="pointer-events-none absolute inset-y-0 left-4 my-auto size-4 flex-shrink-0"
                                                style={{ color: '#9A9AA8' }}
                                            />
                                            <input
                                                placeholder="Your WhatsApp number"
                                                className="h-12 flex-1 min-w-0 bg-transparent pl-12 focus:outline-none text-sm"
                                                style={{ color: '#ffffff' }}
                                                type="tel"
                                            />
                                            <Button
                                                aria-label="submit"
                                                size="sm"
                                                className="flex-shrink-0 relative z-[1]"
                                                style={{
                                                    background: '#ffffff',
                                                    color: '#000000',
                                                    borderRadius: 'var(--radius)',
                                                    fontFamily: 'var(--font-outfit)',
                                                }}
                                            >
                                                <span className="hidden md:block">Get Started</span>
                                                <SendHorizonal className="relative mx-auto size-5 md:hidden" strokeWidth={2} />
                                            </Button>
                                        </div>
                                    </div>
                                    <p className="mt-3 text-xs text-center" style={{ color: '#686875' }}>
                                        Free 30-minute audit. No commitment.
                                    </p>
                                </div>

                                {/* ── Decorative overlapping cards — exact Tailark layout ── */}
                                <div
                                    aria-hidden
                                    className="relative mx-auto mt-32 max-w-2xl text-left"
                                    style={{
                                        background:
                                            'radial-gradient(ellipse 80% 60% at 50% 50%, rgba(54,244,164,0.12) 0%, transparent 55%)',
                                    }}
                                >
                                    {/* Left card — diagonal grid pattern, offset behind */}
                                    <div
                                        className="absolute inset-0 mx-auto w-80 -translate-x-3 -translate-y-12 rounded-[2rem] border p-2 sm:-translate-x-6"
                                        style={{
                                            background: '#02090A',
                                            borderColor: 'rgba(30,44,49,0.5)',
                                            maskImage: 'linear-gradient(to bottom, #000 50%, transparent 90%)',
                                            WebkitMaskImage: 'linear-gradient(to bottom, #000 50%, transparent 90%)',
                                        }}
                                    >
                                        <div
                                            className="relative h-96 overflow-hidden rounded-[1.5rem] border p-2 pb-12"
                                            style={{
                                                borderColor: '#1E2C31',
                                                backgroundImage:
                                                    'repeating-linear-gradient(-45deg, #1E2C31, #1E2C31 1px, transparent 1px, transparent 6px)',
                                                opacity: 0.6,
                                            }}
                                        />
                                    </div>

                                    {/* Right card — app component */}
                                    <div
                                        className="mx-auto w-80 translate-x-4 rounded-[2rem] border p-2 backdrop-blur-3xl sm:translate-x-8"
                                        style={{
                                            background: 'rgba(2,9,10,0.8)',
                                            borderColor: '#1E2C31',
                                            maskImage: 'linear-gradient(to bottom, #000 50%, transparent 90%)',
                                            WebkitMaskImage: 'linear-gradient(to bottom, #000 50%, transparent 90%)',
                                        }}
                                    >
                                        <div
                                            className="space-y-2 overflow-hidden rounded-[1.5rem] border p-2 shadow-xl"
                                            style={{
                                                background: 'rgba(255,255,255,0.03)',
                                                borderColor: '#1E2C31',
                                                boxShadow: '0 20px 60px rgba(0,0,0,0.8)',
                                            }}
                                        >
                                            <AppComponent />
                                            <div
                                                className="rounded-[1rem] p-4 pb-16"
                                                style={{ background: 'rgba(255,255,255,0.02)' }}
                                            />
                                        </div>
                                    </div>

                                    {/* Dot grid overlay */}
                                    <div
                                        className="absolute inset-0 mix-blend-overlay"
                                        style={{
                                            backgroundImage: 'radial-gradient(rgba(255,255,255,0.15) 1px, transparent 1px)',
                                            backgroundSize: '16px 16px',
                                            maskImage:
                                                'radial-gradient(ellipse 50% 50% at 50% 50%, #000 70%, transparent 100%)',
                                            WebkitMaskImage:
                                                'radial-gradient(ellipse 50% 50% at 50% 50%, #000 70%, transparent 100%)',
                                            opacity: 0.4,
                                        }}
                                    />
                                </div>
                            </AnimatedGroup>
                        </div>
                    </div>
                </section>

                {/* ── Logo cloud — exact Tailark LogoCloud structure ── */}
                <LogoCloud />
            </main>
        </>
    )
}

