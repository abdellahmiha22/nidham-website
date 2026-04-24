'use client'

import { useState } from 'react'
import { FadeIn } from '@/components/ui/fade-in'

const faqs = [
    {
        q: 'What tools do you integrate with?',
        a: 'Nidham is built on GoHighLevel (GHL) as the core CRM and automation engine, with native WhatsApp, Google Calendar, Stripe, and Google Maps Review integrations. If your clinic uses another booking system or PMS, we can usually connect it.',
    },
    {
        q: 'Do I need a website to get started?',
        a: 'No — but we recommend it. The Starter plan includes a high-converting landing page. If you already have a site, we can integrate the chatbot and lead capture system directly into it.',
    },
    {
        q: 'What types of tasks does Nidham automate?',
        a: 'Lead capture, WhatsApp responses, follow-up sequences, appointment reminders, booking confirmations, no-show recovery, review collection, and CRM pipeline management.',
    },
    {
        q: 'What if I have a specific use case?',
        a: 'Every clinic is different. We start with a 30-minute free audit to understand your specific workflow, then design the system around it. Enterprise plans support fully custom automation logic.',
    },
    {
        q: 'How long does implementation take?',
        a: 'Typically 10–14 days from first call to go-live for the Business OS plan. The Starter plan can be live in as little as 7 days. Enterprise timelines vary based on complexity.',
    },
    {
        q: 'Is my patient data secure?',
        a: 'Yes. All data is stored on GDPR-compliant infrastructure. WhatsApp communication uses end-to-end encryption. No patient data is used for training or shared with third parties.',
    },
]

export default function FAQ() {
    const [open, setOpen] = useState<number | null>(null)

    return (
        <section className="relative py-28 overflow-hidden">
            <div
                className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[350px] pointer-events-none"
                style={{ background: 'radial-gradient(ellipse at top, rgba(16,38,32,0.25) 0%, transparent 70%)' }}
            />
            <div className="max-w-3xl mx-auto px-6">
                {/* Header */}
                <FadeIn>
                <div className="flex flex-col items-center text-center gap-4 mb-14">
                    <span
                        className="inline-flex items-center px-3.5 py-1.5 rounded-full text-xs font-medium"
                        style={{
                            background: 'rgba(54,244,164,0.08)',
                            color: '#36F4A4',
                            border: '1px solid rgba(54,244,164,0.18)',
                            fontFamily: 'var(--font-outfit)',
                            letterSpacing: '0.06em',
                        }}
                    >
                        Common Questions
                    </span>
                    <h2
                        style={{
                            fontFamily: 'var(--font-outfit)',
                            fontWeight: 300,
                            fontSize: 'clamp(36px, 5vw, 55px)',
                            color: '#ffffff',
                            lineHeight: 1.16,
                            fontFeatureSettings: '"ss03"',
                        }}
                    >
                        Everything you need to know
                    </h2>
                    <p
                        style={{
                            fontSize: '17px',
                            color: '#9A9AA8',
                            lineHeight: 1.55,
                            fontFamily: 'var(--font-dm-sans)',
                        }}
                    >
                        The most common questions we get before clinics get started.
                    </p>
                </div>
                </FadeIn>

                {/* Accordion */}
                <FadeIn delay={0.15}>
                <div className="flex flex-col" style={{ border: '1px solid #1E2C31', borderRadius: '16px', overflow: 'hidden' }}>
                    {faqs.map((faq, i) => (
                        <div
                            key={i}
                            style={{ borderBottom: i < faqs.length - 1 ? '1px solid #1E2C31' : 'none' }}
                        >
                            <button
                                onClick={() => setOpen(open === i ? null : i)}
                                className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left transition-colors duration-200 hover:bg-white/[0.02]"
                                style={{ background: 'transparent', cursor: 'pointer' }}
                            >
                                <span
                                    style={{
                                        fontFamily: 'var(--font-outfit)',
                                        fontWeight: 400,
                                        fontSize: '16px',
                                        color: open === i ? '#ffffff' : '#C8C8D0',
                                        lineHeight: 1.4,
                                        letterSpacing: '0.1px',
                                    }}
                                >
                                    {faq.q}
                                </span>
                                <span
                                    className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center transition-all duration-200"
                                    style={{
                                        background: open === i ? 'rgba(54,244,164,0.12)' : 'rgba(255,255,255,0.06)',
                                        border: `1px solid ${open === i ? 'rgba(54,244,164,0.3)' : '#1E2C31'}`,
                                        color: open === i ? '#36F4A4' : '#9A9AA8',
                                        fontSize: '14px',
                                        transform: open === i ? 'rotate(45deg)' : 'none',
                                    }}
                                >
                                    +
                                </span>
                            </button>

                            {open === i && (
                                <div className="px-6 pb-5">
                                    <p
                                        style={{
                                            fontSize: '14px',
                                            color: '#9A9AA8',
                                            lineHeight: 1.7,
                                            fontFamily: 'var(--font-dm-sans)',
                                        }}
                                    >
                                        {faq.a}
                                    </p>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
                </FadeIn>
            </div>
        </section>
    )
}

