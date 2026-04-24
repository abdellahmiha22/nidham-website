import { FadeIn } from '@/components/ui/fade-in'

const clinicTypes = [
    {
        emoji: '🦷',
        title: 'Dental Clinics',
        desc: 'High-volume, appointment-heavy operations. Nidham captures walk-in inquiries, automates reminders, and builds your Google review wall — without changing how you practice.',
    },
    {
        emoji: '✨',
        title: 'Aesthetic Clinics',
        desc: 'Premium patients who research before they commit. We give you a high-converting website, instant AI chatbot, and follow-up sequences that close the gap between interest and booking.',
    },
    {
        emoji: '🏥',
        title: 'General Practices',
        desc: 'Busy front desks that can\'t keep up. Nidham handles lead intake, scheduling, and post-visit review collection — so your staff focuses on care, not admin.',
    },
]

export default function System() {
    return (
        <section id="system" className="relative py-28 overflow-hidden">
            <div
                className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] pointer-events-none"
                style={{
                    background: 'radial-gradient(ellipse at top, rgba(16,38,32,0.45) 0%, transparent 70%)',
                }}
            />

            <div className="relative max-w-6xl mx-auto px-6">
                {/* Header */}
                <FadeIn>
                <div className="flex flex-col items-center text-center gap-5 mb-16">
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
                        For Modern Clinics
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
                        Built for every type of clinic.
                    </h2>
                    <p
                        className="max-w-xl"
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
                        AI revenue systems for dental, aesthetic, and medical clinics — with no change to how you practice medicine.
                    </p>
                </div>
                </FadeIn>

                {/* Clinic type cards */}
                <FadeIn delay={0.15}>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    {clinicTypes.map((c, i) => (
                        <div
                            key={i}
                            className="flex flex-col gap-5 p-7 rounded-2xl transition-all duration-300 hover:-translate-y-1"
                            style={{
                                background: '#02090A',
                                border: '1px solid #1E2C31',
                            }}
                        >
                            <div
                                className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl"
                                style={{ background: 'rgba(54,244,164,0.06)', border: '1px solid rgba(54,244,164,0.1)' }}
                            >
                                {c.emoji}
                            </div>
                            <div className="flex flex-col gap-2.5">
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
                                    {c.title}
                                </h3>
                                <p
                                    style={{
                                        fontSize: '15px',
                                        color: '#9A9AA8',
                                        lineHeight: 1.6,
                                        fontFamily: 'var(--font-dm-sans)',
                                    }}
                                >
                                    {c.desc}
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

