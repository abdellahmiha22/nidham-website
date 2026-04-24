import { FadeIn } from '@/components/ui/fade-in'

const steps = [
    {
        number: '01',
        title: 'Discovery',
        desc: 'Quick call to map your workflows and understand your clinic\'s specific patient journey. We find the gaps and design the system architecture.',
    },
    {
        number: '02',
        title: 'Development',
        desc: 'We build and configure every layer — website, chatbot, GHL automations, booking reminders, review engine, CRM. Tested and ready to go live.',
    },
    {
        number: '03',
        title: 'Launch & Refine',
        desc: 'System goes live. You get a live dashboard. We monitor, optimize, and refine based on real data — ongoing support as needed.',
    },
]

export default function Process() {
    return (
        <section className="relative py-28 overflow-hidden">
            <div
                className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[400px] pointer-events-none"
                style={{ background: 'radial-gradient(ellipse at top, rgba(16,38,32,0.3) 0%, transparent 70%)' }}
            />
            <div className="max-w-6xl mx-auto px-6">
                {/* Header */}
                <FadeIn>
                <div className="flex flex-col items-center text-center gap-4 mb-16">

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
                        Getting started is simple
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
                        From audit to live system<br />in 3 fast steps
                    </h2>
                    <p
                        style={{
                            fontSize: '17px',
                            color: '#9A9AA8',
                            lineHeight: 1.55,
                            fontFamily: 'var(--font-dm-sans)',
                        }}
                    >
                        Most clinics are fully live within 10–14 days of their first call.
                    </p>
                </div>
                </FadeIn>

                {/* Steps */}
                <FadeIn delay={0.15}>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5 relative">
                    {/* Connector line (desktop only) */}
                    <div
                        className="hidden md:block absolute top-10 left-[16.5%] right-[16.5%] h-px"
                        style={{
                            background: 'linear-gradient(to right, rgba(54,244,164,0.4), rgba(54,244,164,0.15) 50%, rgba(54,244,164,0.4))',
                        }}
                    />

                    {steps.map((step, i) => (
                        <div
                            key={i}
                            className="relative flex flex-col gap-5 p-6 rounded-2xl"
                            style={{ background: '#02090A', border: '1px solid #1E2C31' }}
                        >
                            {/* Number bubble */}
                            <div
                                className="w-12 h-12 rounded-full flex items-center justify-center"
                                style={{
                                    background: i === 0 ? '#36F4A4' : '#02090A',
                                    border: `2px solid ${i === 0 ? '#36F4A4' : '#1E2C31'}`,
                                    boxShadow: i === 0 ? '0 0 20px rgba(54,244,164,0.2)' : 'none',
                                }}
                            >
                                <span
                                    style={{
                                        fontFamily: 'var(--font-outfit)',
                                        fontWeight: 600,
                                        fontSize: '14px',
                                        color: i === 0 ? '#000000' : '#C8C8D0',
                                    }}
                                >
                                    {step.number}
                                </span>
                            </div>

                            <div className="flex flex-col gap-2">
                                <h3
                                    style={{
                                        fontFamily: 'var(--font-outfit)',
                                        fontWeight: 500,
                                        fontSize: '20px',
                                        color: '#ffffff',
                                        lineHeight: 1.2,
                                        letterSpacing: '0.2px',
                                    }}
                                >
                                    {step.title}
                                </h3>
                                <p
                                    style={{
                                        fontSize: '14px',
                                        color: '#9A9AA8',
                                        lineHeight: 1.6,
                                        fontFamily: 'var(--font-dm-sans)',
                                    }}
                                >
                                    {step.desc}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
                </FadeIn>
            </div>
        </section>
    )
}

